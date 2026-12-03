import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Container, Button } from '../ui/Editorial';

/*
  The Blue Mentorship Programme in the editorial style. The old hero image
  was a stock picture of students (not the programme's mentees) under a
  navy overlay, so the page opens with a plain header. The three programme
  elements run in order, so they are set out as a timeline with their
  periods; the impact areas sit on a navy band and the incubator themes
  are a ruled list beside the incubator text.
*/

const BlueMentorship = () => {
  const { t } = useTranslation('blueMentorship');
  const h2 = 'heading-display text-[2rem] md:text-[2.5rem]';

  const impacts = t('impacts.items', { returnObjects: true });
  const elements = t('elements.items', { returnObjects: true });
  const themes = t('incubator.themes', { returnObjects: true });

  return (
    <div className="w-full bg-white font-body text-text">
      {/* Header */}
      <header className="bg-paper">
        <Container className="pb-12 pt-[120px] md:pb-16 md:pt-[150px]">
          <Link to="/services/capacitybuilding" className="link-editorial focus-ring inline-flex items-center gap-2 text-sm">
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            {t('hero.backLink')}
          </Link>
          <p className="mt-8 text-sm font-semibold text-rust">{t('hero.badge')}</p>
          <h1 className="heading-display mt-3 max-w-4xl text-[2.5rem] md:text-[3.5rem]">{t('hero.title')}</h1>
          <p className="prose-lead mt-6 max-w-3xl">{t('hero.subtitle')}</p>
          <p className="mt-6 flex items-center gap-2 text-sm font-semibold text-ink">
            <span className="h-2 w-2 bg-success" aria-hidden="true" />
            {t('hero.statusBadge')}
          </p>
        </Container>
      </header>

      {/* Origin */}
      <section aria-labelledby="bmp-origin" className="py-16 md:py-24">
        <Container>
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-4">
              <p className="text-sm font-semibold text-rust">{t('origin.eyebrow')}</p>
              <h2 id="bmp-origin" className={`${h2} mt-2`}>{t('origin.heading')}</h2>
            </div>
            <div className="space-y-5 text-lg leading-relaxed lg:col-span-8">
              <p className="prose-lead">{t('origin.para1')}</p>
              <p>{t('origin.para2')}</p>
              <p>{t('origin.para3')}</p>
            </div>
          </div>
        </Container>
      </section>

      {/* Impact areas */}
      <section aria-labelledby="bmp-impacts" className="bg-ink py-16 text-white md:py-24">
        <Container>
          <div className="max-w-3xl">
            <p className="text-sm font-semibold text-sand">{t('impacts.eyebrow')}</p>
            <h2 id="bmp-impacts" className={`${h2} mt-2 !text-white`}>{t('impacts.heading')}</h2>
            <p className="mt-4 text-lg leading-relaxed text-on-dark">{t('impacts.subtitle')}</p>
          </div>
          <div className="mt-12 grid gap-x-12 gap-y-10 md:grid-cols-2">
            {impacts.map((item) => (
              <div key={item.title} className="border-t-2 border-white/40 pt-5">
                <h3 className="font-display text-[1.25rem] font-bold leading-snug text-white">{item.title}</h3>
                <p className="mt-3 leading-relaxed text-on-dark">{item.desc}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Programme elements, as a timeline */}
      <section aria-labelledby="bmp-elements" className="py-16 md:py-24">
        <Container>
          <div className="max-w-3xl">
            <p className="text-sm font-semibold text-rust">{t('elements.eyebrow')}</p>
            <h2 id="bmp-elements" className={`${h2} mt-2`}>{t('elements.heading')}</h2>
            <p className="prose-lead mt-4">{t('elements.subtitle')}</p>
          </div>
          <ol className="mt-12">
            {elements.map((el) => (
              <li key={el.title} className="grid gap-2 md:grid-cols-12 md:gap-10">
                <p className="pt-1 font-semibold text-rust md:col-span-3 md:text-right">{el.period}</p>
                <div className="relative border-l-2 border-line pb-12 pl-6 md:col-span-9 md:pl-10">
                  <span className="absolute -left-[7px] top-2 h-3 w-3 bg-ink" aria-hidden="true" />
                  <h3 className="font-display text-[1.375rem] font-bold leading-snug text-ink">{el.title}</h3>
                  <p className="mt-3 max-w-3xl text-lg leading-relaxed">{el.desc}</p>
                </div>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      {/* Maritime Business Incubator */}
      <section aria-labelledby="bmp-incubator" className="border-t border-line bg-paper py-16 md:py-24">
        <Container>
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-7">
              <p className="text-sm font-semibold text-rust">{t('incubator.eyebrow')}</p>
              <h2 id="bmp-incubator" className={`${h2} mt-2`}>{t('incubator.heading')}</h2>
              <div className="mt-6 space-y-5 text-lg leading-relaxed">
                <p className="prose-lead">{t('incubator.para1')}</p>
                <p>{t('incubator.para2')}</p>
                <p>{t('incubator.para3')}</p>
              </div>
            </div>
            <aside aria-labelledby="bmp-themes" className="lg:col-span-5">
              <h3 id="bmp-themes" className="border-b-2 border-ink pb-3 font-display text-[1.25rem] font-bold text-ink">
                {t('incubator.themesHeading')}
              </h3>
              <dl>
                {themes.map((theme) => (
                  <div key={theme.label} className="border-b border-line py-4">
                    <dt className="font-semibold text-ink">{theme.label}</dt>
                    <dd className="mt-1 leading-relaxed text-muted">{theme.desc}</dd>
                  </div>
                ))}
              </dl>
            </aside>
          </div>
        </Container>
      </section>

      {/* Closing band */}
      <section className="bg-ink py-16 text-white md:py-20">
        <Container>
          <div className="grid gap-8 md:grid-cols-12 md:items-end">
            <div className="md:col-span-8">
              <h2 className="heading-display !text-white text-[2rem] md:text-[2.75rem]">{t('cta.heading')}</h2>
              <p className="mt-4 max-w-2xl text-lg leading-relaxed text-on-dark">{t('cta.subtitle')}</p>
            </div>
            <div className="flex md:col-span-4 md:justify-end">
              <Button to="/contact" variant="onDark">{t('cta.button')}</Button>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
};

export default BlueMentorship;
