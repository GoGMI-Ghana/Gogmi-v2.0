import React from 'react';
import { useTranslation } from 'react-i18next';
import { Container, TextLink } from '../ui/Editorial';

/*
  Board of Directors in the editorial style: a plain header, the Executive
  Chairman as a full profile (portrait, role, credentials, quote, biography,
  links), the other directors as portraits with names, and links to the rest
  of the team.
*/

const CHAIRMAN = 'Vice Admiral Issah Adam Yakubu (Rtd.)';
const LINKEDIN_URL = 'https://www.linkedin.com/in/issahyakubu';
const BLOG_URL = 'https://www.gogmiconsult.com/';

const DIRECTORS = [
  { name: 'Commander Kofi Amponsah Duodu', image: '/lt.amponsah.jpg', position: '50% 20%' },
  { name: 'Dr. Alberta Ama Sagoe', image: '/Alberta.jpg', position: '50% 15%' },
];

const ExecutiveChairman = () => {
  const { t } = useTranslation('executiveChairman');

  return (
    <div className="w-full bg-white font-body text-text">
      {/* Header */}
      <header className="bg-paper">
        <Container className="pb-12 pt-[120px] md:pb-16 md:pt-[150px]">
          <p className="text-sm font-semibold text-rust">{t('hero.title')}</p>
          <h1 className="heading-display mt-3 text-[2.5rem] md:text-[3.5rem]">{t('section.heading')}</h1>
          <p className="prose-lead mt-6 max-w-3xl">{t('section.intro')}</p>
        </Container>
      </header>

      {/* Executive Chairman */}
      <section aria-labelledby="chairman-name" className="py-16 md:py-24">
        <Container>
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-5">
              <img
                src="/admiral.profille.jpg"
                alt={t('chairman.imageAlt')}
                className="aspect-[4/5] w-full object-cover"
                style={{ objectPosition: '54% 50%' }}
              />
              <ul className="mt-6 space-y-3">
                <li><TextLink to={LINKEDIN_URL}>{t('chairman.linkedin')}</TextLink></li>
                <li><TextLink to={BLOG_URL}>{t('chairman.blog')}</TextLink></li>
              </ul>
            </div>

            <div className="lg:col-span-7">
              <p className="text-sm font-semibold text-rust">{t('chairman.role')}</p>
              <div className="mt-2 flex items-start gap-4">
                <h2 id="chairman-name" className="heading-display flex-1 text-[2rem] md:text-[2.5rem]">{CHAIRMAN}</h2>
                <img src="/Flag.png" alt={t('chairman.flagAlt')} className="mt-1 h-14 w-auto flex-shrink-0 object-contain" />
              </div>
              <p className="mt-3 text-sm leading-relaxed text-muted">{t('chairman.credentials')}</p>

              <blockquote className="mt-10 border-l-4 border-rust pl-6">
                <p className="text-xl leading-relaxed text-ink md:text-[1.375rem]">{t('chairman.quote')}</p>
              </blockquote>

              <h3 className="mt-12 font-display text-[1.25rem] font-bold text-ink">{t('chairman.aboutHeading')}</h3>
              <div className="mt-4 space-y-5 text-lg leading-relaxed">
                {t('chairman.bio', { returnObjects: true }).map((paragraph) => (
                  <p key={paragraph.slice(0, 40)}>{paragraph}</p>
                ))}
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Other directors */}
      <section aria-labelledby="directors" className="border-t border-line bg-paper py-16 md:py-24">
        <Container>
          <h2 id="directors" className="heading-display text-[2rem] md:text-[2.5rem]">{t('members.heading')}</h2>
          <ul className="mt-10 grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
            {DIRECTORS.map((d) => (
              <li key={d.name}>
                <img
                  src={d.image}
                  alt={d.name}
                  loading="lazy"
                  className="aspect-[4/5] w-full object-cover"
                  style={{ objectPosition: d.position }}
                />
                <h3 className="mt-4 font-display text-[1.25rem] font-bold leading-snug text-ink">{d.name}</h3>
                <p className="mt-1 text-muted">{t('members.boardDirector')}</p>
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
            <li className="border-b border-line py-4"><TextLink to="/AdvisoryBoard">{t('team.advisory')}</TextLink></li>
            <li className="border-b border-line py-4"><TextLink to="/Management">{t('team.management')}</TextLink></li>
          </ul>
        </Container>
      </section>
    </div>
  );
};

export default ExecutiveChairman;
