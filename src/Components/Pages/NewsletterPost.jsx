import React, { useState, useEffect, useMemo } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ExternalLink, Loader2 } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Container } from '../ui/Editorial';
import { splitTitle, cleanNewsletterHtml } from '../../utils/hubspot';

/*
  One issue of the Gulf Review newsletter in the editorial style, matching
  the blog post page: a plain header with the series name, subject and date,
  then the issue in a readable column. The email's own inline styling is
  stripped so it takes the site's type; a link to the HubSpot web version
  stays for anyone who wants the email layout.
*/

const API_URL = 'https://api.gogmi.org.gh/api';
const BACK_TO = '/blog?tab=newsletter';

const NewsletterPost = () => {
  const { t, i18n } = useTranslation('newsletterPost');
  const { id } = useParams();
  const [newsletter, setNewsletter] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [more, setMore] = useState([]);

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      setError(null);
      try {
        const res = await fetch(`${API_URL}/courses/hubspot-newsletter.php?action=single&id=${encodeURIComponent(id)}`);
        const data = await res.json();
        if (data.success) setNewsletter(data.data);
        else setError(data.message || t('errors.notFound'));
      } catch {
        setError(t('errors.loadFailed'));
      } finally {
        setLoading(false);
      }
    };
    load();
    window.scrollTo(0, 0);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  // Recent issues for the "More issues" list (failures are ignored)
  useEffect(() => {
    let active = true;
    fetch(`${API_URL}/courses/hubspot-newsletter.php?action=list`)
      .then((r) => r.json())
      .then((data) => { if (active && data.success) setMore(data.data.newsletters || []); })
      .catch(() => {});
    return () => { active = false; };
  }, []);

  const body = useMemo(() => (newsletter?.html ? cleanNewsletterHtml(newsletter.html) : ''), [newsletter]);

  const formatDate = (dateStr) =>
    dateStr ? new Date(dateStr).toLocaleDateString(i18n.language || 'en-GB', { day: 'numeric', month: 'long', year: 'numeric' }) : '';

  const backLink = (
    <Link to={BACK_TO} className="link-editorial focus-ring inline-flex items-center gap-2 text-sm">
      <ArrowLeft className="h-4 w-4" aria-hidden="true" />
      {t('nav.backToNewsletters')}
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

  if (error || !newsletter) {
    return (
      <div className="w-full bg-paper font-body text-text">
        <Container className="pb-24 pt-[120px] md:pt-[150px]">
          {backLink}
          <h1 className="heading-display mt-8 text-[2.25rem] md:text-[3rem]">{t('errors.notFound')}</h1>
          <p className="prose-lead mt-4 max-w-2xl">{error || t('errors.loadFailed')}</p>
        </Container>
      </div>
    );
  }

  const { type, title } = splitTitle(newsletter.subject);
  const others = more.filter((n) => String(n.id) !== String(newsletter.id)).slice(0, 3);

  const originalLink = newsletter.absoluteUrl && (
    <a
      href={newsletter.absoluteUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="focus-ring inline-flex items-center gap-2 rounded-[2px] border border-ink px-4 py-2 text-[0.9375rem] font-semibold text-ink transition-colors hover:bg-ink hover:text-white"
    >
      {t('nav.openOriginal')}
      <ExternalLink className="h-4 w-4" aria-hidden="true" />
      <span className="sr-only">{t('nav.newTab')}</span>
    </a>
  );

  return (
    <div className="w-full bg-white font-body text-text">
      {/* Header */}
      <header className="bg-paper">
        <Container className="pb-10 pt-[120px] md:pb-14 md:pt-[150px]">
          {backLink}
          <div className="mt-8 max-w-4xl">
            <p className="text-sm font-semibold text-rust">{type || t('badge')}</p>
            <h1 className="heading-display mt-3 text-[2rem] md:text-[2.75rem]">{title}</h1>
            {newsletter.previewText && <p className="prose-lead mt-5 max-w-3xl">{newsletter.previewText}</p>}
            <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
              <p className="text-muted">
                <time dateTime={newsletter.publishDate}>{formatDate(newsletter.publishDate)}</time>
              </p>
              {originalLink}
            </div>
          </div>
        </Container>
      </header>

      {/* Issue */}
      <Container className="py-12 md:py-16">
        {body ? (
          <article className="article-body newsletter-body mx-auto max-w-[44rem]" dangerouslySetInnerHTML={{ __html: body }} />
        ) : (
          <div className="mx-auto max-w-[44rem] border-t-2 border-ink pt-6">
            <h2 className="font-display text-[1.375rem] font-bold text-ink">{t('fallback.title')}</h2>
            <p className="mt-3 text-lg leading-relaxed text-muted">{t('fallback.subtitle')}</p>
            {newsletter.absoluteUrl && <div className="mt-6">{originalLink}</div>}
          </div>
        )}

        <div className="mx-auto mt-14 flex max-w-[44rem] flex-wrap items-center justify-between gap-4 border-t border-line pt-6">
          {backLink}
          {body && originalLink}
        </div>
      </Container>

      {/* More issues */}
      {others.length > 0 && (
        <section aria-labelledby="more-issues" className="border-t border-line bg-paper py-14 md:py-20">
          <Container>
            <h2 id="more-issues" className="font-display text-[1.5rem] font-bold text-ink">{t('more.heading')}</h2>
            <ul className="mt-8 border-t border-line">
              {others.map((n) => {
                const s = splitTitle(n.subject);
                return (
                  <li key={n.id} className="grid gap-1 border-b border-line py-5 md:grid-cols-12 md:gap-8">
                    <p className="text-sm text-muted md:col-span-3 md:pt-0.5">{formatDate(n.publishDate)}</p>
                    <h3 className="font-display text-[1.125rem] font-bold leading-snug text-ink md:col-span-9">
                      <Link to={`/newsletter/${n.id}`} className="focus-ring hover:text-rust">{s.title}</Link>
                    </h3>
                  </li>
                );
              })}
            </ul>
            <Link to={BACK_TO} className="link-editorial focus-ring mt-10 inline-block">{t('more.all')}</Link>
          </Container>
        </section>
      )}
    </div>
  );
};

export default NewsletterPost;
