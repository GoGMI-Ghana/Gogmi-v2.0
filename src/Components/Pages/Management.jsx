import React from 'react';
import { useTranslation } from 'react-i18next';
import { Container, TextLink } from '../ui/Editorial';

/*
  Management in the editorial style. There are no staff photos, so instead of
  rows of empty silhouette frames the team is a plain staff table: the
  Executive Director post (vacant) first, then the staff with their roles.
*/

const CORE = ['Rhodalyn Owusu', 'Enoch Dzane Nikoi', 'Caleb Acquah-Harrison', 'Ellise Grant Boamah'];
const EXTENDED = ['Jonas Aryeh', 'Juliet Afrah Obeng'];

const Management = () => {
  const { t } = useTranslation('management');
  const coreTitles = t('corporateAffairsTeam.titles', { returnObjects: true });
  const extendedTitles = t('extendedTeam.titles', { returnObjects: true });

  const staff = [
    ...CORE.map((name, i) => ({ name, role: coreTitles[i] })),
    ...EXTENDED.map((name, i) => ({ name, role: extendedTitles[i] })),
  ];

  const cell = 'border-b border-line py-4 align-top';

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
          <table className="mt-8 w-full max-w-4xl border-collapse text-left">
            <thead>
              <tr className="border-b-2 border-ink">
                <th scope="col" className="w-1/2 py-3 pr-6 text-sm font-semibold text-ink">{t('section.name')}</th>
                <th scope="col" className="py-3 text-sm font-semibold text-ink">{t('section.role')}</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className={`${cell} pr-6 text-muted`}>{t('executiveDirector.vacant')}</td>
                <th scope="row" className={`${cell} font-display font-bold text-ink`}>{t('executiveDirector.title')}</th>
              </tr>
              {staff.map((s) => (
                <tr key={s.name}>
                  <th scope="row" className={`${cell} pr-6 font-display text-[1.0625rem] font-bold text-ink`}>{s.name}</th>
                  <td className={`${cell} leading-relaxed`}>{s.role}</td>
                </tr>
              ))}
            </tbody>
          </table>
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
