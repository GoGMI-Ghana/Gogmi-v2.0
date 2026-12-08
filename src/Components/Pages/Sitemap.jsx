import React from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { ArrowLeft } from 'lucide-react';
import { Container } from '../ui/Editorial';

/*
  Sitemap in the editorial style: an index of every public page, one row
  per section with the section name on the left and its pages in columns
  on the right. The old version used rounded white cards with grey dots
  and inline hover handlers, and left out several pages added since
  (MaSSDI, Blue Mentorship, GMAC, Our Members, Our Brand, Donate).
*/

const GROUPS = [
  {
    id: 'main',
    links: [
      { key: 'home', to: '/' },
      { key: 'about', to: '/about' },
      { key: 'services', to: '/services' },
      { key: 'blog', to: '/blog' },
      { key: 'resources', to: '/resources' },
      { key: 'mediaGallery', to: '/mediagallery' },
      { key: 'testimonials', to: '/testimonials' },
      { key: 'careers', to: '/CareersOpportunities' },
      { key: 'donate', to: '/donate' },
      { key: 'contact', to: '/contact' },
    ],
  },
  {
    id: 'services',
    links: [
      { key: 'advocacy', to: '/services/advocacy' },
      { key: 'research', to: '/services/research' },
      { key: 'capacityBuilding', to: '/services/capacitybuilding' },
    ],
  },
  {
    id: 'research',
    links: [{ key: 'securityAudit', to: '/research/maritime-security-audit' }],
  },
  {
    id: 'training',
    links: [
      { key: 'governanceCourse', to: '/maritime-governance-course' },
      { key: 'casualtyCourse', to: '/marine-casualty-course' },
      { key: 'massdi', to: '/massdi' },
      { key: 'ecop', to: '/ecop' },
      { key: 'wytec', to: '/wytec' },
      { key: 'journalistTraining', to: '/journalist-training' },
    ],
  },
  {
    id: 'programmes',
    links: [
      { key: 'imswg', to: '/imswg' },
      { key: 'imswgForum', to: '/imswg-forum' },
      { key: 'imswgEvents', to: '/imswg-events' },
      { key: 'imswgSignup', to: '/imswg-signup' },
      { key: 'gmac', to: '/gmac' },
      { key: 'shade', to: '/shade' },
      { key: 'blueMentorship', to: '/blue-mentorship' },
      { key: 'blueCareerExpo', to: '/bluecareerexpo' },
      { key: 'blueWorld', to: '/blue-world-initiative' },
      { key: 'blueBusiness', to: '/blue-business-directory' },
      { key: 'podcast', to: '/gulf-spectrum-podcast' },
    ],
  },
  {
    id: 'organisation',
    links: [
      { key: 'executiveChairman', to: '/ExecutiveChairman' },
      { key: 'management', to: '/management' },
      { key: 'advisoryBoard', to: '/advisoryboard' },
      { key: 'secretariat', to: '/secretariat' },
      { key: 'partners', to: '/Partners' },
      { key: 'membership', to: '/membership' },
      { key: 'ourMembers', to: '/our-members' },
      { key: 'ourBrand', to: '/our-brand' },
    ],
  },
  {
    id: 'legal',
    links: [
      { key: 'privacy', to: '/privacy' },
      { key: 'terms', to: '/terms' },
    ],
  },
];

const Sitemap = () => {
  const { t } = useTranslation('sitemap');

  return (
    <div className="w-full bg-white font-body text-text">
      {/* Header */}
      <header className="bg-paper">
        <Container className="pb-12 pt-[120px] md:pb-16 md:pt-[150px]">
          <Link to="/" className="link-editorial focus-ring inline-flex items-center gap-2 text-sm">
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            {t('hero.backToHome')}
          </Link>
          <p className="mt-8 text-sm font-semibold text-rust">{t('hero.eyebrow')}</p>
          <h1 className="heading-display mt-3 text-[2.5rem] md:text-[3.5rem]">{t('hero.title')}</h1>
          <p className="prose-lead mt-6 max-w-3xl">{t('hero.subtitle')}</p>
        </Container>
      </header>

      {/* Index */}
      <section className="py-14 md:py-20">
        <Container>
          <div className="border-t-2 border-ink">
            {GROUPS.map((group) => (
              <section
                key={group.id}
                aria-labelledby={`sitemap-${group.id}`}
                className="grid gap-4 border-b border-line py-8 md:grid-cols-12 md:gap-10"
              >
                <h2 id={`sitemap-${group.id}`} className="font-display text-[1.25rem] font-bold leading-snug text-ink md:col-span-4">
                  {t(`groups.${group.id}`)}
                </h2>
                <ul className="grid gap-x-10 gap-y-3 sm:grid-cols-2 md:col-span-8">
                  {group.links.map((link) => (
                    <li key={link.key}>
                      <Link to={link.to} className="link-editorial focus-ring">
                        {t(`links.${link.key}`)}
                      </Link>
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </div>
        </Container>
      </section>
    </div>
  );
};

export default Sitemap;
