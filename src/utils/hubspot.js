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
