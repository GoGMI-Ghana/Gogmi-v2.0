import React from 'react';
import { useTranslation } from 'react-i18next';
import { Container, Button, TextLink } from '../ui/Editorial';

/*
  Careers in the editorial style. The old page had a stock hero photo, a
  search box and two filters for a single closed role (whose category was
  not even one of the filter options), and an empty "unsolicited
  applications" section. It now states plainly whether any roles are open,
  lists recently closed ones, points to other ways to work with GoGMI, and
  invites speculative applications.

  To advertise a role: add it to ROLES with status 'open' and its closing
  date, and add its text under jobs.<id> in each careers.json.
*/

const CAREERS_EMAIL = 'info@gogmi.org.gh';

const ROLES = [
  { id: 1, status: 'closed', type: 'fullTime', location: 'Accra, Ghana', closes: '2024-12-15' },
];

const OTHER_WAYS = [
  { key: 'membership', to: '/membership' },
  { key: 'ecop', to: '/ecop' },
  { key: 'linkedin', to: 'https://www.linkedin.com/company/gulf-of-guinea-maritime-institute/' },
];

const Careers = () => {
  const { t, i18n } = useTranslation('careers');
  const lang = i18n.language || 'en-GB';
  const formatDate = (iso) => new Date(iso).toLocaleDateString(lang, { day: 'numeric', month: 'long', year: 'numeric' });
  const h2 = 'heading-display text-[2rem] md:text-[2.5rem]';

  const today = new Date().toISOString().slice(0, 10);
  const open = ROLES.filter((r) => r.status === 'open' && r.closes >= today);
  const closed = ROLES.filter((r) => !open.includes(r));

  const meta = (role) => [t(`jobs.${role.id}.category`), t(`types.${role.type}`), role.location];

  return (
    <div className="w-full bg-white font-body text-text">
      {/* Header */}
      <header className="bg-paper">
        <Container className="pb-12 pt-[120px] md:pb-16 md:pt-[150px]">
          <p className="text-sm font-semibold text-rust">{t('hero.badge')}</p>
          <h1 className="heading-display mt-3 max-w-4xl text-[2.5rem] md:text-[3.5rem]">{t('hero.title')}</h1>
          <p className="prose-lead mt-6 max-w-3xl">{t('hero.subtitle')}</p>
        </Container>
      </header>

      {/* Current vacancies */}
      <section aria-labelledby="careers-open" className="py-16 md:py-24">
        <Container>
          <h2 id="careers-open" className={h2}>{t('positions.heading')}</h2>

          {open.length === 0 ? (
            <div className="mt-8 max-w-3xl border-l-4 border-ink bg-paper px-6 py-5">
              <p className="text-lg font-semibold text-ink">{t('positions.none')}</p>
              <p className="mt-2 leading-relaxed">{t('positions.noneHint')}</p>
            </div>
          ) : (
            <ul className="mt-10 space-y-14">
              {open.map((role) => (
                <li key={role.id} className="border-t-2 border-ink pt-6">
                  <p className="text-sm text-muted">{meta(role).join(' · ')}</p>
                  <h3 className="mt-2 font-display text-[1.5rem] font-bold text-ink">{t(`jobs.${role.id}.title`)}</h3>
                  <p className="mt-2 font-semibold text-rust">{t('job.applyBy', { date: formatDate(role.closes) })}</p>
                  <p className="mt-4 max-w-3xl text-lg leading-relaxed">{t(`jobs.${role.id}.description`)}</p>
                  <div className="mt-8 grid gap-10 md:grid-cols-2">
                    {['responsibilities', 'requirements'].map((list) => (
                      <div key={list}>
                        <h4 className="border-b border-line pb-2 font-display text-[1.125rem] font-bold text-ink">{t(`job.${list}`)}</h4>
                        <ul>
                          {t(`jobs.${role.id}.${list}`, { returnObjects: true }).map((item) => (
                            <li key={item} className="flex gap-3 border-b border-line py-3">
                              <span className="mt-[0.6rem] h-2 w-2 flex-shrink-0 bg-rust" aria-hidden="true" />
                              {item}
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                  <div className="mt-8">
                    <Button to={`mailto:${CAREERS_EMAIL}?subject=${encodeURIComponent(`Application: ${t(`jobs.${role.id}.title`)}`)}`}>
                      {t('job.apply')}
                    </Button>
                  </div>
                </li>
              ))}
            </ul>
          )}

          {closed.length > 0 && (
            <div className="mt-16">
              <h3 className="font-display text-[1.25rem] font-bold text-ink">{t('positions.closedHeading')}</h3>
              <ul className="mt-4 border-t border-line">
                {closed.map((role) => (
                  <li key={role.id} className="grid gap-1 border-b border-line py-4 md:grid-cols-12 md:gap-8">
                    <p className="font-semibold text-ink md:col-span-5">{t(`jobs.${role.id}.title`)}</p>
                    <p className="text-muted md:col-span-4">{meta(role).join(' · ')}</p>
                    <p className="text-muted md:col-span-3 md:text-right">{t('job.closedOn', { date: formatDate(role.closes) })}</p>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </Container>
      </section>

      {/* Other ways to work with GoGMI */}
      <section aria-labelledby="careers-other" className="border-t border-line bg-paper py-16 md:py-24">
        <Container>
          <h2 id="careers-other" className={h2}>{t('other.heading')}</h2>
          <div className="mt-10 grid gap-x-10 gap-y-10 md:grid-cols-3">
            {OTHER_WAYS.map((item) => (
              <div key={item.key} className="border-t-2 border-ink pt-5">
                <h3 className="font-display text-[1.25rem] font-bold text-ink">{t(`other.items.${item.key}.title`)}</h3>
                <p className="mt-3 leading-relaxed">{t(`other.items.${item.key}.desc`)}</p>
                <TextLink to={item.to} className="mt-4">{t(`other.items.${item.key}.link`)}</TextLink>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Speculative applications */}
      <section className="bg-ink py-16 text-white md:py-20">
        <Container>
          <div className="grid gap-8 md:grid-cols-12 md:items-end">
            <div className="md:col-span-8">
              <h2 className="heading-display !text-white text-[2rem] md:text-[2.75rem]">{t('cta.heading')}</h2>
              <p className="mt-4 max-w-2xl text-lg leading-relaxed text-on-dark">{t('cta.body')}</p>
            </div>
            <div className="flex md:col-span-4 md:justify-end">
              <Button to={`mailto:${CAREERS_EMAIL}?subject=${encodeURIComponent('Expression of interest')}`} variant="onDark">
                {t('cta.button')}
              </Button>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
};

export default Careers;
