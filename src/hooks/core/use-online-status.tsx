'use client';
import { useWindowEvents } from './use-window-event';
import { useBooleanToggle } from './use-boolean-toggle';

export function useOnlineStatus() {
  const { state, enable, disable } = useBooleanToggle(navigator.onLine);

  useWindowEvents({
    online: () => enable(),
    offline: () => disable(),
  });

  return state;
}
