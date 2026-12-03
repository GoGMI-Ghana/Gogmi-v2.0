import React from 'react';
import { useTranslation } from 'react-i18next';
import { Container, Button, PageHero } from '../ui/Editorial';

/*
  Maritime Security Interventions Audit (ongoing research) in the editorial
  style: a photo hero from a GoGMI stakeholder roundtable, the research
  questions in ruled columns, the phases and their methods as one table, the
  planned outputs on navy, expected outcomes, and a closing band.
*/

const EMAIL = 'info@gogmi.org.gh';

const Marker = () => <span className="mt-[0.6rem] h-2 w-2 flex-shrink-0 bg-rust" aria-hidden="true"></span>;

const MaritimeSecurityAudit = () => {
  const { t } = useTranslation('maritimeSecurityAudit');
  const list = (key) => t(key, { returnObjects: true });

  const phases = list('phases');
  const phaseMethods = list('methodology.phaseMethods');
  const table = list('phasesSection.table');

  const h2 = 'heading-display text-[2rem] md:text-[2.5rem]';
  const eyebrow = 'text-sm font-semibold text-rust';
  const h3 = 'font-display text-[1.25rem] font-bold leading-snug text-ink';

  return (
    <div className="w-full bg-white font-body text-text">
      <PageHero
        image="/bossess.jpg"
        alt={t('hero.imageAlt')}
        position="60% 40%"
        eyebrow={t('hero.badge')}
        title={t('hero.title')}
        subtitle={t('hero.subtitle')}
      >
        <Button to={`mailto:${EMAIL}`} variant="onDark">{t('hero.contact')}</Button>
      </PageHero>

      {/* Areas of exploration */}
      <section aria-labelledby="msa-exploration" className="py-16 md:py-24">
        <Container>
          <div className="max-w-3xl">
            <p className={eyebrow}>{t('exploration.label')}</p>
            <h2 id="msa-exploration" className={`${h2} mt-2`}>{t('exploration.heading')}</h2>
            <p className="prose-lead mt-4">{t('exploration.intro')}</p>
          </div>
          <div className="mt-12 grid gap-10 md:grid-cols-3">
            {list('explorationAreas').map((area) => (
              <div key={area.title} className="border-t-2 border-ink pt-5">
                <h3 className={h3}>{area.title}</h3>
                <ul className="mt-4 space-y-3">
                  {area.questions.map((q) => (
                    <li key={q} className="flex gap-3 leading-relaxed"><Marker />{q}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Phases and methods */}
      <section aria-labelledby="msa-phases" className="border-t border-line bg-paper py-16 md:py-24">
        <Container>
          <div className="max-w-3xl">
            <p className={eyebrow}>{t('phasesSection.label')}</p>
            <h2 id="msa-phases" className={`${h2} mt-2`}>{t('phasesSection.heading')}</h2>
            <p className="mt-4 text-lg leading-relaxed">{t('phasesSection.intro')}</p>
            <h3 className={`${h3} mt-8`}>{t('methodology.heading')}</h3>
            <p className="mt-3 text-lg leading-relaxed">{t('methodology.intro')}</p>
          </div>

          {/* Desktop: table */}
          <table className="mt-12 hidden w-full border-collapse text-left md:table">
            <caption className="mb-4 text-left text-sm text-muted">{table.caption}</caption>
            <thead>
              <tr className="border-b-2 border-ink">
                <th scope="col" className="w-[18%] py-3 pr-6 text-sm font-semibold text-ink">{table.phase}</th>
                <th scope="col" className="w-[52%] py-3 pr-6 text-sm font-semibold text-ink">{table.focus}</th>
                <th scope="col" className="py-3 text-sm font-semibold text-ink">{table.methods}</th>
              </tr>
            </thead>
            <tbody>
              {phases.map((phase, i) => (
                <tr key={phase.title} className="border-b border-line align-top">
                  <th scope="row" className="py-5 pr-6 font-display text-[1.125rem] font-bold text-ink">{phase.title}</th>
                  <td className="py-5 pr-6 leading-relaxed">{phase.description}</td>
                  <td className="py-5">
                    <ul className="space-y-1.5">
                      {(phaseMethods[i] || []).map((m) => <li key={m} className="text-[0.9375rem]">{m}</li>)}
                    </ul>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {/* Mobile: stacked list */}
          <div className="mt-10 md:hidden">
            <p className="mb-4 text-sm text-muted">{table.caption}</p>
            <ul className="border-t-2 border-ink">
              {phases.map((phase, i) => (
                <li key={phase.title} className="border-b border-line py-5">
                  <h3 className={h3}>{phase.title}</h3>
                  <p className="mt-2 leading-relaxed">{phase.description}</p>
                  <p className="mt-3 text-sm font-semibold text-ink">{table.methods}</p>
                  <p className="mt-1 text-[0.9375rem] text-muted">{(phaseMethods[i] || []).join(' · ')}</p>
                </li>
              ))}
            </ul>
          </div>

          {/* Documentary sources */}
          <div className="mt-16">
            <h3 className={h3}>{t('methodology.sourcesHeading')}</h3>
            <p className="mt-2 max-w-3xl text-lg leading-relaxed text-muted">{t('methodology.sourcesIntro')}</p>
            <ul className="mt-6 grid border-t border-line sm:grid-cols-2 sm:gap-x-10 lg:grid-cols-3">
              {list('documentarySources').map((s) => (
                <li key={s} className="flex gap-3 border-b border-line py-3 leading-relaxed"><Marker />{s}</li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      {/* Major outputs */}
      <section aria-labelledby="msa-outputs" className="bg-ink py-16 text-white md:py-24">
        <Container>
          <div className="max-w-3xl">
            <p className="text-sm font-semibold text-sand">{t('outputsSection.label')}</p>
            <h2 id="msa-outputs" className={`${h2} mt-2 !text-white`}>{t('outputsSection.heading')}</h2>
            <p className="mt-4 text-lg leading-relaxed text-on-dark">{t('outputsSection.intro')}</p>
          </div>
          <ul className="mt-12 border-t border-white/25">
            {list('outputs').map((o) => (
              <li key={o.title} className="grid gap-3 border-b border-white/25 py-7 md:grid-cols-12 md:gap-8">
                <h3 className="font-display text-[1.25rem] font-bold leading-snug text-white md:col-span-4">{o.title}</h3>
                <p className="text-lg leading-relaxed text-on-dark md:col-span-8">{o.description}</p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* Outcomes and impacts */}
      <section aria-labelledby="msa-outcomes" className="py-16 md:py-24">
        <Container>
          <div className="max-w-3xl">
            <p className={eyebrow}>{t('outcomesSection.label')}</p>
            <h2 id="msa-outcomes" className={`${h2} mt-2`}>{t('outcomesSection.heading')}</h2>
            <p className="prose-lead mt-4">{t('outcomesSection.intro')}</p>
          </div>
          <div className="mt-12 grid gap-12 md:grid-cols-2">
            {[
              ['shortTermHeading', 'shortTermOutcomes'],
              ['longTermHeading', 'longTermImpacts'],
            ].map(([heading, key]) => (
              <div key={key} className="border-t-2 border-ink pt-5">
                <h3 className={h3}>{t(`outcomesSection.${heading}`)}</h3>
                <ul className="mt-4 space-y-4">
                  {list(key).map((item) => (
                    <li key={item} className="flex gap-3 text-lg leading-relaxed"><Marker />{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Closing band */}
      <section className="bg-ink py-16 text-white md:py-20">
        <Container>
          <div className="grid gap-8 md:grid-cols-12 md:items-end">
            <div className="md:col-span-7">
              <h2 className="heading-display !text-white text-[2rem] md:text-[2.75rem]">{t('cta.heading')}</h2>
              <p className="mt-4 max-w-2xl text-lg leading-relaxed text-on-dark">{t('cta.body')}</p>
            </div>
            <div className="flex flex-wrap gap-3 md:col-span-5 md:justify-end">
              <Button to="/services/research" variant="onDark">{t('cta.research')}</Button>
              <Button to={`mailto:${EMAIL}`} variant="outlineOnDark">{t('cta.contact')}</Button>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
};

export default MaritimeSecurityAudit;
