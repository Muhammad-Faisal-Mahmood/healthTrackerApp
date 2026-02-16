import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { HealthEntry } from "../types/health";

interface HealthState {
  entries: HealthEntry[];
  loading: boolean;
}

const initialState: HealthState = {
  entries: [],
  loading: false,
};

const healthSlice = createSlice({
  name: "health",
  initialState,
  reducers: {
    setEntries(state, action: PayloadAction<HealthEntry[]>) {
      state.entries = action.payload;
    },
    addEntry(state, action: PayloadAction<HealthEntry>) {
      state.entries.unshift(action.payload);
    },
  },
});

export const { addEntry, setEntries } = healthSlice.actions;
export default healthSlice.reducer;
