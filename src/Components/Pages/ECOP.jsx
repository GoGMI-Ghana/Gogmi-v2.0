import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { ArrowLeft, Play } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Container, Button } from '../ui/Editorial';

/*
  Early Career Ocean Professionals (ECOP) in the editorial style. The page's
  only photos were a 92 px logo and a 157 px thumbnail stretched to full width,
  so it opens with a plain header and lets the recorded session videos (with
  their YouTube thumbnails) and the Programme II flyer carry the imagery.
  Both programmes are shown in full rather than behind an accordion.
*/

// Non-translatable data: video ids and funders (organisation names kept as-is)
const PROGRAMMES = {
  II: { funders: ['UNESCO', 'Norad'], videoIds: ['jN0EXvXLAJU', 'lRS9p5dqhVk', 'rPpby0kToOs'], items: 'modules', flyer: '/ecop.png' },
  I: { funders: ['Norwegian Agency for Development Cooperation', 'IOC-UNESCO'], videoIds: ['6b6iSxtEG0A', 'Ad_gQXJeHfs', 'ngDvvWALkXI', '63EtiBewwMs'], items: 'sessions' },
};

const Video = ({ videoId, title, label, playLabel }) => {
  const [playing, setPlaying] = useState(false);

  return (
    <li>
      <div className="relative aspect-video bg-ink-deep">
        {playing ? (
          <iframe
            className="h-full w-full"
            src={`https://www.youtube.com/embed/${videoId}?autoplay=1`}
            title={title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        ) : (
          <button
            type="button"
            onClick={() => setPlaying(true)}
            aria-label={playLabel}
            className="focus-ring group absolute inset-0 block h-full w-full"
          >
            <img
              src={`https://img.youtube.com/vi/${videoId}/hqdefault.jpg`}
              alt=""
              loading="lazy"
              className="h-full w-full object-cover"
            />
            <span className="absolute bottom-0 left-0 flex h-12 w-12 items-center justify-center bg-rust transition-colors group-hover:bg-ink" aria-hidden="true">
              <Play className="ml-0.5 h-5 w-5 text-white" fill="white" />
            </span>
          </button>
        )}
      </div>
      <p className="mt-4 text-sm font-semibold text-rust">{label}</p>
      <h4 className="mt-1 font-display text-[1.125rem] font-bold leading-snug text-ink">{title}</h4>
    </li>
  );
};

const Programme = ({ id, t }) => {
  const data = PROGRAMMES[id];
  const items = t(`programmes.programme${id}.${data.items}`, { returnObjects: true });
  const itemLabel = data.items === 'modules' ? t('programmes.moduleLabel') : t('programmes.sessionLabel');
  const headingId = `ecop-programme-${id}`;

  return (
    <article aria-labelledby={headingId} className="border-t-2 border-ink pt-8">
      <div className="grid gap-10 lg:grid-cols-12">
        <div className={data.flyer ? 'lg:col-span-8' : 'lg:col-span-12'}>
          <p className="text-sm font-semibold text-rust">{t(`programmes.label${id}`)}</p>
          <h3 id={headingId} className="heading-display mt-2 max-w-3xl text-[1.75rem] md:text-[2rem]">
            {t(`programmes.programme${id}.theme`)}
          </h3>
          <dl className="mt-6 grid gap-x-10 gap-y-3 sm:grid-cols-[auto_1fr]">
            <dt className="text-sm text-muted">{t('programmes.datesLabel')}</dt>
            <dd className="font-semibold text-ink">{t(`programmes.programme${id}.dates`)}</dd>
            <dt className="text-sm text-muted">{t('programmes.fundedBy')}</dt>
            <dd className="font-semibold text-ink">{data.funders.join(' & ')}</dd>
          </dl>
        </div>
        {data.flyer && (
          <figure className="lg:col-span-4">
            <img src={data.flyer} alt={t('programmes.flyerAlt')} loading="lazy" className="w-full max-w-[380px] border border-line" />
            <figcaption className="mt-2 text-sm text-muted">{t('programmes.flyerCaption')}</figcaption>
          </figure>
        )}
      </div>

      <h4 className="sr-only">{t('programmes.videosHeading')}</h4>
      <ul className="mt-10 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item, i) => (
          <Video
            key={data.videoIds[i]}
            videoId={data.videoIds[i]}
            title={item.title}
            label={itemLabel}
            playLabel={t('programmes.playLabel', { title: item.title })}
          />
        ))}
      </ul>
    </article>
  );
};

