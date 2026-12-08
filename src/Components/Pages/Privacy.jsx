import React from 'react';
import { useTranslation } from 'react-i18next';
import LegalDocument from '../ui/LegalDocument';

const Privacy = () => {
  const { t } = useTranslation('privacy');

  const contact = {
    id: 'contact',
    title: t('contact.heading'),
    body: (
      <>
        <p>{t('contact.intro')}</p>
        <address className="mt-4 border-l-4 border-ink pl-5 not-italic">
          <p className="font-semibold text-ink">{t('contact.orgName')}</p>
          <p className="mt-1">
            <a href="mailto:info@gogmi.org.gh" className="link-editorial focus-ring">info@gogmi.org.gh</a>
          </p>
          <p className="mt-1">
            <a href="tel:+233504953400" className="link-editorial focus-ring">+233 50 495 3400</a>
          </p>
        </address>
      </>
    ),
  };

  return (
    <LegalDocument
      eyebrow={t('hero.badge')}
      title={t('hero.title')}
      meta={[t('hero.orgLine'), t('hero.updated')]}
      sections={t('sections', { returnObjects: true })}
      extra={[contact]}
      contentsLabel={t('toc.heading')}
      related={{ label: t('related.label'), link: t('related.link'), to: '/terms' }}
    />
  );
};

export default Privacy;
