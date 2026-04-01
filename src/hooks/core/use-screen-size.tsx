'use client';
import { useState, useCallback } from 'react';
import { isClientSideComponent } from '@/utils/general';
import { useWindowEvents } from './use-window-event';

export const useScreenSize = () => {
  const [screenSize, setScreenSize] = useState(() => {
    if (isClientSideComponent()) {
      return { width: window.innerWidth, height: window.innerHeight };
    }
    return { width: 0, height: 0 };
  });

  const handleResize = useCallback(() => {
    requestAnimationFrame(() => {
      setScreenSize({ width: window.innerWidth, height: window.innerHeight });
    });
  }, []);

  useWindowEvents({
    resize: handleResize,
  });

  return screenSize;
};
