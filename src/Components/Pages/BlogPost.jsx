import React, { useState, useEffect, useMemo } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowLeft, Share2, Loader2 } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Container } from '../ui/Editorial';
import { splitTitle, plainText, cleanPostHtml } from '../../utils/hubspot';

/*
  A single blog post from HubSpot in the editorial style: a plain header
  with the content type, title and date; the featured image shown in full
  (not darkened behind the title); the article in a readable column with
  the pasted Word formatting stripped; then share and more posts.
*/

const API_URL = 'https://api.gogmi.org.gh/api';
const ORG_AUTHOR = 'Gulf of Guinea Maritime Institute';

const BlogPost = () => {
  const { t, i18n } = useTranslation('blogPost');
  const location = useLocation();
  const slug = location.pathname.replace('/blog/', '');

  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [more, setMore] = useState([]);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const fetchPost = async () => {
      setLoading(true);
      setError(null);
      try {
        const res = await fetch(`${API_URL}/courses/hubspot-blog.php?action=post&slug=${encodeURIComponent(slug)}`);
        const data = await res.json();
        if (data.success) setPost(data.data);
        else setError(data.message || t('errors.notFoundFallback'));
      } catch {
        setError(t('errors.loadFailed'));
      } finally {
        setLoading(false);
      }
    };
    if (slug) fetchPost();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [slug]);

  // A few recent posts for the "More posts" list (failures are ignored)
  useEffect(() => {
    let active = true;
    fetch(`${API_URL}/courses/hubspot-blog.php?action=list&limit=4&offset=0`)
      .then((r) => r.json())
      .then((data) => { if (active && data.success) setMore(data.data.posts); })
      .catch(() => {});
    return () => { active = false; };
  }, []);

  const body = useMemo(() => (post ? cleanPostHtml(post.postBody) : ''), [post]);

  const formatDate = (dateStr) =>
    dateStr ? new Date(dateStr).toLocaleDateString(i18n.language || 'en-GB', { day: 'numeric', month: 'long', year: 'numeric' }) : '';

  const handleShare = async () => {
    const url = window.location.href;
    if (navigator.share) {
      try { await navigator.share({ title: post.title, url }); } catch { /* dismissed */ }
      return;
    }
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 4000);
    } catch { /* clipboard blocked */ }
  };

  const backLink = (
    <Link to="/blog" className="link-editorial focus-ring inline-flex items-center gap-2 text-sm">
      <ArrowLeft className="h-4 w-4" aria-hidden="true" />
      {t('backToBlog')}
    </Link>
  );

  if (loading) {
    return (
      <div className="w-full bg-paper font-body text-text">
        <Container className="pb-24 pt-[120px] md:pt-[150px]">
          {backLink}
          <p className="mt-10 flex items-center gap-3 text-lg text-muted" role="status">
            <Loader2 className="h-6 w-6 animate-spin text-rust" aria-hidden="true" />
            {t('loading')}
          </p>
        </Container>
      </div>
    );
  }

  if (error || !post) {
    return (
      <div className="w-full bg-paper font-body text-text">
        <Container className="pb-24 pt-[120px] md:pt-[150px]">
          {backLink}
          <h1 className="heading-display mt-8 text-[2.25rem] md:text-[3rem]">{t('errors.notFoundTitle')}</h1>
          <p className="prose-lead mt-4 max-w-2xl">{error || t('errors.notFoundMessage')}</p>
        </Container>
      </div>
    );
  }

  const { type, title } = splitTitle(post.title);
  const showAuthor = post.authorName && post.authorName !== ORG_AUTHOR;
  const others = more.filter((p) => p.id !== post.id).slice(0, 3);

  const shareButton = (
    <button
      type="button"
      onClick={handleShare}
      className="focus-ring inline-flex items-center gap-2 rounded-[2px] border border-ink px-4 py-2 text-[0.9375rem] font-semibold text-ink transition-colors hover:bg-ink hover:text-white"
    >
      <Share2 className="h-4 w-4" aria-hidden="true" />
      {t('share')}
    </button>
  );

  return (
    <div className="w-full bg-white font-body text-text">
      {/* Header */}
      <header className="bg-paper">
        <Container className="pb-10 pt-[120px] md:pb-14 md:pt-[150px]">
          {backLink}
          <div className="mt-8 max-w-4xl">
            {type && <p className="text-sm font-semibold text-rust">{type}</p>}
            <h1 className="heading-display mt-3 text-[2.25rem] md:text-[3rem]">{title}</h1>
            <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
              <p className="text-muted">
                <time dateTime={post.publishDate}>{formatDate(post.publishDate)}</time>
                {showAuthor && <span> · {post.authorName}</span>}
              </p>
              {shareButton}
              <span className="text-sm text-success" aria-live="polite">{copied ? t('linkCopied') : ''}</span>
            </div>
          </div>
        </Container>
      </header>

      {/* Featured image */}
      {post.featuredImage && (
        <Container className="pt-10 md:pt-14">
          <img
            src={post.featuredImage}
            alt={post.featuredImageAlt || ''}
            className="mx-auto w-full max-w-5xl"
          />
        </Container>
      )}

      {/* Article */}
      <Container className="py-12 md:py-16">
        <article className="article-body mx-auto max-w-[44rem]" dangerouslySetInnerHTML={{ __html: body }} />

        <div className="mx-auto mt-14 flex max-w-[44rem] flex-wrap items-center justify-between gap-4 border-t border-line pt-6">
          {backLink}
          {shareButton}
        </div>
      </Container>

      {/* More posts */}
      {others.length > 0 && (
        <section aria-labelledby="more-posts" className="border-t border-line bg-paper py-14 md:py-20">
          <Container>
            <h2 id="more-posts" className="font-display text-[1.5rem] font-bold text-ink">{t('bottomNav.morePosts')}</h2>
            <ul className="mt-8 grid gap-x-8 gap-y-10 md:grid-cols-3">
              {others.map((p) => {
                const s = splitTitle(p.title);
                const href = `/blog/${p.slug || p.id}`;
                return (
                  <li key={p.id} className="border-t-2 border-ink pt-4">
                    <p className="text-sm text-muted">
                      {s.type && <span className="font-semibold text-rust">{s.type}</span>}
                      {s.type && <span aria-hidden="true"> · </span>}
                      {formatDate(p.publishDate)}
                    </p>
                    <h3 className="mt-2 font-display text-[1.125rem] font-bold leading-snug text-ink">
                      <Link to={href} className="focus-ring hover:text-rust">{s.title}</Link>
                    </h3>
                    {p.postSummary && <p className="mt-2 line-clamp-2 leading-relaxed text-muted">{plainText(p.postSummary)}</p>}
                  </li>
                );
              })}
            </ul>
            <Link to="/blog" className="link-editorial focus-ring mt-10 inline-block">{t('bottomNav.allPosts')}</Link>
          </Container>
        </section>
      )}
    </div>
  );
};

export default BlogPost;
