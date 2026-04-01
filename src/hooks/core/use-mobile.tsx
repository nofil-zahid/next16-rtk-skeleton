'use client';
import { useState, useEffect } from 'react';
import { MOBILE_BREAKPOINT } from '@/constants/screen-breakpoints';
import { isClientSideComponent } from '@/utils/general';

export function useIsMobile(): boolean {
  const [isMobile, setIsMobile] = useState(() =>
    isClientSideComponent() ? window.innerWidth < MOBILE_BREAKPOINT : false,
  );

  useEffect(() => {
    if (!isClientSideComponent()) return;

    const mql = window.matchMedia(`(max-width: ${MOBILE_BREAKPOINT - 1}px)`);
    let ticking = false;

    const handler = (e: MediaQueryListEvent) => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          setIsMobile(e.matches);
          ticking = false;
        });
        ticking = true;
      }
    };

    mql.addEventListener('change', handler);
    return () => mql.removeEventListener('change', handler);
  }, []);

  return isMobile;
}
