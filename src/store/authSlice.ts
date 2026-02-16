import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { saveUser } from "../services/storage";

interface AuthState {
  isAuthenticated: boolean;
  user: { name: string } | null;
}

const initialState: AuthState = {
  isAuthenticated: false,
  user: null,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    loginSuccess(state, action: PayloadAction<{ name: string }>) {
      state.isAuthenticated = true;
      state.user = { name: action.payload.name };

      // Persist to AsyncStorage
      saveUser(state.user);
    },
    logout(state) {
      state.isAuthenticated = false;
      state.user = null;

      // Remove from AsyncStorage
      saveUser(null);
    },
    setUser(state, action: PayloadAction<{ name: string }>) {
      state.isAuthenticated = true;
      state.user = action.payload;
    },
  },
});

export const { loginSuccess, logout, setUser } = authSlice.actions;
export default authSlice.reducer;
