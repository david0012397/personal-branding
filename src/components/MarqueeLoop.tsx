'use client';

import React, { useState } from 'react';
import { Pause, Play } from 'lucide-react';

interface MarqueeLoopProps {
  label: string;
  durationSeconds?: number;
  reverse?: boolean;
  children: React.ReactNode;
}

export function MarqueeLoop({
  label,
  durationSeconds = 42,
  reverse = false,
  children,
}: MarqueeLoopProps) {
  const [isPaused, setIsPaused] = useState(false);

  return (
    <div className="marquee-wrapper" role="region" aria-label={label}>
      <div className="marquee-toolbar">
        <button
          type="button"
          className="marquee-toggle-btn"
          onClick={() => setIsPaused((prev) => !prev)}
        >
          {isPaused ? (
            <>
              <Play size={14} aria-hidden="true" />
              <span>Play loop</span>
            </>
          ) : (
            <>
              <Pause size={14} aria-hidden="true" />
              <span>Pause loop</span>
            </>
          )}
        </button>
      </div>

      <div className="marquee-viewport">
        <div
          className="marquee-track"
          data-paused={isPaused ? 'true' : 'false'}
          data-reverse={reverse ? 'true' : 'false'}
          style={{ '--marquee-duration': `${durationSeconds}s` } as React.CSSProperties}
        >
          <div className="marquee-group">{children}</div>
          <div className="marquee-group" aria-hidden="true">
            {children}
          </div>
        </div>
      </div>
    </div>
  );
}
