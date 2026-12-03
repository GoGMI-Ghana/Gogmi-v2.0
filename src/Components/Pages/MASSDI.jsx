import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { ArrowLeft } from 'lucide-react';
import { Container, Button } from '../ui/Editorial';

/*
  MaSSDI training course in the editorial style. The old hero photo was a
  flyer for a different course (the Maritime Governance Course) hidden
  under a navy overlay, so the page opens with a plain header and a row of
  key facts. The curriculum is a ruled list of modules and the people are
  shown with their portraits and full biographies (long ones collapse).
*/

// Portraits, in the order of participantsSection.items
const PEOPLE = [
  { name: 'Lt Cdr Emilio Okyere-Dadzie', image: '/emilio.jpg' },
  { name: 'Lt Cdr Kwame Yelbuor', image: '/yelbour.jpg' },
  { name: 'Maximus Ashitey', image: '/maximus.jpg' },
  { name: 'Lt Cdr Edem Komla Akati', image: '/Akati-800.jpg' },
];

const Person = ({ person, t }) => {
  const [open, setOpen] = useState(false);
  const bioId = `massdi-bio-${person.name.replace(/\W+/g, '-').toLowerCase()}`;

  return (
    <li className="border-t-2 border-ink pt-6">
      <div className="flex items-start gap-5">
        <img
          src={person.image}
          alt=""
          loading="lazy"
          className="aspect-[4/5] w-24 flex-shrink-0 object-cover object-top sm:w-28"
        />
        <div>
          <h3 className="font-display text-[1.1875rem] font-bold leading-snug text-ink">{person.name}</h3>
          <p className="mt-2 leading-snug text-muted">{person.title}</p>
        </div>
      </div>
      <p id={bioId} className={`mt-5 leading-relaxed ${open ? '' : 'line-clamp-4'}`}>{person.bio}</p>
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-controls={bioId}
        className="link-editorial focus-ring mt-3 text-sm"
      >
        {open ? t('participantsSection.showLess') : t('participantsSection.readMore')}
        <span className="sr-only"> – {person.name}</span>
      </button>
    </li>
  );
};

const MASSDI = () => {
  const { t } = useTranslation('massdi');
  const h2 = 'heading-display text-[2rem] md:text-[2.5rem]';

  const facts = t('quickFacts', { returnObjects: true });
  const learnItems = t('about.learnItems', { returnObjects: true });
  const attendItems = t('about.attendItems', { returnObjects: true });
  const modules = t('modulesSection.items', { returnObjects: true });
  const people = t('participantsSection.items', { returnObjects: true }).map((p, i) => ({ ...p, ...PEOPLE[i] }));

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
          <p className="mt-3 font-display text-[1.25rem] font-semibold text-ink md:text-[1.5rem]">{t('hero.subtitle')}</p>
          <p className="prose-lead mt-6 max-w-3xl">{t('hero.description')}</p>
        </Container>
      </header>

      {/* Key facts */}
      <div className="border-b border-line">
        <Container>
          <dl className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6">
            {facts.map((f) => (
              <div
                key={f.label}
                className="border-b border-line py-5 pr-5 lg:border-b-0 lg:border-l lg:px-5 lg:first:border-l-0 lg:first:pl-0 max-lg:[&:nth-last-child(-n+2)]:border-b-0 md:max-lg:[&:nth-last-child(-n+3)]:border-b-0"
              >
                <dt className="text-sm text-muted">{f.label}</dt>
                <dd className="mt-1 font-display font-bold text-ink">{f.value}</dd>
              </div>
            ))}
          </dl>
        </Container>
      </div>

      {/* About */}
      <section aria-labelledby="massdi-about" className="py-16 md:py-24">
        <Container>
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-7">
              <p className="text-sm font-semibold text-rust">{t('about.eyebrow')}</p>
              <h2 id="massdi-about" className={`${h2} mt-2`}>{t('about.heading')}</h2>
              <div className="mt-6 space-y-5 text-lg leading-relaxed">
                <p className="prose-lead">{t('about.para1')}</p>
                <p>{t('about.para2')}</p>
                <p>{t('about.para3')}</p>
              </div>
            </div>
            <aside aria-labelledby="massdi-attend" className="lg:col-span-5">
              <h3 id="massdi-attend" className="border-b-2 border-ink pb-3 font-display text-[1.25rem] font-bold text-ink">
                {t('about.attendHeading')}
              </h3>
              <ul>
                {attendItems.map((item) => (
                  <li key={item} className="flex gap-3 border-b border-line py-3.5">
                    <span className="mt-[0.6rem] h-2 w-2 flex-shrink-0 bg-rust" aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
            </aside>
          </div>
        </Container>
      </section>

      {/* What you will learn */}
      <section aria-labelledby="massdi-learn" className="bg-ink py-16 text-white md:py-24">
        <Container>
          <h2 id="massdi-learn" className={`${h2} !text-white`}>{t('about.learnHeading')}</h2>
          <ul className="mt-10 grid gap-x-12 md:grid-cols-2">
            {learnItems.map((item) => (
              <li key={item} className="flex gap-3 border-t border-white/25 py-4 text-lg leading-relaxed text-on-dark">
                <span className="mt-[0.7rem] h-2 w-2 flex-shrink-0 bg-sand" aria-hidden="true" />
                {item}
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* Modules */}
      <section aria-labelledby="massdi-modules" className="py-16 md:py-24">
        <Container>
          <div className="max-w-3xl">
            <p className="text-sm font-semibold text-rust">{t('modulesSection.eyebrow')}</p>
            <h2 id="massdi-modules" className={`${h2} mt-2`}>{t('modulesSection.heading')}</h2>
            <p className="prose-lead mt-4">{t('modulesSection.subtitle')}</p>
          </div>
          <ul className="mt-12 border-t-2 border-ink">
            {modules.map((mod) => (
              <li key={mod.title} className="grid gap-2 border-b border-line py-6 md:grid-cols-12 md:gap-10">
                <h3 className="font-display text-[1.1875rem] font-bold leading-snug text-ink md:col-span-5">{mod.title}</h3>
                <p className="leading-relaxed text-text md:col-span-7">{mod.description}</p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* People */}
      <section aria-labelledby="massdi-people" className="border-t border-line bg-paper py-16 md:py-24">
        <Container>
          <div className="max-w-3xl">
            <p className="text-sm font-semibold text-rust">{t('participantsSection.eyebrow')}</p>
            <h2 id="massdi-people" className={`${h2} mt-2`}>{t('participantsSection.heading')}</h2>
            <p className="prose-lead mt-4">{t('participantsSection.subtitle')}</p>
          </div>
          <ul className="mt-12 grid gap-x-12 gap-y-14 md:grid-cols-2">
            {people.map((person) => (
              <Person key={person.name} person={person} t={t} />
            ))}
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
            <div className="flex flex-wrap gap-3 md:col-span-4 md:justify-end">
              <Button to="/contact" variant="onDark">{t('cta.button')}</Button>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
};

export default MASSDI;
