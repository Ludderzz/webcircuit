'use client';
import { useRef } from 'react';
import { reviews } from '@/lib/content';

export default function Reviews() {
  const row = useRef<HTMLDivElement>(null);
  if (!reviews.length) return null;

  // Moves one card along, wrapping round at either end.
  const go = (dir: 1 | -1) => {
    const el = row.current;
    if (!el) return;
    const step = (el.firstElementChild as HTMLElement).offsetWidth + 24;
    const end = el.scrollWidth - el.clientWidth;
    if (dir === 1 && el.scrollLeft >= end - 5) el.scrollTo({ left: 0 });
    else if (dir === -1 && el.scrollLeft <= 5) el.scrollTo({ left: end });
    else el.scrollBy({ left: dir * step });
  };

  return (
    <section id="reviews">
      <h2>What clients say</h2>
      <div ref={row} className="reviews" tabIndex={0}>
        {reviews.map((r) => (
          <figure key={r.name}><blockquote>“{r.quote}”</blockquote><figcaption>{r.name}</figcaption></figure>
        ))}
      </div>
      <div className="arrows">
        <button type="button" onClick={() => go(-1)} aria-label="Previous review">←</button>
        <button type="button" onClick={() => go(1)} aria-label="Next review">→</button>
      </div>
    </section>
  );
}
