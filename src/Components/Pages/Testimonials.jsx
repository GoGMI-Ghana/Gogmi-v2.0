import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { FileText, Play } from 'lucide-react';
import { Container, Button } from '../ui/Editorial';

/*
  Testimonials in the editorial style. There are three, all from partner
  organisations, so the old filter (two of whose four options were empty
  or near-empty) and the "Featured" badges on every card are gone. Each
  testimonial is a pull quote with its source beside it, and a link to the
  full signed letter or a video that plays in place.
*/

// Non-translatable data. Dates are ISO (YYYY-MM-DD, or YYYY-MM when only
// the month is known) and formatted in the reader's language.
const TESTIMONIALS = [
  {
    id: 1,
    name: 'Atlantic Centre',
    signatory: 'Rear Admiral Nuno de Noronha Bragança',
    date: '2026-04-21',
    logo: '/AtlanticCenter.webp',
    letter: { url: '/resources/pdfs/TestimonialAtlantic.pdf', size: '151 KB' },
  },
  {
    id: 2,
    name: 'EnMAR',
    signatory: 'Marie Gibrat',
    date: '2026-05-12',
    logo: '/Enmar.png',
    letter: { url: '/resources/pdfs/enmarletter.pdf', size: '704 KB' },
  },
  {
    id: 3,
    name: 'DOTCAN Institute',
    signatory: 'Dr. Douglas Wallace',
    date: '2026-04',
    logo: '/DOTCANLOGO.png',
    videoUrl: 'https://drive.google.com/file/d/1Uh_biTMvKIwyUyxhmMWz0tf7KDvsN_QJ/preview',
  },
];

const Testimonial = ({ item, t, lang }) => {
  const [playing, setPlaying] = useState(false);
  const headingId = `testimonial-${item.id}`;
  const videoId = `testimonial-video-${item.id}`;
  const monthOnly = item.date.length === 7;
  const date = new Date(monthOnly ? `${item.date}-01` : item.date).toLocaleDateString(lang, {
    ...(monthOnly ? {} : { day: 'numeric' }),
    month: 'long',
    year: 'numeric',
  });

  return (
    <article aria-labelledby={headingId} className="grid gap-8 border-t-2 border-ink pt-8 md:grid-cols-12 md:gap-10">
      {/* Source */}
      <div className="md:col-span-4">
        <img
          src={item.logo}
          alt=""
          loading="lazy"
          className="h-16 w-auto max-w-[200px] object-contain object-left"
        />
        <h2 id={headingId} className="mt-5 font-display text-[1.375rem] font-bold text-ink">{item.name}</h2>
        <p className="mt-3 font-semibold text-text">{item.signatory}</p>
        <p className="mt-1 leading-relaxed text-muted">{t(`items.${item.id}.role`)}</p>
        <p className="mt-3 text-sm text-muted">
          {t(`items.${item.id}.country`)}
          <span aria-hidden="true"> · </span>
          <time dateTime={item.date}>{date}</time>
        </p>
      </div>

      {/* Quote */}
      <div className="md:col-span-8">
        <blockquote className="border-l-4 border-rust pl-6">
          <p className="font-display text-[1.1875rem] leading-relaxed text-ink md:text-[1.3125rem]">
            “{t(`items.${item.id}.excerpt`)}”
          </p>
        </blockquote>

        <div className="mt-6 pl-7">
          {item.letter && (
            <a
              href={item.letter.url}
              target="_blank"
              rel="noopener noreferrer"
              className="link-editorial focus-ring inline-flex items-center gap-2"
            >
              <FileText className="h-4 w-4" aria-hidden="true" />
              {t('card.readLetter')}
              <span className="font-normal text-muted">({t('card.pdf', { size: item.letter.size })})</span>
              <span className="sr-only">{t('card.newTab')}</span>
            </a>
          )}

          {item.videoUrl && (
            <>
              <button
                type="button"
                onClick={() => setPlaying((p) => !p)}
                aria-expanded={playing}
                aria-controls={videoId}
                className="focus-ring inline-flex items-center gap-2 rounded-[2px] bg-ink px-5 py-2.5 text-[0.9375rem] font-semibold text-white transition-colors hover:bg-rust"
              >
                <Play className="h-4 w-4" fill="currentColor" aria-hidden="true" />
                {playing ? t('card.hideVideo') : t('card.watchVideo')}
              </button>
              <div id={videoId} hidden={!playing} className="mt-5">
                {playing && (
                  <div className="aspect-video bg-ink-deep">
                    <iframe
                      src={item.videoUrl}
                      title={t('card.videoTitle', { name: item.name })}
                      allow="autoplay; fullscreen"
                      allowFullScreen
                      className="h-full w-full border-0"
                    />
                  </div>
                )}
              </div>
            </>
          )}
        </div>
      </div>
    </article>
  );
};

const Testimonials = () => {
  const { t, i18n } = useTranslation('testimonials');
  const lang = i18n.language || 'en-GB';

  return (
    <div className="w-full bg-white font-body text-text">
      {/* Header */}
      <header className="bg-paper">
        <Container className="pb-12 pt-[120px] md:pb-16 md:pt-[150px]">
          <p className="text-sm font-semibold text-rust">{t('hero.eyebrow')}</p>
          <h1 className="heading-display mt-3 max-w-4xl text-[2.5rem] md:text-[3.5rem]">{t('hero.title')}</h1>
          <p className="prose-lead mt-6 max-w-3xl">{t('hero.subtitle')}</p>
        </Container>
      </header>

      {/* Testimonials */}
      <section aria-label={t('hero.title')} className="py-16 md:py-24">
        <Container>
          <div className="space-y-16 md:space-y-20">
            {TESTIMONIALS.map((item) => (
              <Testimonial key={item.id} item={item} t={t} lang={lang} />
            ))}
          </div>
        </Container>
      </section>

      {/* Closing band */}
      <section className="bg-ink py-16 text-white md:py-20">
        <Container>
          <div className="grid gap-8 md:grid-cols-12 md:items-end">
            <div className="md:col-span-8">
              <h2 className="heading-display !text-white text-[2rem] md:text-[2.75rem]">{t('cta.heading')}</h2>
              <p className="mt-4 max-w-2xl text-lg leading-relaxed text-on-dark">{t('cta.body')}</p>
            </div>
            <div className="flex md:col-span-4 md:justify-end">
              <Button to="mailto:info@gogmi.org.gh?subject=My%20GoGMI%20testimonial" variant="onDark">
                {t('cta.button')}
              </Button>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
};

export default Testimonials;
