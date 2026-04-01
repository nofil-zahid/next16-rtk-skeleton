import { getCounterSlice } from './slice';

const counterSlice = getCounterSlice('counterw');

export const { increment, decrement, incrementByAmount } = counterSlice.actions;
export { counterSlice as slice };
