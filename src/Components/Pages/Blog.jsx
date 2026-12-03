import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Search, Loader2 } from 'lucide-react';
import { Container } from '../ui/Editorial';

/*
  News & blog in the editorial style, with Material-style tabs for the two
  feeds (blog posts and newsletters), both loaded from HubSpot via the GoGMI
  API. Titles in HubSpot carry their content type as a prefix ("Fact Sheet |
  …", "Gulf Review: …"); that prefix becomes a small label above a clean
  title. Every post shares the same meta description, so the excerpt comes
  from the post summary instead.
*/

const API_URL = 'https://api.gogmi.org.gh/api';
const LIMIT = 12;
const TAB_IDS = ['blog', 'newsletter'];
const ORG_AUTHOR = 'Gulf of Guinea Maritime Institute';

// "Fact Sheet | Climate Justice at Risk" -> { type: 'Fact Sheet', title: 'Climate Justice at Risk' }
const splitTitle = (raw = '') => {
  const text = raw.trim();
  const m = text.match(/^(.{2,32}?)\s*[|:]\s+(.+)$/s);
  return m ? { type: m[1].trim(), title: m[2].trim() } : { type: '', title: text };
};

const plainText = (html = '') => {
  const el = document.createElement('div');
  el.innerHTML = html;
  return (el.textContent || '').replace(/\s+/g, ' ').trim();
};

const PostMeta = ({ type, date, author }) => (
  <p className="text-sm text-muted">
    {type && <span className="font-semibold text-rust">{type}</span>}
    {type && date && <span aria-hidden="true"> · </span>}
    {date && <time>{date}</time>}
    {author && author !== ORG_AUTHOR && <span> · {author}</span>}
  </p>
);

