import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Download } from 'lucide-react';
import { Container, Button } from '../ui/Editorial';

/*
  Our Brand in the editorial style, written as a short reference sheet:
  the logo on light and dark grounds with the full-size file to download,
  the colours the site actually uses (from the design tokens in
  src/index.css) with copyable hex codes, and the typeface. The old
  "Download Brand Kit" button pointed at a PDF that does not exist, so the
  closing band now asks people to request other formats by email.
*/

// Same values as the tokens in src/index.css, in the order of colors.items
const COLOR_HEXES = ['#132552', '#8E3400', '#F6F4EF', '#1F2933', '#D7C39A'];

const LOGO = { display: '/GoGMI-logo-480.png', file: '/GoGMI_PNG.png', size: '5812 × 5812 px, 2.8 MB' };

const ColorRow = ({ color, t }) => {
  const [copied, setCopied] = useState(false);

  // The Clipboard API can be refused (older browsers, unfocused pages), so
  // fall back to copying from a temporary text field.
  const copy = async () => {
    let ok = false;
    try {
      await navigator.clipboard.writeText(color.hex);
      ok = true;
    } catch {
      const field = document.createElement('textarea');
      field.value = color.hex;
      field.setAttribute('readonly', '');
      field.style.position = 'fixed';
      field.style.opacity = '0';
      document.body.appendChild(field);
      field.select();
      try { ok = document.execCommand('copy'); } catch { ok = false; }
      field.remove();
    }
    if (ok) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <li className="grid grid-cols-[4rem_1fr] items-start gap-x-5 gap-y-1 border-b border-line py-5 md:grid-cols-12 md:items-center md:gap-8">
      <span
        className="row-span-3 h-16 w-16 border border-line md:col-span-1 md:row-span-1 md:h-14 md:w-full"
        style={{ backgroundColor: color.hex }}
        aria-hidden="true"
      />
      <p className="font-display text-[1.125rem] font-bold text-ink md:col-span-3">{color.name}</p>
      <div className="flex items-center gap-3 md:col-span-3">
        <code className="font-mono text-[0.9375rem] text-text">{color.hex}</code>
        <button
          type="button"
          onClick={copy}
          className="link-editorial focus-ring text-sm"
        >
          {t('colors.copy')}<span className="sr-only"> {color.hex}</span>
        </button>
        <span className="text-sm text-success" aria-live="polite">{copied ? t('colors.copied') : ''}</span>
      </div>
      <p className="leading-relaxed text-muted md:col-span-5">{color.usage}</p>
    </li>
  );
};

const OurBrand = () => {
  const { t } = useTranslation('ourBrand');
  const h2 = 'heading-display text-[2rem] md:text-[2.5rem]';
  const colors = t('colors.items', { returnObjects: true }).map((c, i) => ({ ...c, hex: COLOR_HEXES[i] }));
  const weights = t('typography.weights', { returnObjects: true });

  return (
    <div className="w-full bg-white font-body text-text">
      {/* Header */}
      <header className="bg-paper">
        <Container className="pb-12 pt-[120px] md:pb-16 md:pt-[150px]">
          <p className="text-sm font-semibold text-rust">{t('header.badge')}</p>
          <h1 className="heading-display mt-3 max-w-4xl text-[2.5rem] md:text-[3.5rem]">{t('header.title')}</h1>
          <p className="prose-lead mt-6 max-w-3xl">{t('header.subtitle')}</p>
        </Container>
      </header>

      {/* Logo */}
      <section aria-labelledby="brand-logo" className="py-16 md:py-24">
        <Container>
          <h2 id="brand-logo" className={h2}>{t('logo.heading')}</h2>
          <p className="prose-lead mt-4 max-w-3xl">{t('logo.intro')}</p>
          <div className="mt-10 grid gap-6 sm:grid-cols-2">
            <figure>
              <div className="flex aspect-[4/3] items-center justify-center border border-line bg-white">
                <img src={LOGO.display} alt={t('logo.altLight')} className="h-1/2 w-auto" />
              </div>
              <figcaption className="mt-2 text-sm text-muted">{t('logo.onLight')}</figcaption>
            </figure>
            <figure>
              <div className="flex aspect-[4/3] items-center justify-center bg-ink">
                <img src={LOGO.display} alt={t('logo.altDark')} className="h-1/2 w-auto" />
              </div>
              <figcaption className="mt-2 text-sm text-muted">{t('logo.onDark')}</figcaption>
            </figure>
          </div>
          <a
            href={LOGO.file}
            download="GoGMI-Logo.png"
            className="focus-ring mt-8 inline-flex items-center gap-2 rounded-[2px] border-b-2 border-ink-deep bg-ink px-6 py-3 font-semibold text-white transition-colors hover:bg-rust"
          >
            <Download className="h-4 w-4" aria-hidden="true" />
            {t('logo.downloadButton')}
            <span className="font-normal text-on-dark">({LOGO.size})</span>
          </a>
        </Container>
      </section>

      {/* Colours */}
      <section aria-labelledby="brand-colours" className="border-t border-line py-16 md:py-24">
        <Container>
          <h2 id="brand-colours" className={h2}>{t('colors.heading')}</h2>
          <p className="prose-lead mt-4 max-w-3xl">{t('colors.subtitle')}</p>
          <ul className="mt-10 border-t-2 border-ink">
            {colors.map((color) => <ColorRow key={color.hex} color={color} t={t} />)}
          </ul>
        </Container>
      </section>

      {/* Typography */}
      <section aria-labelledby="brand-type" className="border-t border-line bg-paper py-16 md:py-24">
        <Container>
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <h2 id="brand-type" className={h2}>{t('typography.heading')}</h2>
              <p className="mt-4 text-lg leading-relaxed">{t('typography.description')}</p>
              <a
                href="https://fonts.google.com/specimen/Public+Sans"
                target="_blank"
                rel="noopener noreferrer"
                className="link-editorial focus-ring mt-5 inline-block"
              >
                {t('typography.link')}<span className="sr-only"> {t('typography.newTab')}</span>
              </a>
            </div>
            <div className="lg:col-span-7">
              <p className="font-display text-[4rem] font-bold leading-none text-ink md:text-[5.5rem]">Public Sans</p>
              <ul className="mt-8 border-t-2 border-ink">
                {weights.map((w) => (
                  <li key={w.weight} className="grid gap-1 border-b border-line py-4 sm:grid-cols-[10rem_1fr] sm:items-baseline sm:gap-6">
                    <p className="text-sm text-muted">{w.label} · {w.weight}</p>
                    <p className="font-display text-[1.375rem] text-ink" style={{ fontWeight: Number(w.weight) }}>{w.sample}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Container>
      </section>

      {/* Other formats */}
      <section className="bg-ink py-16 text-white md:py-20">
        <Container>
          <div className="grid gap-8 md:grid-cols-12 md:items-end">
            <div className="md:col-span-8">
              <h2 className="heading-display !text-white text-[2rem] md:text-[2.75rem]">{t('brandKit.heading')}</h2>
              <p className="mt-4 max-w-2xl text-lg leading-relaxed text-on-dark">{t('brandKit.description')}</p>
            </div>
            <div className="flex md:col-span-4 md:justify-end">
              <Button to={`mailto:info@gogmi.org.gh?subject=${encodeURIComponent('Brand assets request')}`} variant="onDark">
                {t('brandKit.button')}
              </Button>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
};

export default OurBrand;
