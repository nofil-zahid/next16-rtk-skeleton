import { CaseReducer, PayloadAction } from '@reduxjs/toolkit';

export type ReduxSliceReducer<T> = Record<string, CaseReducer<T, PayloadAction<T>>>;
