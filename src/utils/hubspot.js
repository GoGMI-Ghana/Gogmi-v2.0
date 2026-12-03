/*
  Helpers for content that comes from HubSpot (blog posts and newsletters)
  through the GoGMI API.
*/

// HubSpot titles carry their content type as a prefix:
// "Fact Sheet | Climate Justice at Risk" -> { type: 'Fact Sheet', title: 'Climate Justice at Risk' }
export const splitTitle = (raw = '') => {
  const text = raw.trim();
  const m = text.match(/^(.{2,32}?)\s*[|:]\s+(.+)$/s);
  return m ? { type: m[1].trim(), title: m[2].trim() } : { type: '', title: text };
};

// Plain text from an HTML fragment (for excerpts and search).
export const plainText = (html = '') => {
  const el = document.createElement('div');
  el.innerHTML = html;
  return (el.textContent || '').replace(/\s+/g, ' ').trim();
};

/*
  Post bodies are pasted from Word into HubSpot, so they arrive with inline
  font sizes, colours, line heights, justified text and table cell colours.
  Strip those so the article takes the site's typography, drop scripts and
  inline event handlers, open external links in a new tab, and lazy-load
  images.
*/
export const cleanPostHtml = (html = '') => {
  const doc = new DOMParser().parseFromString(`<div>${html}</div>`, 'text/html');
  const root = doc.body.firstElementChild;
  if (!root) return '';

  root.querySelectorAll('script, style, link, meta').forEach((el) => el.remove());

  root.querySelectorAll('*').forEach((el) => {
    [...el.attributes].forEach((attr) => {
      const name = attr.name.toLowerCase();
      if (name.startsWith('on') || name === 'style' || name === 'class' || name === 'width' || name === 'height' || name === 'bgcolor' || name === 'align') {
        el.removeAttribute(attr.name);
      }
      if ((name === 'href' || name === 'src') && /^\s*javascript:/i.test(attr.value)) {
        el.removeAttribute(attr.name);
      }
    });
    if (el.tagName === 'A' && /^https?:/i.test(el.getAttribute('href') || '')) {
      el.setAttribute('target', '_blank');
      el.setAttribute('rel', 'noopener noreferrer');
    }
    if (el.tagName === 'IMG') {
      el.setAttribute('loading', 'lazy');
      if (!el.hasAttribute('alt')) el.setAttribute('alt', '');
    }
  });

  // Lists whose items already start with typed numbers ("1. What …") would
  // otherwise show two numbers; mark them so the CSS drops the list markers.
  // Empty list items (pasted &nbsp; lines) are dropped first.
  root.querySelectorAll('li').forEach((li) => {
    if (!li.textContent.trim() && !li.querySelector('img, iframe, table')) li.remove();
  });
  root.querySelectorAll('ol, ul').forEach((list) => {
    if (!list.querySelector('li')) list.remove();
  });
  root.querySelectorAll('ol').forEach((ol) => {
    const items = [...ol.children].filter((el) => el.tagName === 'LI');
    if (items.some((li) => /^\s*\d+[.)]/.test(li.textContent))) {
      ol.setAttribute('data-typed-numbers', '');
    }
  });

  // Leading non-breaking spaces at the start of paragraphs
  root.querySelectorAll('p').forEach((p) => {
    const walker = doc.createTreeWalker(p, NodeFilter.SHOW_TEXT);
    const first = walker.nextNode();
    // \s also matches the no-break space (U+00A0)
    if (first) first.nodeValue = first.nodeValue.replace(/^\s+/, '');
  });

  return root.innerHTML;
};

/*
  Newsletter HTML is built from HubSpot email modules. Every line of text,
  paragraphs included, arrives as an <h2>, with blank &nbsp; headings used as
  spacers, and image alt text is the uploaded file name. After the usual
  clean-up, drop the empty spacers, turn long "headings" back into
  paragraphs, and clear the file-name alt text (the story titles sit next
  to each image).
*/
export const cleanNewsletterHtml = (html = '') => {
  const doc = new DOMParser().parseFromString(`<div>${cleanPostHtml(html)}</div>`, 'text/html');
  const root = doc.body.firstElementChild;
  if (!root) return '';

  root.querySelectorAll('h1, h2, h3, h4, h5, h6').forEach((h) => {
    const text = h.textContent.replace(/\s+/g, ' ').trim();
    if (!text && !h.querySelector('img')) {
      h.remove();
      return;
    }
    const el = doc.createElement(text.length > 120 ? 'p' : 'h2');
    el.innerHTML = h.innerHTML;
    h.replaceWith(el);
  });

  root.querySelectorAll('img').forEach((img) => img.setAttribute('alt', ''));

  // Unwrap the email's layout <div>s so the article spacing rules apply,
  // then put any loose links or text left at the top level in paragraphs.
  root.querySelectorAll('div').forEach((d) => d.replaceWith(...d.childNodes));
  let para = null;
  [...root.childNodes].forEach((node) => {
    const inline = node.nodeType === 3 || ['A', 'SPAN', 'STRONG', 'B', 'EM', 'I', 'BR'].includes(node.nodeName);
    if (!inline) { para = null; return; }
    if (node.nodeType === 3 && !node.nodeValue.trim()) { node.remove(); return; }
    if (!para) { para = doc.createElement('p'); node.before(para); }
    para.append(node);
  });
  root.querySelectorAll('p').forEach((p) => {
    if (!p.textContent.trim() && !p.querySelector('img')) p.remove();
  });

  // Every story ends with an identical "Read more" link; name each one
  // after its story so screen reader link lists can tell them apart.
  let story = '';
  root.querySelectorAll('h2, a').forEach((el) => {
    if (el.tagName === 'H2') story = el.textContent.replace(/\s+/g, ' ').trim();
    else if (story && /^read more$/i.test(el.textContent.trim())) el.setAttribute('aria-label', `Read more: ${story}`);
  });

  return root.innerHTML;
};
