import { combineSlices, configureStore } from '@reduxjs/toolkit';
import { reduxSlices } from './slices';
import { apiInstances } from './query';
import { ReduxToolKit } from '@/helpers/redux/rtk';

const querySlices = Object.values(apiInstances);

const rootReducer = combineSlices(...reduxSlices, ...querySlices);

const makeStore = () =>
  configureStore({
    reducer: rootReducer,
    middleware: (getDefaultMiddleware) =>
      getDefaultMiddleware().concat(...querySlices.map((api) => api.middleware)),
  });

export const rtk = new ReduxToolKit(makeStore);

export type AppStore = ReturnType<typeof makeStore>;
export type RootState = ReturnType<AppStore['getState']>;
export type AppDispatch = AppStore['dispatch'];
export type TMakeStore = () => AppStore;
