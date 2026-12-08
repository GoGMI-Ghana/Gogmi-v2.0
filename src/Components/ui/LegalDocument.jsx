import React from 'react';
import { Link } from 'react-router-dom';
import { Container } from './Editorial';

/*
  Shared layout for the legal pages (privacy policy, terms of service), in
  the GOV.UK document style: a plain header with the title and date, an
  on-page contents list (beside the text on wide screens), and
  sections in a readable column. Sections come from the locale files
  and may have content, an intro, labelled bullets or a plain list.
*/

const Section = ({ section }) => (
  <section id={section.id} aria-labelledby={`${section.id}-title`} className="scroll-mt-28">
    <h2 id={`${section.id}-title`} className="font-display text-[1.5rem] font-bold leading-snug text-ink">
      {section.title}
    </h2>
    {section.content && <p className="mt-4">{section.content}</p>}
    {section.intro && <p className="mt-4">{section.intro}</p>}
    {section.bullets && (
      <ul className="mt-4 space-y-3">
        {section.bullets.map((b) => (
          <li key={b.label} className="flex gap-3">
            <span className="mt-[0.7rem] h-2 w-2 flex-shrink-0 bg-rust" aria-hidden="true" />
            <span><strong className="font-semibold text-ink">{b.label}:</strong> {b.text}</span>
          </li>
        ))}
      </ul>
    )}
    {section.list && (
      <ul className="mt-4 space-y-3">
        {section.list.map((item) => (
          <li key={item} className="flex gap-3">
            <span className="mt-[0.7rem] h-2 w-2 flex-shrink-0 bg-rust" aria-hidden="true" />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    )}
  </section>
);

const LegalDocument = ({ eyebrow, title, meta, sections, extra = [], contentsLabel, related }) => {
  const contents = [...sections, ...extra].map((s) => ({ id: s.id, title: s.title }));

  return (
    <div className="w-full bg-white font-body text-text">
      {/* Header */}
      <header className="bg-paper">
        <Container className="pb-12 pt-[120px] md:pb-14 md:pt-[150px]">
          <p className="text-sm font-semibold text-rust">{eyebrow}</p>
          <h1 className="heading-display mt-3 max-w-4xl text-[2.5rem] md:text-[3.25rem]">{title}</h1>
          <div className="mt-5 space-y-1 text-muted">
            {meta.map((line) => <p key={line}>{line}</p>)}
          </div>
        </Container>
      </header>

      <Container className="py-12 md:py-16">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Contents */}
          <nav aria-labelledby="legal-contents" className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <h2 id="legal-contents" className="border-b-2 border-ink pb-2 font-display text-[1.125rem] font-bold text-ink">
                {contentsLabel}
              </h2>
              <ol className="mt-3 space-y-2">
                {contents.map((c) => (
                  <li key={c.id} className="flex gap-2">
                    <span className="text-muted" aria-hidden="true">–</span>
                    <a href={`#${c.id}`} className="link-editorial focus-ring font-normal">{c.title}</a>
                  </li>
                ))}
              </ol>
            </div>
          </nav>

          {/* Document */}
          <article className="max-w-[44rem] space-y-12 text-[1.0625rem] leading-relaxed lg:col-span-8">
            {sections.map((section) => <Section key={section.id} section={section} />)}
            {extra.map((section) => (
              <section key={section.id} id={section.id} aria-labelledby={`${section.id}-title`} className="scroll-mt-28">
                <h2 id={`${section.id}-title`} className="font-display text-[1.5rem] font-bold leading-snug text-ink">
                  {section.title}
                </h2>
                <div className="mt-4">{section.body}</div>
              </section>
            ))}
            {related && (
              <p className="border-t border-line pt-6">
                {related.label}{' '}
                <Link to={related.to} className="link-editorial focus-ring">{related.link}</Link>
              </p>
            )}
          </article>
        </div>
      </Container>
    </div>
  );
};

export default LegalDocument;
