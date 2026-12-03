import React, { useState } from 'react';
import { ExternalLink } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Container, Button } from '../ui/Editorial';

/*
  Partners and sponsors in the editorial style: a plain header, the
  introduction, then two ruled directories (partners, sponsors) instead of a
  category filter. Each row shows the logo, name, project and years, with the
  description collapsed to a few lines behind a Read more toggle.
*/

const PARTNERS = [
  {
    id: 1,
    name: 'NIMASA',
    logo: '/nimasa.jpg',
    category: 'Partnership',
    project: 'GOG-MCF/SHADE',
    description: 'GOG-MCF/SHADE (Gulf of Guinea Maritime Collaboration Forum and Shared Awareness and De-confliction) is a collaborative platform launched in July 2021. Co-chaired by Nigeria and the Inter-Regional Coordination Centre (ICC) Yaoundé, it unites regional navies, international governments, and shipping industries to combat piracy and armed robbery at sea.',
    since: '2021',
    website: 'https://nimasa.gov.ng/',
  },
  {
    id: 2,
    name: 'The Heyl Group',
    logo: null,
    category: 'Partnership',
    project: 'Air Maritime Working Group',
    description: 'The Gulf of Guinea Regional Integrated Air Strategy provides a regional framework for developing and integrating airpower capabilities across West and Central Africa to strengthen collective security. It outlines a shared vision, strategic objectives, and guiding principles for enhancing intelligence, surveillance, rapid response, humanitarian assistance, and maritime security through coordinated air operations among member states.',
    since: '2023',
    website: '',
  },
  {
    id: 3,
    name: 'Atlantic Centre',
    logo: '/AtlanticCenter.webp',
    category: 'Partnership',
    project: 'Research Initiatives',
    description: "The Gulf of Guinea Maritime Institute (GoGMI) collaborates with the Atlantic Centre on research initiatives that advance maritime security, defence cooperation, and governance across the Atlantic basin. This partnership brings together military and civilian expertise to produce policy-relevant research, strategic analyses, and knowledge products that strengthen regional security, promote interoperability, and support sustainable Blue Economy development. Through joint research programmes, GoGMI contributes its expertise in maritime governance and the Gulf of Guinea while supporting the Atlantic Centre's mission of enhancing defence capacity-building and multilateral cooperation among Atlantic partner states.",
    since: '2020–present',
    website: 'https://www.defesa.gov.pt/pt/pdefesa/ac/about',
  },
  {
    id: 4,
    name: 'WISTA Ghana',
    logo: '/wista ghana.jpg',
    category: 'Partnership',
    project: 'BCBE 2021',
    description: 'The Blue Careers and Business Expo 2021 was the maiden conference held on November 09 and 10 2021 at the KAIPTC at Teshie, hosted by Gulf of Guinea Maritime Institute (GoGMI) in collaboration with WISTA Ghana. The theme for this conference was "building a robust blue economy, leaving no one behind". Over 200 people participated in the Conference, including high profile personalities; Her Excellency Katai Csaba, High Commissioner of Canada to Ghana, Vice Admiral Issah Yakubu, Past Chief of Naval Staff, Ghana Navy, Hon. Kathleen Quartey Ayensu, AU Commission, Special Rapporteur for Piracy and Maritime Security, and Mr. Tukur Mohammed, Programme Officer, Maritime Security and Safety, Economic Community of West Africa States, ECOWAS, who joined the meeting virtually.',
    since: '2021',
    website: 'https://wistainternational.com/association/wista-ghana/',
  },
  {
    id: 5,
    name: 'Eye on Port',
    logo: '/eyeonport.jpg',
    category: 'Partnership',
    project: 'BCBE 2021',
    description: "The Blue Careers and Business Expo 2021 was the maiden conference held on November 09 and 10 2021 at the KAIPTC  at Teshie, hosted by Gulf of Guinea Maritime institute (GoGMI) in collaboration with WISTA Ghana. The theme for this conference was “building a robust blue economy, leaving no one behind”. Over 200 people participated in the Conference, including high profile personalities; Her Excellency Katai Csaba, High Commissioner of Canada to Ghana, Vice Admiral Issah Yakubu, Past Chief of Naval Staff, Ghana Navy, Hon. Kathleen Quartey Ayensu, AU Commission, Special Rapporteur for Piracy and Maritime Security, and Mr. Tukur Mohammed, Programme Officer, Maritime Security and Safety, Economic Community of West Africa States, ECOWAS, who joined the meeting virtually.",
    since: '2021',
    website: 'https://www.youtube.com/c/EyeOnPort',
  },
  {
    id: 6,
    name: 'Maritime Digest',
    logo: '/maritimedigest.webp',
    category: 'Partnership',
    project: 'BCBE 2021',
    description: "The Blue Careers and Business Expo 2021 was the maiden conference held on November 09 and 10 2021 at the KAIPTC  at Teshie, hosted by Gulf of Guinea Maritime institute (GoGMI) in collaboration with WISTA Ghana. The theme for this conference was “building a robust blue economy, leaving no one behind”. Over 200 people participated in the Conference, including high profile personalities; Her Excellency Katai Csaba, High Commissioner of Canada to Ghana, Vice Admiral Issah Yakubu, Past Chief of Naval Staff, Ghana Navy, Hon. Kathleen Quartey Ayensu, AU Commission, Special Rapporteur for Piracy and Maritime Security, and Mr. Tukur Mohammed, Programme Officer, Maritime Security and Safety, Economic Community of West Africa States, ECOWAS, who joined the meeting virtually.",
    since: '2021',
    website: 'https://maritimedigestgh.com/',
  },
  {
    id: 7,
    name: 'Canadian Embassy',
    logo: '/canadalogo.jpg',
    category: 'Partnership',
    project: 'BCBE 2021',
    description: "The Blue Careers and Business Expo 2021 was the maiden conference held on November 09 and 10 2021 at the KAIPTC  at Teshie, hosted by Gulf of Guinea Maritime institute (GoGMI) in collaboration with WISTA Ghana. The theme for this conference was “building a robust blue economy, leaving no one behind”. Over 200 people participated in the Conference, including high profile personalities; Her Excellency Katai Csaba, High Commissioner of Canada to Ghana, Vice Admiral Issah Yakubu, Past Chief of Naval Staff, Ghana Navy, Hon. Kathleen Quartey Ayensu, AU Commission, Special Rapporteur for Piracy and Maritime Security, and Mr. Tukur Mohammed, Programme Officer, Maritime Security and Safety, Economic Community of West Africa States, ECOWAS, who joined the meeting virtually.",
    since: '2021',
    website: 'https://www.international.gc.ca/country-pays/ghana/accra.aspx?lang=eng',
  },
  {
    id: 8,
    name: 'Conship',
    logo: '/Conship.jpg',
    category: 'Partnership',
    project: 'BCBE 2021',
    description: "The Blue Careers and Business Expo 2021 was the maiden conference held on November 09 and 10 2021 at the KAIPTC  at Teshie, hosted by Gulf of Guinea Maritime institute (GoGMI) in collaboration with WISTA Ghana. The theme for this conference was “building a robust blue economy, leaving no one behind”. Over 200 people participated in the Conference, including high profile personalities; Her Excellency Katai Csaba, High Commissioner of Canada to Ghana, Vice Admiral Issah Yakubu, Past Chief of Naval Staff, Ghana Navy, Hon. Kathleen Quartey Ayensu, AU Commission, Special Rapporteur for Piracy and Maritime Security, and Mr. Tukur Mohammed, Programme Officer, Maritime Security and Safety, Economic Community of West Africa States, ECOWAS, who joined the meeting virtually.",
    since: '2021',
    website: 'https://conship.com.gh/',
  },
  {
    id: 9,
    name: 'ECOP',
    logo: '/ecop1.jpg',
    category: 'Sponsorship',
    project: 'ECOP Training 1 & 2',
    description: 'Following the success of the Blue Career and Business Expo — organized to expose Ghanaian youth and early career ocean professionals to the blue economy, its challenges, and opportunities for sustainable development in 2021 — a training program on the blue economy was developed for Early Career Ocean Professionals (ECOP), with funding support from UNESCO, to sustain the interest generated among participants of the event.',
    since: '2022',
    website: 'https://www.ecopdecade.org/ghana/',
  },
  {
    id: 10,
    name: 'Norad',
    logo: '/norad.jpg',
    category: 'Sponsorship',
    project: 'ECOP Training 1 & 2',
    description: "Following the success of the Blue Career and Business Expo—organized to expose Ghanaian youth and early career ocean professionals to the blue economy, its challenges, and opportunities for sustainable development in 2021—a training program on the blue economy was developed for Early Career Ocean Professionals (ECOP), with funding support from UNESCO, to sustain the interest generated among participants of the event. ",
    since: '2022',
    website: 'https://www.norad.no/en/',
  },
  {
    id: 11,
    name: 'UNESCO',
    logo: '/UNESCO_logo_hor_blue_transparent.png',
    category: 'Sponsorship',
    project: 'ECOP Training 2',
    description: 'Following the success of the Blue Career and Business Expo — organized to expose Ghanaian youth and early career ocean professionals to the blue economy, its challenges, and opportunities for sustainable development in 2021 — a training program on the blue economy was developed for Early Career Ocean Professionals (ECOP), with funding support from UNESCO, to sustain the interest generated among participants of the event.',
    since: '2021',
    website: 'https://www.unesco.org/en',
  },
  {
    id: 12,
    name: 'Expertise France',
    logo: '/expertise-france.jpg',
    category: 'Partnership',
    project: 'ENMAR',
    description: 'Enhanced Maritime Action in the Gulf of Guinea (ENMAR) is a European Union-funded initiative implemented by Expertise France to strengthen maritime security, safety, and governance in the Gulf of Guinea through enhanced regional cooperation and capacity development. As a research and implementation partner, the Gulf of Guinea Maritime Institute (GoGMI) collaborated with Expertise France to produce comprehensive maritime country briefs for Gulf of Guinea states, providing strategic analyses of national maritime governance, security challenges, institutional frameworks, and emerging Blue Economy opportunities. In addition, GoGMI designed and delivered specialised training for media practitioners, equipping journalists with the knowledge and skills needed to report accurately on maritime security, governance, and Blue Economy issues, thereby promoting informed public discourse and greater awareness of the maritime domain across the region.',
    since: '2025–2026',
    website: 'https://www.expertisefrance.fr/en',
  },
  {
    id: 13,
    name: 'Great Minds Event Management',
    logo: '/GM-logo.webp',
    category: 'Partnership',
    project: 'IDEC & IMDEC',
    description: "Great Minds Event Management has partnered with the Gulf of Guinea Maritime Institute (GoGMI) to deliver high-impact maritime conferences and strategic dialogues that foster collaboration among policymakers, security practitioners, industry leaders, academics, and development partners. Through this partnership, GoGMI has co-organised the International Defence Exhibition and Conference (IDEC) with the Ghana Armed Forces and the International Maritime Defence Exhibition and Conference (IMDEC) with the Ghana Navy. These flagship events have provided important platforms for advancing discussions on maritime security, defence cooperation, technological innovation, and sustainable Blue Economy development. By combining Great Minds Event Management's expertise in event execution with GoGMI's thought leadership and extensive maritime network, the partnership has strengthened regional dialogue, knowledge exchange, and strategic engagement on critical security and defence issues in Ghana and the wider Gulf of Guinea.",
    since: '2024',
    website: 'https://www.gmevents.ae/',
  },
  {
    id: 14,
    name: 'DOTCAN',
    logo: '/DOTCANLOGO.png',
    category: 'Partnership',
    project: 'World Oceans Day, Ocean Career Fair, WYTEC Blue I & II',
    description: "DOTCAN Institute and the Gulf of Guinea Maritime Institute (GoGMI) have partnered on a range of initiatives to strengthen ocean literacy, build technical capacity, and promote inclusive participation in the Blue Economy across Ghana and the wider Atlantic community. Through this collaboration, GoGMI coordinated a World Oceans Day celebration that connected students from Accra Girls Senior High School with their counterparts in Nova Scotia, Canada, fostering cross-cultural dialogue on ocean stewardship and sustainability. The partnership also delivered an Ocean Career Fair, preceded by an extensive Ocean Literacy Campaign across selected second-cycle schools in Ghana, exposing hundreds of students to career opportunities in the maritime and ocean sectors while inspiring the next generation of blue economy professionals. In addition, GoGMI serves as a key partner in WYTEC Blue (Women & Youth Technical Capacity for the Blue Economy), an internationally recognised capacity-building programme that equips women and young professionals in Canada and West Africa with technical, leadership, and entrepreneurial skills in ocean science, maritime safety, and the Blue Economy. Together, these initiatives have advanced education, international collaboration, and workforce development for a safe, secure, and sustainable Blue Economy.",
    since: '2020–present',
    website: 'https://dotcan.institute/',
  },
  {
    id: 15,
    name: 'Maritimafrica',
    logo: '/Maritimafrica.jpg',
    category: 'Partnership',
    project: 'Blue Mentorship',
    description: "Maritimafrica partnered with the Gulf of Guinea Maritime Institute (GoGMI) as the official media partner for the launch of the Blue Mentorship Programme, an initiative designed to nurture the next generation of maritime and Blue Economy professionals across Africa. Through this partnership, Maritimafrica provided strategic media coverage and communications support to amplify the programme's reach, highlight mentorship opportunities, and showcase the importance of developing skilled leaders for the continent's maritime sector. The collaboration strengthened awareness of the programme while promoting knowledge sharing, professional development, and greater engagement among students, young professionals, and industry stakeholders",
    since: '2022',
    website: 'https://maritimafrica.com/en/',
  },
  {
    id: 16,
    name: 'KAIPTC',
    logo: '/kaiptc.jpg',
    category: 'Partnership',
    project: 'IMSWG',
    description: 'The Kofi Annan International Peacekeeping Training Centre (KAIPTC) partnered with the Gulf of Guinea Maritime Institute (GoGMI) to advance regional dialogue and cooperation on maritime security through the hosting of the International Maritime Security Working Group (IMSWG) meetings at its facilities in Accra. By providing a platform for regular engagements, KAIPTC supported GoGMI in convening policymakers, security practitioners, academics, development partners, and maritime stakeholders to discuss emerging security challenges, share best practices, and develop collaborative approaches to enhancing maritime governance and stability in the Gulf of Guinea.',
    since: '2020',
    website: 'https://www.kaiptc.org/',
  },
  {
    id: 17,
    name: 'Soko Aerial',
    logo: '/SOKO-01-e1513038159719.png',
    category: 'Sponsorship',
    project: 'World Oceans Day',
    description: "DOTCAN Institute and the Gulf of Guinea Maritime Institute (GoGMI) have partnered on a range of initiatives to strengthen ocean literacy, build technical capacity, and promote inclusive participation in the Blue Economy across Ghana and the wider Atlantic community. Through this collaboration, GoGMI coordinated a World Oceans Day celebration that connected students from Accra Girls Senior High School with their counterparts in Nova Scotia, Canada, fostering cross-cultural dialogue on ocean stewardship and sustainability. The partnership also delivered an Ocean Career Fair, preceded by an extensive Ocean Literacy Campaign across selected second-cycle schools in Ghana, exposing hundreds of students to career opportunities in the maritime and ocean sectors while inspiring the next generation of blue economy professionals. In addition, GoGMI serves as a key partner in WYTEC Blue (Women & Youth Technical Capacity for the Blue Economy), an internationally recognised capacity-building programme that equips women and young professionals in Canada and West Africa with technical, leadership, and entrepreneurial skills in ocean science, maritime safety, and the Blue Economy. Together, these initiatives have advanced education, international collaboration, and workforce development for a safe, secure, and sustainable Blue Economy.",
    since: '2020–present',
    website: 'https://sokoaerial.com/',
  },
  {
    id: 18,
    name: 'Nexus Coastal Resource Management Ltd.',
    logo: '/NEXUS COASTAL LOGO.png',
    category: 'Sponsorship',
    project: 'World Oceans Day, Ocean Career Fair, WYTEC Blue I & II',
    description: "DOTCAN Institute and the Gulf of Guinea Maritime Institute (GoGMI) have partnered on a range of initiatives to strengthen ocean literacy, build technical capacity, and promote inclusive participation in the Blue Economy across Ghana and the wider Atlantic community. Through this collaboration, GoGMI coordinated a World Oceans Day celebration that connected students from Accra Girls Senior High School with their counterparts in Nova Scotia, Canada, fostering cross-cultural dialogue on ocean stewardship and sustainability. The partnership also delivered an Ocean Career Fair, preceded by an extensive Ocean Literacy Campaign across selected second-cycle schools in Ghana, exposing hundreds of students to career opportunities in the maritime and ocean sectors while inspiring the next generation of blue economy professionals. In addition, GoGMI serves as a key partner in WYTEC Blue (Women & Youth Technical Capacity for the Blue Economy), an internationally recognised capacity-building programme that equips women and young professionals in Canada and West Africa with technical, leadership, and entrepreneurial skills in ocean science, maritime safety, and the Blue Economy. Together, these initiatives have advanced education, international collaboration, and workforce development for a safe, secure, and sustainable Blue Economy.",
    since: '2021',
    website: 'https://nexuscoastal.com/',
  },
];

