import React from 'react';
import { useTranslation } from 'react-i18next';
import { Container, Button } from '../ui/Editorial';

/*
  WYTEC Blue (Women & Youth Technical Capacity for the Blue Economy) in the
  editorial style. The only large artwork is the text-heavy flyer, so the page
  opens with a plain header and the flyer sits below the key facts. The three
  photos were taken at the AAORIA Forum in Ottawa, so they illustrate that
  section rather than a generic gallery.
*/

const EMAIL = 'info@gogmi.org.gh';

const partnerMeta = [
  { id: 1, name: 'DOTCAN Institute', logo: '/DOTCANLOGO.png' },
  { id: 2, name: 'Gulf of Guinea Maritime Institute (GoGMI)', logo: '/GoGMI_PNG.png' },
  { id: 3, name: 'Biosfera 1', logo: '/biosfera.jpg' },
  { id: 4, name: 'Sustainable Ocean Applied Research (SOAR)', logo: '/soar.jpg' },
  { id: 5, name: 'Initiative For Africa (IFA)', logo: '/ifa.jpg' },
  { id: 6, name: "Canada's Ocean Supercluster", logo: '/osp.jpg' },
];

const PHOTOS = [
  { src: '/wytec2.jpg', position: '50% 50%' },
  { src: '/wytec1.jpg', position: '50% 30%' },
  { src: '/wytec3.jpg', position: '50% 40%' },
];

const Marker = ({ tone = 'bg-rust' }) => <span className={`mt-[0.6rem] h-2 w-2 flex-shrink-0 ${tone}`} aria-hidden="true"></span>;

