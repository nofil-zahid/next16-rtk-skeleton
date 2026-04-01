import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { CounterState, initialCounterState as initialState } from './initial-state';

export const getCounterSlice = (sliceName: string) => {
  const slice = createSlice({
    name: sliceName,
    initialState,
    reducers: {
      increment: (state) => {
        state.value += 1;
      },
      decrement: (state) => {
        state.value -= 1;
      },
      incrementByAmount: (state, action: PayloadAction<CounterState['value']>) => {
        state.value += action.payload;
      },
    },
  });

  return slice;
};
