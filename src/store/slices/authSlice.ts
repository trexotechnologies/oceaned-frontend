import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import type { AuthResult, User } from "@/types/blog";

interface AuthState {
  user: User | null;
  accessToken: string | null;
  refreshToken: string | null;
  hydrated: boolean;
}

const STORAGE_KEY = "oceaned_auth";

function loadInitial(): AuthState {
  if (typeof window === "undefined") {
    return { user: null, accessToken: null, refreshToken: null, hydrated: false };
  }
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<AuthState>;
      return {
        user: parsed.user ?? null,
        accessToken: parsed.accessToken ?? null,
        refreshToken: parsed.refreshToken ?? null,
        hydrated: true,
      };
    }
  } catch {
    /* ignore */
  }
  return { user: null, accessToken: null, refreshToken: null, hydrated: true };
}

function persist(state: AuthState) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify({
      user: state.user,
      accessToken: state.accessToken,
      refreshToken: state.refreshToken,
    }),
  );
}

const authSlice = createSlice({
  name: "auth",
  initialState: loadInitial(),
  reducers: {
    setCredentials(state, action: PayloadAction<AuthResult>) {
      state.user = action.payload.user;
      state.accessToken = action.payload.accessToken;
      state.refreshToken = action.payload.refreshToken;
      state.hydrated = true;
      persist(state);
    },
    setTokens(
      state,
      action: PayloadAction<{ accessToken: string; refreshToken: string }>,
    ) {
      state.accessToken = action.payload.accessToken;
      state.refreshToken = action.payload.refreshToken;
      persist(state);
    },
    setUser(state, action: PayloadAction<User>) {
      state.user = action.payload;
      persist(state);
    },
    logout(state) {
      state.user = null;
      state.accessToken = null;
      state.refreshToken = null;
      if (typeof window !== "undefined") {
        window.localStorage.removeItem(STORAGE_KEY);
      }
    },
    markHydrated(state) {
      state.hydrated = true;
    },
  },
});

export const { setCredentials, setTokens, setUser, logout, markHydrated } =
  authSlice.actions;
export default authSlice.reducer;