const LONG = 260;

const PartnerRow = ({ partner }) => {
  const { t } = useTranslation('partners');
  const [open, setOpen] = useState(false);
  const isLong = partner.description && partner.description.length > LONG;
  const id = `partner-desc-${partner.id}`;

  return (
    <li className="grid gap-5 border-b border-line py-8 md:grid-cols-12 md:gap-8">
      <div className="md:col-span-4">
        <div className="flex h-16 w-28 items-center justify-center border border-line bg-white p-2">
          {partner.logo ? (
            <img src={partner.logo} alt="" loading="lazy" className="max-h-full max-w-full object-contain" />
          ) : (
            <span className="font-display text-sm font-bold text-ink">{partner.name}</span>
          )}
        </div>
        <h3 className="mt-4 font-display text-[1.125rem] font-bold leading-snug text-ink">{partner.name}</h3>
        <dl className="mt-2 space-y-1 text-[0.9375rem]">
          {partner.project && (
            <div><dt className="sr-only">{t('row.project')}</dt><dd className="font-semibold text-rust">{partner.project}</dd></div>
          )}
          {partner.since && (
            <div><dt className="sr-only">{t('row.years')}</dt><dd className="text-muted">{partner.since}</dd></div>
          )}
        </dl>
      </div>
      <div className="md:col-span-8">
        <p id={id} className={`leading-relaxed ${isLong && !open ? 'line-clamp-4' : ''}`}>{partner.description}</p>
        <div className="mt-3 flex flex-wrap items-center gap-x-6 gap-y-2">
          {isLong && (
            <button
              type="button"
              aria-expanded={open}
              aria-controls={id}
              onClick={() => setOpen((v) => !v)}
              className="link-editorial focus-ring text-[0.9375rem]"
            >
              {open ? t('card.readLess') : t('card.readMore')}
            </button>
          )}
          {partner.website && (
            <a
              href={partner.website}
              target="_blank"
              rel="noopener noreferrer"
              className="link-editorial focus-ring inline-flex items-center gap-1.5 text-[0.9375rem]"
            >
              {t('card.visit')} <span className="sr-only">{partner.name}</span>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          )}
        </div>
      </div>
    </li>
  );
};

