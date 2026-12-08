import React from 'react';
import { useTranslation } from 'react-i18next';
import LegalDocument from '../ui/LegalDocument';

const Terms = () => {
  const { t } = useTranslation('terms');

  return (
    <LegalDocument
      eyebrow={t('hero.badge')}
      title={t('hero.title')}
      meta={[t('hero.orgName'), t('hero.updated')]}
      sections={t('sections', { returnObjects: true })}
      contentsLabel={t('toc.heading')}
      related={{ label: t('related.label'), link: t('related.link'), to: '/privacy' }}
    />
  );
};

export default Terms;
