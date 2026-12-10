import React, { useState } from 'react';
import { Pause, Play } from 'lucide-react';
import { Container } from './Editorial';

/*
  A row of cards that slides slowly from right to left in a loop (used for
  the partner logos and the latest posts on the home page).

  The list is drawn twice and the track moves by half its width, so the
  loop is seamless. Each half repeats the items until it is wider than the
  widest common screens. Only the first copy of each item is announced to
  screen readers and reachable with the keyboard; the repeats are hidden.

  The strip pauses on hover, on keyboard focus and with the pause button
  (WCAG 2.2.2). With reduced motion it stops and becomes a plain row that
  scrolls sideways. Styles: .marquee* in src/index.css.

  Props
    items       the data to show
    getKey      item -> unique key
    renderItem  (item, { hidden }) -> card contents; when hidden is true,
                give links tabIndex={-1}
    itemWidth   approximate card width plus gap, in px (sets repeats and speed)
    speed       pixels per second
    itemClassName  classes for each <li> (width, border, margin)
    pauseLabel / playLabel  text for the pause button
*/

const MIN_HALF_WIDTH = 2600;

const Marquee = ({
  items,
  getKey,
  renderItem,
  itemWidth = 240,
  speed = 40,
  itemClassName = '',
  pauseLabel,
  playLabel,
  className = '',
}) => {
  const [paused, setPaused] = useState(false);
  if (!items.length) return null;

  const repeats = Math.max(1, Math.ceil(MIN_HALF_WIDTH / (items.length * itemWidth)));
  const half = Array.from({ length: repeats }, () => items).flat();
  const duration = Math.round((half.length * itemWidth) / speed);

  return (
    <div className={`marquee ${className}`} data-paused={paused}>
      <div className="marquee-viewport overflow-hidden">
        <div className="marquee-track flex" style={{ '--marquee-duration': `${duration}s` }}>
          {[false, true].map((clone) => (
            <ul
              key={clone ? 'clone' : 'main'}
              className={`flex flex-shrink-0 ${clone ? 'marquee-clone' : ''}`}
              aria-hidden={clone || undefined}
            >
              {half.map((item, i) => {
                const repeat = !clone && i >= items.length;
                return (
                  <li
                    key={`${getKey(item)}-${i}`}
                    aria-hidden={repeat || undefined}
                    className={`flex-shrink-0 ${itemClassName} ${repeat ? 'marquee-clone' : ''}`}
                  >
                    {renderItem(item, { hidden: clone || repeat })}
                  </li>
                );
              })}
            </ul>
          ))}
        </div>
      </div>
      <Container className="mt-5">
        <button
          type="button"
          onClick={() => setPaused((p) => !p)}
          aria-pressed={paused}
          className="marquee-toggle focus-ring inline-flex items-center gap-2 text-sm font-semibold text-ink hover:text-rust"
        >
          {paused ? <Play className="h-4 w-4" aria-hidden="true" /> : <Pause className="h-4 w-4" aria-hidden="true" />}
          {paused ? playLabel : pauseLabel}
        </button>
      </Container>
    </div>
  );
};

export default Marquee;
