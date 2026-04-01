'use client';
import { WindowEventHandlerMap } from '@/types/hooks';
import { useEffect } from 'react';

export const useWindowEvents = (handlers: WindowEventHandlerMap) => {
  useEffect(() => {
    const entries = Object.entries(handlers) as [keyof WindowEventMap, EventListener][];

    entries.forEach(([eventName, handler]) => {
      window.addEventListener(eventName, handler);
    });

    return () => {
      entries.forEach(([eventName, handler]) => {
        window.removeEventListener(eventName, handler);
      });
    };
  }, [handlers]);
};
