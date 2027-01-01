'use client';

import { useTheme } from 'next-themes';
import { useEffect, useRef, useSyncExternalStore } from 'react';
import {
  DARK_PALETTE,
  LIGHT_PALETTE,
  hasWebGL,
  mountEarthOrbit,
  type EarthOrbitHandle,
} from './earthOrbitScene';

let webglSupport: boolean | null = null;

function getWebGLSupport() {
  if (webglSupport === null) webglSupport = hasWebGL();
  return webglSupport;
}

function subscribeWebGL() {
  return () => {};
}

function EarthOrbitFallback() {
  return (
    <svg
      viewBox="0 0 240 240"
      className="h-full w-full"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <radialGradient id="earth-fallback-ocean" cx="38%" cy="32%" r="70%">
          <stop offset="0%" stopColor="currentColor" stopOpacity="0.18" />
          <stop offset="100%" stopColor="currentColor" stopOpacity="0.05" />
        </radialGradient>
      </defs>
      <circle
        cx="120"
        cy="120"
        r="78"
        className="fill-primary/10 stroke-primary/50"
        strokeWidth="3"
      />
      <circle cx="120" cy="120" r="70" fill="url(#earth-fallback-ocean)" />
      <ellipse
        cx="120"
        cy="120"
        rx="96"
        ry="38"
        className="fill-none stroke-primary/30"
        strokeWidth="1.5"
        transform="rotate(-18 120 120)"
      />
      <path
        d="M86 108c10-16 28-22 46-16 8 3 12 10 10 18-8 4-20 2-28 8-6 5-8 14-4 20-12 2-24-6-28-16-2-5 0-10 4-14Z"
        className="fill-primary/35"
      />
      <path
        d="M132 138c10-4 22 0 26 10 2 6-2 12-8 14-10 2-20-4-24-12-2-5 1-10 6-12Z"
        className="fill-primary/30"
      />
      <g transform="translate(188 92) rotate(18)">
        <ellipse cx="0" cy="0" rx="14" ry="3.2" className="fill-foreground" />
        <rect x="-8" y="-1.2" width="16" height="2.4" className="fill-primary" />
        <polygon points="10,0 16,-2 16,2" className="fill-foreground" />
        <polygon points="-12,-1 -16,-7 -10,-1" className="fill-primary" />
      </g>
    </svg>
  );
}

const EarthOrbit = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const handleRef = useRef<EarthOrbitHandle | null>(null);
  const { resolvedTheme } = useTheme();
  const webgl = useSyncExternalStore(subscribeWebGL, getWebGLSupport, () => true);
  const fallback = !webgl;

  useEffect(() => {
    const container = containerRef.current;
    if (!container || fallback) return;

    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const palette = document.documentElement.classList.contains('dark')
      ? DARK_PALETTE
      : LIGHT_PALETTE;
    const handle = mountEarthOrbit(container, palette, media.matches);
    handleRef.current = handle;

    const syncActive = () => {
      const visible = document.visibilityState === 'visible';
      const rect = container.getBoundingClientRect();
      const onScreen = rect.bottom > 0 && rect.top < window.innerHeight;
      handle.setActive(visible && onScreen);
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        handle.setActive(
          document.visibilityState === 'visible' && Boolean(entry?.isIntersecting),
        );
      },
      { threshold: 0.05 },
    );
    observer.observe(container);

    const resizeObserver = new ResizeObserver(() => {
      handle.resize();
    });
    resizeObserver.observe(container);

    const onVisibility = () => syncActive();
    const onMotionChange = () => handle.setReducedMotion(media.matches);

    document.addEventListener('visibilitychange', onVisibility);
    media.addEventListener('change', onMotionChange);
    syncActive();

    return () => {
      observer.disconnect();
      resizeObserver.disconnect();
      document.removeEventListener('visibilitychange', onVisibility);
      media.removeEventListener('change', onMotionChange);
      handle.dispose();
      handleRef.current = null;
    };
  }, [fallback]);

  useEffect(() => {
    handleRef.current?.setPalette(
      resolvedTheme === 'dark' ? DARK_PALETTE : LIGHT_PALETTE,
    );
  }, [resolvedTheme]);

  return (
    <figure className="relative h-full w-full">
      <div
        ref={containerRef}
        className="h-full w-full"
        aria-hidden="true"
      >
        {fallback ? <EarthOrbitFallback /> : null}
      </div>
      <figcaption className="sr-only">
        Illustration of Earth with a plane flying around it.
      </figcaption>
    </figure>
  );
};

export default EarthOrbit;
