'use client';

import React, { useEffect, useRef, useState } from 'react';

function formatCount(count: number) {
  return new Intl.NumberFormat('en-US').format(count);
}

export default function VisitorCounter() {
  const [count, setCount] = useState<number | null>(null);
  const [delta, setDelta] = useState(0);
  const [isBumping, setIsBumping] = useState(false);
  const lastCountRef = useRef<number | null>(null);
  const deltaTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const bumpTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const showIncrease = (increase: number) => {
    if (increase <= 0) return;

    setDelta(increase);
    setIsBumping(true);

    if (deltaTimerRef.current) clearTimeout(deltaTimerRef.current);
    if (bumpTimerRef.current) clearTimeout(bumpTimerRef.current);

    deltaTimerRef.current = setTimeout(() => setDelta(0), 1800);
    bumpTimerRef.current = setTimeout(() => setIsBumping(false), 650);
  };

  const applyCount = (nextCount: number, shouldAnimate = true) => {
    const previousCount = lastCountRef.current;

    setCount(nextCount);
    lastCountRef.current = nextCount;

    if (shouldAnimate && previousCount !== null && nextCount > previousCount) {
      showIncrease(nextCount - previousCount);
    }
  };

  useEffect(() => {
    let isMounted = true;

    async function registerVisit() {
      try {
        const response = await fetch('/api/visits', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({ increment: true }),
          cache: 'no-store'
        });

        if (!response.ok) {
          throw new Error('Failed to register visit');
        }

        const data = await response.json();

        if (!isMounted) return;

        setCount(data.count);
        lastCountRef.current = data.count;

        if (data.incremented) {
          showIncrease(1);
        }
      } catch (error) {
        console.error('Visitor counter error:', error);

        try {
          const response = await fetch('/api/visits', { cache: 'no-store' });
          if (!response.ok) return;

          const data = await response.json();
          if (isMounted) {
            applyCount(data.count, false);
          }
        } catch (fallbackError) {
          console.error('Visitor counter fallback error:', fallbackError);
        }
      }
    }

    registerVisit();

    const pollTimer = window.setInterval(async () => {
      try {
        const response = await fetch('/api/visits', { cache: 'no-store' });
        if (!response.ok) return;

        const data = await response.json();

        if (isMounted) {
          applyCount(data.count);
        }
      } catch (error) {
        console.error('Visitor counter refresh error:', error);
      }
    }, 15000);

    return () => {
      isMounted = false;
      window.clearInterval(pollTimer);

      if (deltaTimerRef.current) clearTimeout(deltaTimerRef.current);
      if (bumpTimerRef.current) clearTimeout(bumpTimerRef.current);
    };
  }, []);

  return (
    <aside className={`visitor-counter ${isBumping ? 'is-bumping' : ''}`} aria-live="polite">
      <div className="visitor-counter-icon" aria-hidden="true">
        <svg viewBox="0 0 24 24" focusable="false">
          <path d="M16 6.75a4 4 0 1 0-8 0 4 4 0 0 0 8 0ZM5.5 20c0-3.62 2.91-6.55 6.5-6.55s6.5 2.93 6.5 6.55c0 .55-.45 1-1 1h-11a1 1 0 0 1-1-1Z" />
        </svg>
      </div>
      <div className="visitor-counter-copy">
        <span className="visitor-counter-label">Visits</span>
        <strong className="visitor-counter-number">
          {count === null ? '...' : formatCount(count)}
        </strong>
      </div>
      {delta > 0 && (
        <span className="visitor-counter-delta" key={delta}>
          +{delta}
        </span>
      )}
    </aside>
  );
}
