import React from 'react';
import { useTranslation } from 'react-i18next';
import { Container, TextLink } from '../ui/Editorial';

/*
  Advisory Board in the editorial style, matching the Board of Directors
  page: a plain header, the Chair as a full profile, the members as
  portraits with name, role and country, and links to the rest of the team.
*/

const CHAIR = 'Air Vice Marshal Frank Hanson (Rtd.)';

const MEMBERS = [
  { name: 'Mrs. Kathleen Quartey Ayensu, ESQ', img: '/kathleen.jpg', flag: '/Ghana Flag.jpg', position: '50% 30%' },
  { name: 'Rear Admiral Solomon Agada (RTD)', img: '/solomon.jpg', flag: '/Nigeria flag.jpg', position: '50% 20%' },
  { name: 'Prof. Jeffrey Landsman', img: '/jeffrey.jpg', flag: '/usa flag.jpg', position: '50% 20%' },
  { name: 'Commodore James Osei Kontoh (RTD)', img: '/jamesO.jpg', flag: '/Ghana Flag.jpg', position: '50% 20%' },
];

const Flag = ({ src, alt }) => (
  <img src={src} alt={alt} loading="lazy" className="h-4 w-6 flex-shrink-0 border border-line object-cover" />
);

const AdvisoryBoard = () => {
  const { t } = useTranslation('advisoryBoard');
  const members = t('grid.members', { returnObjects: true }).map((item, i) => ({ ...item, ...MEMBERS[i] }));

  return (
    <div className="w-full bg-white font-body text-text">
      {/* Header */}
      <header className="bg-paper">
        <Container className="pb-12 pt-[120px] md:pb-16 md:pt-[150px]">
          <p className="text-sm font-semibold text-rust">{t('hero.badge')}</p>
          <h1 className="heading-display mt-3 text-[2.5rem] md:text-[3.5rem]">{t('hero.title')}</h1>
          <p className="prose-lead mt-6 max-w-3xl">{t('hero.subtitle')}</p>
        </Container>
      </header>

      {/* Chair */}
      <section aria-labelledby="chair-name" className="py-16 md:py-24">
        <Container>
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-4">
              {/* The source photo is small (254 px wide), so the portrait is capped to keep it sharp. */}
              <img
                src="/frank.jpg"
                alt={t('chair.imageAlt')}
                className="aspect-[4/5] w-full max-w-[300px] object-cover"
                style={{ objectPosition: '50% 20%' }}
              />
            </div>

            <div className="lg:col-span-8">
              <p className="text-sm font-semibold text-rust">{t('chair.badge')}</p>
              <h2 id="chair-name" className="heading-display mt-2 text-[2rem] md:text-[2.5rem]">{CHAIR}</h2>
              <p className="mt-3 flex items-center gap-3 text-lg text-muted">
                <Flag src="/Ghana Flag.jpg" alt={t('chair.flagAlt')} />
                {t('chair.role')}
              </p>

              <h3 className="mt-10 font-display text-[1.25rem] font-bold text-ink">{t('chair.aboutHeading')}</h3>
              <div className="mt-4 space-y-5 text-lg leading-relaxed">
                {t('chair.bio', { returnObjects: true }).map((paragraph) => (
                  <p key={paragraph.slice(0, 40)}>{paragraph}</p>
                ))}
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Members */}
      <section aria-labelledby="members" className="border-t border-line bg-paper py-16 md:py-24">
        <Container>
          <h2 id="members" className="heading-display text-[2rem] md:text-[2.5rem]">{t('section.heading')}</h2>
          <p className="mt-3 text-lg text-muted">{t('grid.memberBadge')}</p>
          <ul className="mt-10 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
            {members.map((m) => (
              <li key={m.name}>
                <img
                  src={m.img}
                  alt={m.name}
                  loading="lazy"
                  className="aspect-[4/5] w-full object-cover"
                  style={{ objectPosition: m.position }}
                />
                <h3 className="mt-4 font-display text-[1.125rem] font-bold leading-snug text-ink">{m.name}</h3>
                <p className="mt-2 flex items-start gap-3 leading-relaxed text-muted">
                  <span className="mt-1.5 flex-shrink-0"><Flag src={m.flag} alt={m.flagAlt} /></span>
                  <span>{m.role}</span>
                </p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* Rest of the team */}
      <section aria-labelledby="team-links" className="py-16 md:py-20">
        <Container>
          <h2 id="team-links" className="font-display text-[1.5rem] font-bold text-ink">{t('team.heading')}</h2>
          <ul className="mt-6 grid border-t border-line sm:grid-cols-2 sm:gap-x-10">
            <li className="border-b border-line py-4"><TextLink to="/ExecutiveChairman">{t('team.board')}</TextLink></li>
            <li className="border-b border-line py-4"><TextLink to="/Management">{t('team.management')}</TextLink></li>
          </ul>
        </Container>
      </section>
    </div>
  );
};

export default AdvisoryBoard;
