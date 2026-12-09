import React from 'react';
import { useTranslation } from 'react-i18next';
import { UserRound } from 'lucide-react';
import { Container, TextLink } from '../ui/Editorial';

/*
  Management in the editorial style: a portrait grid with the Executive
  Director post (vacant) first, then the staff. Each person has an image
  field; until a photo is added the frame shows a quiet placeholder.

  To add a photo, put a portrait (3:4, about 600 x 800 px) in /public and
  set `image` below, e.g. image: '/staff-rhodalyn-owusu.jpg'.
*/

const CORE = [
  { name: 'Rhodalyn Owusu', image: null },
  { name: 'Enoch Dzane Nikoi', image: '/enoch-profile.jpg' },
  { name: 'Caleb Acquah-Harrison', image: '/caleb-profile.jpeg' },
  { name: 'Ellise Grant Boamah', image: null },
  { name: 'Fati Mohammed Yakubu', image: null },
];
const EXTENDED = [
  { name: 'Jonas Aryeh', image: null },
  { name: 'Juliet Afrah Obeng', image: null },
];

const Portrait = ({ image, name, vacant }) => (
  <div
    className={`relative aspect-[3/4] overflow-hidden bg-paper ${
      vacant ? 'border-2 border-dashed border-line' : 'border border-line'
    }`}
  >
    {image ? (
      <img src={image} alt={name} loading="lazy" className="h-full w-full object-cover object-top" />
    ) : (
      <div className="flex h-full w-full items-center justify-center" aria-hidden="true">
        <UserRound className="h-16 w-16 text-line" strokeWidth={1.25} />
      </div>
    )}
  </div>
);

const Management = () => {
  const { t } = useTranslation('management');
  const coreTitles = t('corporateAffairsTeam.titles', { returnObjects: true });
  const extendedTitles = t('extendedTeam.titles', { returnObjects: true });

  const staff = [
    ...CORE.map((p, i) => ({ ...p, role: coreTitles[i] })),
    ...EXTENDED.map((p, i) => ({ ...p, role: extendedTitles[i] })),
  ];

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

      {/* Staff */}
      <section aria-labelledby="staff" className="py-16 md:py-24">
        <Container>
          <h2 id="staff" className="heading-display text-[2rem] md:text-[2.5rem]">{t('section.heading')}</h2>
          <ul className="mt-10 grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-3 lg:grid-cols-4 lg:gap-x-8">
            <li>
              <Portrait vacant />
              <p className="mt-4 font-display text-[1.0625rem] font-bold text-ink">{t('executiveDirector.title')}</p>
              <p className="mt-1 text-sm leading-relaxed text-muted">{t('executiveDirector.vacant')}</p>
            </li>
            {staff.map((s) => (
              <li key={s.name}>
                <Portrait image={s.image} name={s.name} />
                <p className="mt-4 font-display text-[1.0625rem] font-bold text-ink">{s.name}</p>
                <p className="mt-1 text-sm leading-relaxed text-muted">{s.role}</p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* Rest of the team */}
      <section aria-labelledby="team-links" className="border-t border-line bg-paper py-16 md:py-20">
        <Container>
          <h2 id="team-links" className="font-display text-[1.5rem] font-bold text-ink">{t('team.heading')}</h2>
          <ul className="mt-6 grid border-t border-line sm:grid-cols-2 sm:gap-x-10">
            <li className="border-b border-line py-4"><TextLink to="/ExecutiveChairman">{t('team.board')}</TextLink></li>
            <li className="border-b border-line py-4"><TextLink to="/AdvisoryBoard">{t('team.advisory')}</TextLink></li>
          </ul>
        </Container>
      </section>
    </div>
  );
};

export default Management;
