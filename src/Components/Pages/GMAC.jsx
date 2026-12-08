import React from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { ArrowLeft } from 'lucide-react';
import { Container, Button } from '../ui/Editorial';

/*
  Green Maritime Africa Coalition (GMAC) in the editorial style. The old
  hero "photo" was the text-heavy meeting flyer under a navy overlay, so
  the page opens with a plain header and key facts, and the flyer is shown
  in full beside the overview. The focus areas sit on a navy band and the
  launch highlights are set beside the guest's quote.
*/

const GMAC = () => {
  const { t } = useTranslation('gmac');
  const h2 = 'heading-display text-[2rem] md:text-[2.5rem]';

  const facts = t('facts', { returnObjects: true });
  const highlights = t('highlights', { returnObjects: true });
  const focusAreas = t('focusAreas', { returnObjects: true });

  return (
    <div className="w-full bg-white font-body text-text">
      {/* Header */}
      <header className="bg-paper">
        <Container className="pb-12 pt-[120px] md:pb-16 md:pt-[150px]">
          <Link to="/secretariat" className="link-editorial focus-ring inline-flex items-center gap-2 text-sm">
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            {t('hero.backLink')}
          </Link>
          <p className="mt-8 text-sm font-semibold text-rust">{t('hero.badge')}</p>
          <h1 className="heading-display mt-3 max-w-4xl text-[2.5rem] md:text-[3.5rem]">{t('hero.title')}</h1>
          <p className="prose-lead mt-6 max-w-3xl">{t('hero.theme')}</p>
        </Container>
      </header>

      {/* Key facts */}
      <div className="border-b border-line">
        <Container>
          <dl className="grid sm:grid-cols-3">
            {facts.map((f) => (
              <div
                key={f.label}
                className="border-line py-5 max-sm:border-b max-sm:last:border-b-0 sm:border-l sm:px-6 sm:first:border-l-0 sm:first:pl-0"
              >
                <dt className="text-sm text-muted">{f.label}</dt>
                <dd className="mt-1 font-display font-bold text-ink">{f.value}</dd>
              </div>
            ))}
          </dl>
        </Container>
      </div>

      {/* Overview, with the meeting flyer */}
      <section aria-labelledby="gmac-overview" className="py-16 md:py-24">
        <Container>
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-7">
              <p className="text-sm font-semibold text-rust">{t('overview.eyebrow')}</p>
              <h2 id="gmac-overview" className={`${h2} mt-2`}>{t('overview.heading')}</h2>
              <div className="mt-6 space-y-5 text-lg leading-relaxed">
                <p className="prose-lead">{t('overview.para1')}</p>
                <p>{t('overview.para2')}</p>
                <p>{t('overview.para3')}</p>
              </div>
            </div>
            <figure className="lg:col-span-5">
              <img
                src="/gmacpic.jpg"
                alt={t('overview.imageAlt')}
                loading="lazy"
                className="w-full max-w-[440px] border border-line"
              />
              <figcaption className="mt-2 text-sm text-muted">{t('overview.imageCaption')}</figcaption>
            </figure>
          </div>
        </Container>
      </section>

      {/* Areas of strategic focus */}
      <section aria-labelledby="gmac-focus" className="bg-ink py-16 text-white md:py-24">
        <Container>
          <div className="max-w-3xl">
            <p className="text-sm font-semibold text-sand">{t('focusSection.eyebrow')}</p>
            <h2 id="gmac-focus" className={`${h2} mt-2 !text-white`}>{t('focusSection.heading')}</h2>
            <p className="mt-4 text-lg leading-relaxed text-on-dark">{t('focusSection.subtitle')}</p>
          </div>
          <div className="mt-12 grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {focusAreas.map((area) => (
              <div key={area.label} className="border-t-2 border-white/40 pt-5">
                <h3 className="font-display text-[1.25rem] font-bold text-white">{area.label}</h3>
                <p className="mt-3 leading-relaxed text-on-dark">{area.desc}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* The launch: highlights and a guest's words */}
      <section aria-labelledby="gmac-launch" className="py-16 md:py-24">
        <Container>
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <p className="text-sm font-semibold text-rust">{t('highlightsSection.eyebrow')}</p>
              <h2 id="gmac-launch" className={`${h2} mt-2`}>{t('highlightsSection.heading')}</h2>
              <ul className="mt-8 border-t-2 border-ink">
                {highlights.map((item) => (
                  <li key={item} className="flex gap-3 border-b border-line py-4 text-lg leading-relaxed">
                    <span className="mt-[0.7rem] h-2 w-2 flex-shrink-0 bg-rust" aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <figure className="lg:col-span-7">
              <blockquote className="border-l-4 border-rust pl-6">
                <p className="font-display text-[1.25rem] leading-relaxed text-ink md:text-[1.4375rem]">
                  “{t('testimonial.quote')}”
                </p>
              </blockquote>
              <figcaption className="mt-6 pl-7">
                <p className="font-semibold text-ink">{t('testimonial.name')}</p>
                <p className="mt-1 leading-relaxed text-muted">{t('testimonial.title')}</p>
              </figcaption>
            </figure>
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

export default GMAC;
