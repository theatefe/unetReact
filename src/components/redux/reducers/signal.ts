import { createSlice } from "@reduxjs/toolkit";

// initial state
const initialState = {
  signal: {
    count: null,
    isUpdate: false,
  },
};

// ==============================|| SLICE - SIGNALR ||============================== //

const signalSlice = createSlice({
  name: "signalR",
  initialState,
  reducers: {
    setSignal(state, action) {
      state.signal.count = action.payload;
      state.signal.isUpdate = true;
    },
    resetSignal(state) {
      state.signal.count = null;
      state.signal.isUpdate = false;
    },
    setIsUpdate(state, action) {
      state.signal.isUpdate = action.payload;
    },
  },
});

export default signalSlice.reducer;

export const { setSignal, resetSignal, setIsUpdate } = signalSlice.actions;
export const selectSignal = (state) => state.signalR.signal;
