import React from 'react';
import { useTranslation } from 'react-i18next';
import { Download } from 'lucide-react';
import { Container, Button } from '../ui/Editorial';

/*
  Journalist training (EnMAR / GoGMI, 2025) in the editorial style: a plain
  header (the only artwork is the text-heavy flyer, which sits in the
  sidebar), a ruled key-facts row, the programme write-up beside a sidebar
  with the flyer, downloads and contact, and a closing band.
*/

const EMAIL = 'info@gogmi.org.gh';
const PDF_URL = '/resources/pdfs/journalistdocument.pdf';
const FLYER_URL = '/journalist.training.webp';

const Marker = () => <span className="mt-[0.6rem] h-2 w-2 flex-shrink-0 bg-rust" aria-hidden="true"></span>;
const label = (s) => s.replace(/:\s*$/, '');

const JournalistTraining = () => {
  const { t } = useTranslation('journalistTraining');
  const list = (key) => t(key, { returnObjects: true });

  const facts = [
    ['dates', t('hero.dates')],
    ['location', t('hero.location')],
    ['venue', t('sidebar.locationValue')],
    ['cost', t('hero.free')],
    ['status', t('facts.completed')],
  ];

  const h2 = 'heading-display text-[1.75rem] md:text-[2rem]';
  const download = (href, name, text, variant = 'primary') => (
    <a
      href={href}
      download={name}
      className={`focus-ring inline-flex w-full items-center justify-center gap-2 rounded-[2px] border px-5 py-3 text-[0.9375rem] font-semibold transition-colors ${variant === 'primary'
        ? 'border-ink bg-ink text-white hover:border-rust hover:bg-rust'
        : 'border-ink text-ink hover:bg-ink hover:text-white'}`}
    >
      <Download className="h-4 w-4" aria-hidden="true" />
      {text}
    </a>
  );

  return (
    <div className="w-full bg-white font-body text-text">
      {/* Header */}
      <header className="bg-paper">
        <Container className="pb-12 pt-[120px] md:pb-16 md:pt-[150px]">
          <p className="text-sm font-semibold text-rust">{t('hero.badge')}</p>
          <h1 className="heading-display mt-3 max-w-4xl text-[2.25rem] md:text-[3rem]">{t('hero.title')}</h1>
          <p className="mt-6 text-[0.9375rem] text-muted">
            {t('partners.supportedBy')}{' '}
            <span className="font-semibold text-ink">EU-funded EnMAR Project</span>
            {' · '}
            <span className="font-semibold text-ink">Expertise France</span>
            {' · '}
            <span className="font-semibold text-ink">Gulf of Guinea Maritime Institute (GoGMI)</span>
          </p>
        </Container>
      </header>

      {/* Key facts */}
      <div className="border-y border-line">
        <Container>
          <dl className="grid grid-cols-2 md:grid-cols-5">
            {facts.map(([key, value]) => (
              <div
                key={key}
                className="border-line px-5 py-5 max-md:odd:pl-0 max-md:even:border-l max-md:[&:nth-child(n+3)]:border-t md:border-l md:px-6 md:first:border-l-0 md:first:pl-0"
              >
                <dt className="text-sm text-muted">{t(`facts.${key}`)}</dt>
                <dd className={`mt-1 font-display font-bold ${key === 'status' ? 'text-rust' : 'text-ink'}`}>{value}</dd>
              </div>
            ))}
          </dl>
        </Container>
      </div>

      <Container className="py-16 md:py-24">
        <div className="grid gap-14 lg:grid-cols-12">
          {/* Main column */}
          <div className="space-y-16 lg:col-span-8">
            <section aria-labelledby="jt-about">
              <h2 id="jt-about" className={h2}>{t('about.heading')}</h2>
              <div className="mt-6 space-y-5 text-lg leading-relaxed">
                <p className="prose-lead">{t('about.para1')}</p>
                <p>
                  {t('about.para2Prefix')} <strong className="font-semibold text-ink">{t('about.para2Strong')}</strong> {t('about.para2Suffix')}
                </p>
                <p>
                  {t('about.para3Prefix')} <em>{t('about.para3Em')}</em>{t('about.para3Suffix')}
                </p>
                <p className="text-muted">{t('about.para4')}</p>
                <p className="text-muted">{t('about.para5')}</p>
              </div>
            </section>

            <section aria-labelledby="jt-who">
              <h2 id="jt-who" className={h2}>{t('whoShouldApplySection.heading')}</h2>
              <ul className="mt-6 border-t border-line">
                {list('whoShouldApply').map((item) => (
                  <li key={item} className="flex gap-3 border-b border-line py-4 text-lg leading-relaxed"><Marker />{item}</li>
                ))}
              </ul>
              <aside className="mt-8 border-l-4 border-rust pl-5">
                <h3 className="font-semibold text-ink">{t('whoShouldApplySection.specialConsiderationLabel')}</h3>
                <p className="mt-1 text-lg leading-relaxed text-muted">{t('whoShouldApplySection.specialConsiderationBody')}</p>
              </aside>
            </section>

            <section aria-labelledby="jt-highlights">
              <h2 id="jt-highlights" className={h2}>{t('highlightsSection.heading')}</h2>
              <ul className="mt-6 grid gap-8 md:grid-cols-3">
                {list('programHighlights').map((item) => (
                  <li key={item} className="border-t-2 border-ink pt-4 text-lg leading-relaxed">{item}</li>
                ))}
              </ul>
            </section>

            <section aria-labelledby="jt-materials">
              <h2 id="jt-materials" className={h2}>{t('materialsSection.heading')}</h2>
              <dl className="mt-6 border-t border-line">
                {list('applicationMaterials').map((item) => {
                  const [term, ...rest] = item.split(':');
                  return (
                    <div key={item} className="grid gap-1 border-b border-line py-4 md:grid-cols-12 md:gap-8">
                      <dt className="font-semibold text-ink md:col-span-4">{term}</dt>
                      <dd className="text-lg leading-relaxed text-muted md:col-span-8">{rest.join(':').trim()}</dd>
                    </div>
                  );
                })}
                <div className="grid gap-1 border-b border-line py-4 md:grid-cols-12 md:gap-8">
                  <dt className="font-semibold text-ink md:col-span-4">{label(t('materialsSection.languageRequirementLabel'))}</dt>
                  <dd className="text-lg leading-relaxed text-muted md:col-span-8">{t('materialsSection.languageRequirementBody')}</dd>
                </div>
              </dl>
            </section>

            <section aria-labelledby="jt-logistics">
              <h2 id="jt-logistics" className={h2}>{t('logistics.heading')}</h2>
              <dl className="mt-6 border-t border-line">
                {['cost', 'venue', 'international'].map((k) => (
                  <div key={k} className="grid gap-1 border-b border-line py-4 md:grid-cols-12 md:gap-8">
                    <dt className="font-semibold text-ink md:col-span-4">{label(t(`logistics.${k}Label`))}</dt>
                    <dd className="text-lg leading-relaxed text-muted md:col-span-8">{t(`logistics.${k}Body`)}</dd>
                  </div>
                ))}
              </dl>
            </section>
          </div>

          {/* Sidebar */}
          <aside className="lg:col-span-4">
            <div className="space-y-10">
              <div className="border-l-4 border-rust bg-paper px-5 py-4">
                <p className="font-semibold text-ink">{t('sidebar.statusMessage')}</p>
                <p className="mt-1 text-muted">{t('sidebar.statusSubtext')}</p>
              </div>

              <div>
                <h2 className="font-display text-[1.25rem] font-bold text-ink">{t('sidebar.keyDatesHeading')}</h2>
                <dl className="mt-3 border-t border-line">
                  {list('keyDates').map((d) => (
                    <div key={d.label} className="border-b border-line py-3">
                      <dt className="text-sm text-muted">{d.label}</dt>
                      <dd className="mt-0.5 font-semibold text-ink">{d.date}</dd>
                    </div>
                  ))}
                </dl>
                <p className="mt-4 text-sm text-muted">{t('sidebar.locationSubtext')}</p>
              </div>

              <div>
                <h2 className="font-display text-[1.25rem] font-bold text-ink">{t('sidebar.flyerHeading')}</h2>
                <img src={FLYER_URL} alt={t('sidebar.flyerAlt')} loading="lazy" className="mt-3 w-full border border-line" />
                <div className="mt-3">{download(FLYER_URL, 'Journalist-Training-Flyer.webp', t('sidebar.downloadFlyer'), 'secondary')}</div>
              </div>

              <div>
                <h2 className="font-display text-[1.25rem] font-bold text-ink">{t('sidebar.documentHeading')}</h2>
                <p className="mt-2 text-muted">{t('sidebar.documentBody')}</p>
                <div className="mt-4">{download(PDF_URL, 'Journalist-Training-Programme.pdf', t('sidebar.downloadPdf'))}</div>
              </div>

              <div className="border-t border-line pt-6">
                <h2 className="font-display text-[1.25rem] font-bold text-ink">{t('sidebar.questionsHeading')}</h2>
                <p className="mt-2 text-muted">{t('sidebar.questionsBody')}</p>
                <a href={`mailto:${EMAIL}`} className="link-editorial focus-ring mt-2 inline-block text-lg">{EMAIL}</a>
              </div>
            </div>
          </aside>
        </div>
      </Container>

      {/* Closing band */}
      <section className="bg-ink py-16 text-white md:py-20">
        <Container>
          <div className="grid gap-8 md:grid-cols-12 md:items-end">
            <div className="md:col-span-7">
              <h2 className="heading-display !text-white text-[2rem] md:text-[2.75rem]">{t('cta.heading')}</h2>
              <p className="mt-4 max-w-2xl text-lg leading-relaxed text-on-dark">{t('cta.body')}</p>
            </div>
            <div className="flex flex-wrap gap-3 md:col-span-5 md:justify-end">
              <Button to="/services/capacitybuilding" variant="onDark">{t('cta.viewAll')}</Button>
              <Button to={`mailto:${EMAIL}`} variant="outlineOnDark">{t('cta.contact')}</Button>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
};

export default JournalistTraining;