const WYTEC = () => {
  const { t } = useTranslation('wytec');

  const facts = ['duration', 'locations', 'format', 'delivery'].map((key) => ({
    key,
    label: t(`quickFacts.${key}.label`),
    value: t(`quickFacts.${key}.value`),
  }));

  const streams = [1, 2, 3].map((i) => ({
    title: t(`curriculum.streams.${i}.title`),
    highlights: t(`curriculum.streams.${i}.highlights`, { returnObjects: true }),
  }));

  const photoCaptions = t('sustainability.photos', { returnObjects: true });
  // Photo order on the page: the dialogue (wytec2) first, as the lead image.
  const captionFor = [1, 0, 2];

  const h2 = 'heading-display text-[2rem] md:text-[2.5rem]';
  const eyebrow = 'text-sm font-semibold text-rust';

  return (
    <div className="w-full bg-white font-body text-text">
      {/* Header */}
      <header className="bg-paper">
        <Container className="pb-12 pt-[120px] md:pb-16 md:pt-[150px]">
          <p className={eyebrow}>{t('hero.badgeLabel')}</p>
          <h1 className="heading-display mt-3 max-w-4xl text-[2.5rem] md:text-[3.5rem]">{t('hero.title')}</h1>
          <p className="prose-lead mt-6 max-w-3xl">{t('hero.description')}</p>
          <p className="mt-6 font-semibold text-ink">{t('hero.edition')}</p>
        </Container>
      </header>

      {/* Key facts */}
      <div className="border-y border-line">
        <Container>
          <dl className="grid grid-cols-2 md:grid-cols-4">
            {facts.map((f) => (
              <div
                key={f.key}
                className="border-line px-5 py-5 max-md:odd:pl-0 max-md:even:border-l max-md:[&:nth-child(n+3)]:border-t md:border-l md:px-6 md:first:border-l-0 md:first:pl-0"
              >
                <dt className="text-sm text-muted">{f.label}</dt>
                <dd className="mt-1 font-display font-bold text-ink">{f.value}</dd>
              </div>
            ))}
          </dl>
        </Container>
      </div>

      {/* About, with the flyer */}
      <section aria-labelledby="wytec-about" className="py-16 md:py-24">
        <Container>
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className={eyebrow}>{t('about.eyebrow')}</p>
              <h2 id="wytec-about" className={`${h2} mt-2`}>{t('about.heading')}</h2>
              <div className="mt-6 space-y-5 text-lg leading-relaxed">
                <p>{t('about.para1')}</p>
                <p>{t('about.para2')}</p>
                <p>{t('about.para3')}</p>
                <p className="text-muted">{t('about.para4')}</p>
              </div>
            </div>
            <figure className="lg:col-span-5 lg:pt-12">
              <img
                src="/Background.jpg"
                alt={t('flyer.imageAlt')}
                loading="lazy"
                className="w-full border border-line"
              />
              <figcaption className="mt-3 text-sm text-muted">{t('flyer.caption')}</figcaption>
            </figure>
          </div>
        </Container>
      </section>

      {/* Significance and funding */}
      <section aria-labelledby="wytec-significance" className="bg-ink py-16 text-white md:py-24">
        <Container>
          <p className="text-sm font-semibold text-sand">{t('significance.eyebrow')}</p>
          <h2 id="wytec-significance" className={`${h2} mt-2 !text-white`}>{t('significance.heading')}</h2>
          <div className="mt-10 grid gap-10 md:grid-cols-2">
            <div className="border-t-2 border-white/40 pt-5">
              <h3 className="font-display text-[1.25rem] font-bold text-white">{t('significance.unDecade.heading')}</h3>
              <p className="mt-3 text-lg leading-relaxed text-on-dark">{t('significance.unDecade.body')}</p>
            </div>
            <div className="border-t-2 border-white/40 pt-5">
              <h3 className="font-display text-[1.25rem] font-bold text-white">{t('significance.dfo.heading')}</h3>
              <p className="mt-3 text-lg leading-relaxed text-on-dark">{t('significance.dfo.body')}</p>
              <div className="mt-6 inline-block bg-white px-4 py-3">
                <img src="/canadalogo.jpg" alt={t('significance.canadaLogoAlt')} loading="lazy" className="h-10 w-auto object-contain" />
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Curriculum */}
      <section aria-labelledby="wytec-curriculum" className="py-16 md:py-24">
        <Container>
          <div className="max-w-3xl">
            <p className={eyebrow}>{t('curriculum.eyebrow')}</p>
            <h2 id="wytec-curriculum" className={`${h2} mt-2`}>{t('curriculum.heading')}</h2>
            <p className="prose-lead mt-4">{t('curriculum.subtitle')}</p>
          </div>
          <div className="mt-12 grid gap-10 md:grid-cols-3">
            {streams.map((stream) => (
              <div key={stream.title} className="border-t-2 border-ink pt-5">
                <h3 className="font-display text-[1.25rem] font-bold leading-snug text-ink">{stream.title}</h3>
                <ul className="mt-4 space-y-3">
                  {stream.highlights.map((item) => (
                    <li key={item} className="flex gap-3 leading-relaxed"><Marker />{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Partners */}
      <section aria-labelledby="wytec-partners" className="bg-paper py-16 md:py-24">
        <Container>
          <div className="max-w-3xl">
            <p className={eyebrow}>{t('partnersSection.eyebrow')}</p>
            <h2 id="wytec-partners" className={`${h2} mt-2`}>{t('partnersSection.heading')}</h2>
            <p className="prose-lead mt-4">{t('partnersSection.subtitle')}</p>
          </div>
          <ul className="mt-12 border-t border-line">
            {partnerMeta.map((p) => (
              <li key={p.id} className="grid gap-5 border-b border-line py-8 md:grid-cols-12 md:gap-8">
                <div className="flex items-start gap-5 md:col-span-4">
                  <div className="flex h-16 w-24 flex-shrink-0 items-center justify-center border border-line bg-white p-2">
                    <img src={p.logo} alt="" loading="lazy" className="max-h-full max-w-full object-contain" />
                  </div>
                  <div>
                    <h3 className="font-display text-[1.125rem] font-bold leading-snug text-ink">{p.name}</h3>
                    <p className="mt-1 text-sm text-muted">{t(`partnersSection.items.${p.id}.country`)}</p>
                  </div>
                </div>
                <p className="leading-relaxed md:col-span-8">{t(`partnersSection.items.${p.id}.description`)}</p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* AAORIA Forum and what came after */}
      <section aria-labelledby="wytec-sustainability" className="py-16 md:py-24">
        <Container>
          <div className="max-w-3xl">
            <p className={eyebrow}>{t('sustainability.eyebrow')}</p>
            <h2 id="wytec-sustainability" className={`${h2} mt-2`}>{t('sustainability.heading')}</h2>
            <h3 className="mt-8 font-display text-[1.25rem] font-bold leading-snug text-ink">{t('sustainability.forumHeading')}</h3>
            <p className="mt-3 text-lg leading-relaxed">{t('sustainability.forumBody')}</p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-12">
            {PHOTOS.map((photo, i) => {
              const caption = Array.isArray(photoCaptions) ? photoCaptions[captionFor[i]] : '';
              return (
                <figure key={photo.src} className={i === 0 ? 'flex flex-col md:col-span-12 lg:col-span-6 lg:row-span-2' : 'md:col-span-6 lg:col-span-6'}>
                  <img
                    src={photo.src}
                    alt={caption}
                    loading="lazy"
                    className={`w-full object-cover ${i === 0 ? 'aspect-[4/3] lg:aspect-auto lg:min-h-0 lg:flex-1' : 'aspect-[16/9]'}`}
                    style={{ objectPosition: photo.position }}
                  />
                  <figcaption className="mt-2 text-sm text-muted">{caption}</figcaption>
                </figure>
              );
            })}
          </div>

          <div className="mt-14 grid gap-10 md:grid-cols-2">
            <div className="border-t-2 border-ink pt-5">
              <h3 className="font-display text-[1.25rem] font-bold text-ink">{t('sustainability.ecopHeading')}</h3>
              <p className="mt-3 text-lg leading-relaxed">{t('sustainability.ecopBody')}</p>
            </div>
            <div className="border-t-2 border-ink pt-5">
              <h3 className="font-display text-[1.25rem] font-bold text-ink">{t('sustainability.impactHeading')}</h3>
              <p className="mt-3 text-lg leading-relaxed">{t('sustainability.impactBody')}</p>
            </div>
          </div>

          <p className="mt-12 max-w-3xl border-l-4 border-rust pl-6 text-xl leading-relaxed text-ink">
            {t('sustainability.quote')}
          </p>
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
              <Button to="/services/capacitybuilding" variant="onDark">{t('cta.viewAll')}</Button>
              <Button to={`mailto:${EMAIL}`} variant="outlineOnDark">{t('cta.contact')}</Button>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
};

export default WYTEC;