const Partners = () => {
  const { t } = useTranslation('partners');
  const groups = [
    { key: 'partnership', id: 'partners-list', title: t('sections.partners'), items: PARTNERS.filter((p) => p.category === 'Partnership') },
    { key: 'sponsorship', id: 'sponsors-list', title: t('sections.sponsors'), items: PARTNERS.filter((p) => p.category === 'Sponsorship') },
  ];

  return (
    <div className="w-full bg-white font-body text-text">
      {/* Header */}
      <header className="bg-paper">
        <Container className="pb-12 pt-[120px] md:pb-16 md:pt-[150px]">
          <p className="text-sm font-semibold text-rust">{t('hero.badge')}</p>
          <h1 className="heading-display mt-3 text-[2.5rem] md:text-[3.5rem]">{t('hero.title')}</h1>
          <p className="prose-lead mt-6 max-w-3xl">{t('hero.subtitle')}</p>
          <nav aria-label={t('sections.jump')} className="mt-8 flex flex-wrap gap-x-8 gap-y-2">
            {groups.map((g) => (
              <a key={g.id} href={`#${g.id}`} className="link-editorial focus-ring text-lg">{g.title}</a>
            ))}
          </nav>
        </Container>
      </header>

      {/* Introduction */}
      <section aria-labelledby="partners-intro" className="py-16 md:py-24">
        <Container>
          <div className="max-w-3xl">
            <h2 id="partners-intro" className="heading-display text-[2rem] md:text-[2.5rem]">{t('intro.heading')}</h2>
            <div className="mt-6 space-y-5 text-lg leading-relaxed">
              <p className="prose-lead">{t('intro.para1')}</p>
              <p>{t('intro.para2')}</p>
              <p>{t('intro.para3')}</p>
            </div>
          </div>
        </Container>
      </section>

      {/* Directories */}
      {groups.map((g, i) => (
        <section
          key={g.id}
          id={g.id}
          aria-labelledby={`${g.id}-heading`}
          className={`scroll-mt-24 border-t border-line py-16 md:py-24 ${i % 2 === 0 ? 'bg-paper' : 'bg-white'}`}
        >
          <Container>
            <h2 id={`${g.id}-heading`} className="heading-display text-[2rem] md:text-[2.5rem]">{g.title}</h2>
            <ul className="mt-8 border-t border-line">
              {g.items.map((p) => <PartnerRow key={p.id} partner={p} />)}
            </ul>
          </Container>
        </section>
      ))}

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

export default Partners;