const Blog = () => {
  const { t, i18n } = useTranslation('blog');
  const [tab, setTab] = useState('blog');
  const tabRefs = useRef({});

  // Blog state
  const [posts, setPosts] = useState([]);
  const [postsLoading, setPostsLoading] = useState(true);
  const [postsError, setPostsError] = useState(null);
  const [postsOffset, setPostsOffset] = useState(0);
  const [postsHasMore, setPostsHasMore] = useState(false);
  const [postsTotal, setPostsTotal] = useState(0);

  // Newsletter state
  const [newsletters, setNewsletters] = useState([]);
  const [nlLoading, setNlLoading] = useState(false);
  const [nlError, setNlError] = useState(null);
  const [nlOffset, setNlOffset] = useState(0);
  const [nlHasMore, setNlHasMore] = useState(false);
  const [nlTotal, setNlTotal] = useState(0);
  const [nlFetched, setNlFetched] = useState(false);

  const [searchQuery, setSearchQuery] = useState('');

  const fetchPosts = async (newOffset = 0) => {
    setPostsLoading(true);
    setPostsError(null);
    try {
      const res = await fetch(`${API_URL}/courses/hubspot-blog.php?action=list&limit=${LIMIT}&offset=${newOffset}`);
      const data = await res.json();
      if (data.success) {
        setPosts((prev) => (newOffset === 0 ? data.data.posts : [...prev, ...data.data.posts]));
        setPostsTotal(data.data.total);
        setPostsHasMore(data.data.hasMore);
        setPostsOffset(newOffset);
      } else {
        setPostsError(data.message || t('errors.loadPostsFailed'));
      }
    } catch {
      setPostsError(t('errors.loadPostsFailedFallback'));
    } finally {
      setPostsLoading(false);
    }
  };

  const fetchNewsletters = async (newOffset = 0) => {
    setNlLoading(true);
    setNlError(null);
    try {
      const res = await fetch(`${API_URL}/courses/hubspot-newsletter.php?action=list&limit=${LIMIT}&offset=${newOffset}`);
      const data = await res.json();
      if (data.success) {
        setNewsletters((prev) => (newOffset === 0 ? data.data.newsletters : [...prev, ...data.data.newsletters]));
        setNlTotal(data.data.total);
        setNlHasMore(data.data.hasMore);
        setNlOffset(newOffset);
        setNlFetched(true);
      } else {
        setNlError(data.message || t('errors.loadNewslettersFailed'));
      }
    } catch {
      setNlError(t('errors.loadNewslettersFailedFallback'));
    } finally {
      setNlLoading(false);
    }
  };

  // eslint-disable-next-line react-hooks/exhaustive-deps
  useEffect(() => { fetchPosts(0); }, []);

  // Newsletters load the first time their tab is opened
  useEffect(() => {
    if (tab === 'newsletter' && !nlFetched) fetchNewsletters(0);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tab]);

  const formatDate = (dateStr) => {
    if (!dateStr) return '';
    return new Date(dateStr).toLocaleDateString(i18n.language || 'en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
  };

  const q = searchQuery.trim().toLowerCase();
  const filteredPosts = q
    ? posts.filter((p) => [p.title, p.postSummary && plainText(p.postSummary), p.authorName].some((v) => (v || '').toLowerCase().includes(q)))
    : posts;
  const filteredNewsletters = q
    ? newsletters.filter((n) => [n.subject, n.previewText].some((v) => (v || '').toLowerCase().includes(q)))
    : newsletters;

  const isBlog = tab === 'blog';
  const loading = isBlog ? postsLoading : nlLoading;
  const error = isBlog ? postsError : nlError;
  const total = isBlog ? postsTotal : nlTotal;
  const shownCount = isBlog ? filteredPosts.length : filteredNewsletters.length;

  const selectTab = (id) => { setTab(id); setSearchQuery(''); };
  const onTabKeyDown = (e) => {
    const i = TAB_IDS.indexOf(tab);
    let next = null;
    if (e.key === 'ArrowRight') next = TAB_IDS[(i + 1) % TAB_IDS.length];
    if (e.key === 'ArrowLeft') next = TAB_IDS[(i - 1 + TAB_IDS.length) % TAB_IDS.length];
    if (e.key === 'Home') next = TAB_IDS[0];
    if (e.key === 'End') next = TAB_IDS[TAB_IDS.length - 1];
    if (next) {
      e.preventDefault();
      selectTab(next);
      tabRefs.current[next]?.focus();
    }
  };

  const loadMoreButton = (onClick, label) => (
    <div className="mt-14 text-center">
      <button
        type="button"
        onClick={onClick}
        disabled={loading}
        className="focus-ring inline-flex items-center gap-2 rounded-[2px] border border-ink px-6 py-3 text-[0.9375rem] font-semibold text-ink transition-colors hover:bg-ink hover:text-white disabled:opacity-50"
      >
        {loading ? t('loading') : label}
      </button>
    </div>
  );

  const emptyState = (title, body) => (
    <div className="border-t border-line py-16">
      <p className="font-display text-[1.5rem] font-bold text-ink">{title}</p>
      <p className="mt-2 text-lg text-muted">{body}</p>
    </div>
  );

  const renderPosts = () => {
    if (filteredPosts.length === 0) {
      return q ? emptyState(t('posts.noMatch'), t('posts.tryDifferent')) : emptyState(t('posts.empty'), t('posts.checkBack'));
    }
    const [lead, ...rest] = filteredPosts;
    const leadTitle = splitTitle(lead.title);
    return (
      <>
        {/* Lead post */}
        <article className="grid gap-8 border-t-2 border-ink pt-8 lg:grid-cols-12">
          <Link to={`/blog/${lead.slug || lead.id}`} className="focus-ring block lg:col-span-7" tabIndex={-1} aria-hidden="true">
            {lead.featuredImage ? (
              <img src={lead.featuredImage} alt="" className="aspect-[16/9] w-full object-cover" />
            ) : (
              <div className="aspect-[16/9] w-full bg-ink" />
            )}
          </Link>
          <div className="lg:col-span-5">
            <PostMeta type={leadTitle.type} date={formatDate(lead.publishDate)} author={lead.authorName} />
            <h2 className="mt-3 font-display text-[1.75rem] font-bold leading-tight text-ink md:text-[2rem]">
              <Link to={`/blog/${lead.slug || lead.id}`} className="focus-ring hover:text-rust">{leadTitle.title}</Link>
            </h2>
            {lead.postSummary && <p className="mt-4 line-clamp-5 text-lg leading-relaxed">{plainText(lead.postSummary)}</p>}
            <Link to={`/blog/${lead.slug || lead.id}`} className="link-editorial focus-ring mt-5 inline-block">
              {t('readMore')}<span className="sr-only">: {leadTitle.title}</span>
            </Link>
          </div>
        </article>

        {/* Other posts */}
        {rest.length > 0 && (
          <ul className="mt-16 grid gap-x-8 gap-y-14 border-t border-line pt-10 md:grid-cols-2 lg:grid-cols-3">
            {rest.map((post) => {
              const { type, title } = splitTitle(post.title);
              const href = `/blog/${post.slug || post.id}`;
              return (
                <li key={post.id}>
                  <article>
                    <Link to={href} className="focus-ring block" tabIndex={-1} aria-hidden="true">
                      {post.featuredImage ? (
                        <img src={post.featuredImage} alt="" loading="lazy" className="aspect-[16/9] w-full object-cover" />
                      ) : (
                        <div className="aspect-[16/9] w-full bg-ink" />
                      )}
                    </Link>
                    <div className="mt-4">
                      <PostMeta type={type} date={formatDate(post.publishDate)} author={post.authorName} />
                    </div>
                  <h3 className="mt-2 font-display text-[1.25rem] font-bold leading-snug text-ink">
                      <Link to={href} className="focus-ring hover:text-rust">{title}</Link>
                    </h3>
                    {post.postSummary && <p className="mt-2 line-clamp-3 leading-relaxed text-muted">{plainText(post.postSummary)}</p>}
                  </article>
                </li>
              );
            })}
          </ul>
        )}

        {postsHasMore && !q && loadMoreButton(() => fetchPosts(postsOffset + LIMIT), t('loadMorePosts'))}
      </>
    );
  };

  const renderNewsletters = () => {
    if (filteredNewsletters.length === 0) {
      return q ? emptyState(t('newslettersEmpty.noMatch'), t('newslettersEmpty.tryDifferent')) : emptyState(t('newslettersEmpty.empty'), t('newslettersEmpty.checkBack'));
    }
    return (
      <>
        <ul className="border-t-2 border-ink">
          {filteredNewsletters.map((nl) => {
            const { type, title } = splitTitle(nl.subject);
            const href = `/newsletter/${nl.id}`;
            return (
              <li key={nl.id} className="border-b border-line py-6">
                <article>
                  <PostMeta type={type} date={formatDate(nl.publishDate)} />
                  <h3 className="mt-2 font-display text-[1.25rem] font-bold leading-snug text-ink">
                    <Link to={href} className="focus-ring hover:text-rust">{title}</Link>
                  </h3>
                  {nl.previewText && <p className="mt-2 line-clamp-2 leading-relaxed text-muted">{nl.previewText}</p>}
                </article>
              </li>
            );
          })}
        </ul>
        {nlHasMore && !q && loadMoreButton(() => fetchNewsletters(nlOffset + LIMIT), t('loadMoreNewsletters'))}
      </>
    );
  };

  return (
    <div className="w-full bg-white font-body text-text">
      {/* Header */}
      <header className="bg-paper">
        <Container className="pb-12 pt-[120px] md:pb-16 md:pt-[150px]">
          <p className="text-sm font-semibold text-rust">{t('eyebrow')}</p>
          <h1 className="heading-display mt-3 text-[2.5rem] md:text-[3.5rem]">{t('title')}</h1>
          <p className="prose-lead mt-6 max-w-3xl">{t('subtitle')}</p>
        </Container>
      </header>

      {/* Toolbar: tabs and search */}
      <div className="sticky top-[61px] z-30 border-b border-line bg-white/95 backdrop-blur">
        <Container>
          <div className="flex flex-col-reverse gap-3 pt-4 md:flex-row md:items-end md:justify-between md:pt-0">
            <div role="tablist" aria-label={t('tabs.label')} onKeyDown={onTabKeyDown} className="flex">
              {TAB_IDS.map((id) => {
                const selected = tab === id;
                return (
                  <button
                    key={id}
                    ref={(el) => { tabRefs.current[id] = el; }}
                    id={`blog-tab-${id}`}
                    role="tab"
                    type="button"
                    aria-selected={selected}
                    aria-controls="blog-panel"
                    tabIndex={selected ? 0 : -1}
                    onClick={() => selectTab(id)}
                    className={`focus-ring whitespace-nowrap border-b-2 px-4 py-4 text-[0.9375rem] font-semibold transition-colors first:pl-0 ${
                      selected ? 'border-rust text-ink' : 'border-transparent text-muted hover:text-ink'
                    }`}
                  >
                    {id === 'blog' ? t('tabs.blogPosts') : t('tabs.newsletters')}
                  </button>
                );
              })}
            </div>

            <div className="relative w-full md:mb-2.5 md:w-80">
              <label htmlFor="blog-search" className="sr-only">
                {isBlog ? t('search.postsPlaceholder') : t('search.newslettersPlaceholder')}
              </label>
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" aria-hidden="true" />
              <input
                id="blog-search"
                type="search"
                placeholder={isBlog ? t('search.postsPlaceholder') : t('search.newslettersPlaceholder')}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full rounded-[2px] border border-line bg-white py-2.5 pl-9 pr-3 text-[0.9375rem] text-text placeholder:text-muted focus:border-ink focus:outline-none focus:ring-2 focus:ring-ink/20"
              />
            </div>
          </div>
        </Container>
      </div>

      {/* Panel */}
      <section id="blog-panel" role="tabpanel" aria-labelledby={`blog-tab-${tab}`} className="py-12 md:py-16">
        <Container>
          {!error && total > 0 && (
            <p className="mb-6 text-sm text-muted" aria-live="polite">
              {t('count.showing', { shown: shownCount, total })} {isBlog ? t('count.posts') : t('count.newsletters')}
            </p>
          )}

          {loading && (isBlog ? posts.length === 0 : newsletters.length === 0) && (
            <div className="flex items-center gap-3 border-t border-line py-16 text-lg text-muted" role="status">
              <Loader2 className="h-6 w-6 animate-spin text-rust" aria-hidden="true" />
              {t('loading')}
            </div>
          )}

          {error && (
            <div className="border-l-4 border-error bg-paper px-6 py-5" role="alert">
              <p className="font-semibold text-ink">{error}</p>
              <button
                type="button"
                onClick={() => (isBlog ? fetchPosts(0) : fetchNewsletters(0))}
                className="link-editorial focus-ring mt-2"
              >
                {t('tryAgain')}
              </button>
            </div>
          )}

          {!error && isBlog && !(postsLoading && posts.length === 0) && renderPosts()}
          {!error && !isBlog && !(nlLoading && newsletters.length === 0) && nlFetched && renderNewsletters()}
        </Container>
      </section>
    </div>
  );
};

export default Blog;
