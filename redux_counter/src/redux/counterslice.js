import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  value: 0,
};

const counterSlice = createSlice({
  name: "counter",
  initialState,
  reducers: {
    // 1. Increment reducer
    increment: (state) => {
      state.value += 1;
    },
    // 2. Decrement reducer
    decrement: (state) => {
      state.value -= 1;
    },
    // 3. Reset reducer
    reset: (state) => {
      state.value = 0;
    },
  },
});

export const { increment, decrement, reset } = counterSlice.actions;
export default counterSlice.reducer;