import React, { useEffect, useState, useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { Loader2 } from 'lucide-react';
import { Container, Button } from '../ui/Editorial';

/*
  Member directory in the editorial style. It is a data page, so the
  members are a table (name, position, organisation, country) sorted by
  name, with a labelled search above it and a live count; on small screens
  each row stacks. The old version used initial-avatar cards with
  truncated text, a dotted gradient header and pulsing skeleton cards.
*/

const API_URL = 'https://api.gogmi.org.gh/api/members/public-list.php';

const clean = (m) => ({
  name: (m.full_name || '').trim(),
  position: (m.position || '').trim(),
  organization: (m.organization || '').trim(),
  country: (m.country || '').trim(),
});

const OurMembers = () => {
  const { t, i18n } = useTranslation('ourMembers');
  const [members, setMembers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [query, setQuery] = useState('');

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const res = await fetch(API_URL);
        const data = await res.json();
        if (cancelled) return;
        if (data.success) setMembers((data.data || []).map(clean).filter((m) => m.name));
        else setError(data.message || t('errors.loadFailed'));
      } catch {
        if (!cancelled) setError(t('errors.connectionFailed'));
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => { cancelled = true; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const sorted = useMemo(
    () => [...members].sort((a, b) => a.name.localeCompare(b.name, i18n.language)),
    [members, i18n.language]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return sorted;
    return sorted.filter((m) =>
      [m.name, m.organization, m.position, m.country].some((field) => field.toLowerCase().includes(q))
    );
  }, [sorted, query]);

  const columns = ['name', 'position', 'organization', 'country'];

  return (
    <div className="w-full bg-white font-body text-text">
      {/* Header */}
      <header className="bg-paper">
        <Container className="pb-12 pt-[120px] md:pb-16 md:pt-[150px]">
          <p className="text-sm font-semibold text-rust">{t('badge')}</p>
          <h1 className="heading-display mt-3 max-w-4xl text-[2.25rem] md:text-[3.25rem]">{t('hero.title')}</h1>
          <p className="prose-lead mt-6 max-w-3xl">{t('hero.subtitle')}</p>
        </Container>
      </header>

      {/* Directory */}
      <section aria-labelledby="members-heading" className="py-12 md:py-16">
        <Container>
          <h2 id="members-heading" className="sr-only">{t('table.caption')}</h2>

          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="w-full max-w-md">
              <label htmlFor="member-search" className="block font-semibold text-ink">{t('search.label')}</label>
              <p id="member-search-hint" className="mt-1 text-sm text-muted">{t('search.placeholder')}</p>
              <input
                id="member-search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                aria-describedby="member-search-hint"
                autoComplete="off"
                className="focus-ring mt-2 w-full rounded-[2px] border-2 border-ink bg-white px-3 py-2.5 text-[1.0625rem] text-text"
              />
            </div>
            {!loading && !error && (
              <p className="text-muted" aria-live="polite">
                {query.trim()
                  ? t('resultsShowing', { shown: filtered.length, count: members.length })
                  : t('resultsCount', { count: members.length })}
              </p>
            )}
          </div>

          <div className="mt-8">
            {loading && (
              <p className="flex items-center gap-3 py-10 text-lg text-muted" role="status">
                <Loader2 className="h-6 w-6 animate-spin text-rust" aria-hidden="true" />
                {t('loading')}
              </p>
            )}

            {error && !loading && (
              <div className="border-l-4 border-error bg-paper px-6 py-5" role="alert">
                <p className="font-semibold text-error">{error}</p>
              </div>
            )}

            {!loading && !error && filtered.length === 0 && (
              <div className="border-t-2 border-ink py-8">
                <p className="text-lg font-semibold text-ink">
                  {members.length === 0 ? t('empty.noMembers') : t('empty.noResults')}
                </p>
                {query && (
                  <button type="button" onClick={() => setQuery('')} className="link-editorial focus-ring mt-3">
                    {t('search.clear')}
                  </button>
                )}
              </div>
            )}

            {!loading && !error && filtered.length > 0 && (
              <table className="w-full border-collapse text-left">
                <caption className="sr-only">{t('table.caption')}</caption>
                <thead className="max-md:sr-only">
                  <tr className="border-b-2 border-ink">
                    {columns.map((c) => (
                      <th key={c} scope="col" className="py-3 pr-6 text-sm font-semibold text-ink">{t(`table.${c}`)}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="max-md:border-t-2 max-md:border-ink">
                  {filtered.map((m) => (
                    <tr key={`${m.name}-${m.organization}`} className="border-b border-line max-md:block max-md:py-4">
                      <th scope="row" className="py-4 pr-6 align-top font-semibold text-ink max-md:block max-md:py-0">{m.name}</th>
                      <td className="py-4 pr-6 align-top max-md:block max-md:py-0 max-md:pt-1">{m.position}</td>
                      <td className="py-4 pr-6 align-top max-md:block max-md:py-0">{m.organization}</td>
                      <td className="py-4 align-top text-muted max-md:block max-md:py-0 max-md:pt-1 max-md:text-sm">{m.country}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </Container>
      </section>

      {/* Closing band */}
      <section className="bg-ink py-16 text-white md:py-20">
        <Container>
          <div className="grid gap-8 md:grid-cols-12 md:items-end">
            <div className="md:col-span-8">
              <h2 className="heading-display !text-white text-[2rem] md:text-[2.75rem]">{t('join.heading')}</h2>
              <p className="mt-4 max-w-2xl text-lg leading-relaxed text-on-dark">{t('join.body')}</p>
            </div>
            <div className="flex md:col-span-4 md:justify-end">
              <Button to="/membership" variant="onDark">{t('cta')}</Button>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
};

export default OurMembers;
