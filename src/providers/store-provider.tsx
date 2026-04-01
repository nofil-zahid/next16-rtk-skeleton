'use client';
import { Provider } from 'react-redux';
import { ReactComponentChildren } from '@/types/component';
import { rtk } from '@/lib/redux/store';

export default function ReduxStoreProvider({ children }: ReactComponentChildren) {
  const store = rtk.getStore();
  return <Provider store={store}>{children}</Provider>;
}
