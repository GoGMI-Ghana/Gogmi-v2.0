import React from 'react';
import { useTranslation } from 'react-i18next';
import { ArrowLeft } from 'lucide-react';
import { Container, Button, TextLink } from '../ui/Editorial';

/*
  Page not found, written the GOV.UK way: say plainly what went wrong and
  what to try, then offer the homepage, the previous page and a short list
  of the most used pages. The old version had a giant faded "404", a
  bouncing yellow face and glass-effect link tiles on a navy gradient.
*/

const POPULAR = [
  { key: 'aboutUs', to: '/about' },
  { key: 'services', to: '/services' },
  { key: 'resources', to: '/resources' },
  { key: 'blog', to: '/blog' },
  { key: 'membership', to: '/membership' },
  { key: 'contact', to: '/contact' },
];

const NotFound = () => {
  const { t } = useTranslation('notFound');
  const canGoBack = typeof window !== 'undefined' && window.history.length > 1;

  return (
    <div className="w-full bg-white font-body text-text">
      {/* Message */}
      <header className="bg-paper">
        <Container className="pb-14 pt-[120px] md:pb-20 md:pt-[150px]">
          <p className="text-sm font-semibold text-rust">{t('eyebrow')}</p>
          <h1 className="heading-display mt-3 text-[2.5rem] md:text-[3.5rem]">{t('heading')}</h1>
          <div className="mt-6 max-w-2xl space-y-4 text-lg leading-relaxed">
            <p>{t('message')}</p>
            <p>{t('moved')}</p>
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button to="/">{t('goHome')}</Button>
            {canGoBack && (
              <button
                type="button"
                onClick={() => window.history.back()}
                className="focus-ring inline-flex items-center gap-2 rounded-[2px] border border-ink bg-transparent px-5 py-3 text-[0.9375rem] font-semibold text-ink transition-colors duration-150 hover:bg-ink hover:text-white"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                {t('goBack')}
              </button>
            )}
          </div>
        </Container>
      </header>

      {/* Where to go instead */}
      <section className="py-14 md:py-20">
        <Container>
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <nav aria-labelledby="popular-pages" className="lg:col-span-7">
              <h2 id="popular-pages" className="heading-display text-[1.75rem] md:text-[2rem]">{t('popularPages')}</h2>
              <ul className="mt-6 grid border-t-2 border-ink sm:grid-cols-2 sm:gap-x-10">
                {POPULAR.map((link) => (
                  <li key={link.key} className="border-b border-line py-4">
                    <TextLink to={link.to}>{t(`links.${link.key}`)}</TextLink>
                  </li>
                ))}
              </ul>
            </nav>
            <div className="lg:col-span-5">
              <div className="border-l-4 border-rust pl-6">
                <h2 className="font-display text-[1.25rem] font-bold text-ink">{t('supportPrompt')}</h2>
                <p className="mt-3 leading-relaxed">{t('supportBody')}</p>
                <div className="mt-4 flex flex-col items-start gap-3">
                  <TextLink to="/sitemap">{t('sitemap')}</TextLink>
                  <TextLink to="/contact">{t('contactSupport')}</TextLink>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
};

export default NotFound;