const ECOP = () => {
  const { t } = useTranslation('ecop');
  const sdgItems = t('sdg.items', { returnObjects: true });
  const h2 = 'heading-display text-[2rem] md:text-[2.5rem]';

  return (
    <div className="w-full bg-white font-body text-text">
      {/* Header */}
      <header className="bg-paper">
        <Container className="pb-12 pt-[120px] md:pb-16 md:pt-[150px]">
          <Link to="/services/capacitybuilding" className="link-editorial focus-ring inline-flex items-center gap-2 text-sm">
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            {t('hero.backLink')}
          </Link>
          <p className="mt-8 text-sm font-semibold text-rust">{t('hero.eyebrow')}</p>
          <h1 className="heading-display mt-3 max-w-4xl text-[2.5rem] md:text-[3.5rem]">{t('hero.title')}</h1>
          <p className="prose-lead mt-6 max-w-3xl">{t('hero.subtitle')}</p>
        </Container>
      </header>

      {/* About */}
      <section aria-labelledby="ecop-about" className="py-16 md:py-24">
        <Container>
          <div className="max-w-3xl">
            <p className="text-sm font-semibold text-rust">{t('about.eyebrow')}</p>
            <h2 id="ecop-about" className={`${h2} mt-2`}>{t('about.heading')}</h2>
            <div className="mt-6 space-y-5 text-lg leading-relaxed">
              <p className="prose-lead">{t('about.para1')}</p>
              <p>{t('about.para2')}</p>
              <p>{t('about.para3')}</p>
            </div>
          </div>
        </Container>
      </section>

      {/* Frameworks */}
      <section aria-labelledby="ecop-frameworks" className="bg-ink py-16 text-white md:py-24">
        <Container>
          <div className="max-w-3xl">
            <h2 id="ecop-frameworks" className={`${h2} !text-white`}>{t('sdg.heading')}</h2>
            <p className="mt-4 text-lg leading-relaxed text-on-dark">{t('sdg.subtitle')}</p>
          </div>
          <div className="mt-12 grid gap-10 md:grid-cols-3">
            {sdgItems.map((item) => (
              <div key={item.label} className="border-t-2 border-white/40 pt-5">
                <h3 className="font-display text-[1.25rem] font-bold leading-snug text-white">{item.label}</h3>
                <p className="mt-3 leading-relaxed text-on-dark">{item.desc}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Programmes */}
      <section aria-labelledby="ecop-programmes" className="py-16 md:py-24">
        <Container>
          <div className="max-w-3xl">
            <p className="text-sm font-semibold text-rust">{t('programmes.eyebrow')}</p>
            <h2 id="ecop-programmes" className={`${h2} mt-2`}>{t('programmes.heading')}</h2>
            <p className="prose-lead mt-4">{t('programmes.subtitle')}</p>
          </div>
          <div className="mt-14 space-y-20">
            <Programme id="II" t={t} />
            <Programme id="I" t={t} />
          </div>
        </Container>
      </section>

      {/* Funders */}
      <section aria-labelledby="ecop-funders" className="border-t border-line bg-paper py-14 md:py-16">
        <Container>
          <p className="text-sm font-semibold text-rust">{t('funders.eyebrow')}</p>
          <h2 id="ecop-funders" className="mt-2 font-display text-[1.5rem] font-bold text-ink">{t('funders.heading')}</h2>
          <ul className="mt-8 flex flex-wrap items-center gap-x-14 gap-y-8">
            <li><img src="/GoGMI_PNG.png" alt={t('funders.logoAlts.gogmi')} loading="lazy" className="h-16 w-auto object-contain" /></li>
            <li><img src="/norad.jpg" alt={t('funders.logoAlts.norad')} loading="lazy" className="h-16 w-auto object-contain" /></li>
            <li><img src="/unlogo.jpg" alt={t('funders.logoAlts.un')} loading="lazy" className="h-16 w-auto object-contain" /></li>
          </ul>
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

export default ECOP;
