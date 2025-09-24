import { create } from "zustand";
import { jwtDecode } from "jwt-decode";
import { publicFetchClient } from "../api/instance";

type Session = {
  userId: string;
  email: string;
  exp: number;
  iat: number;
};

type SessionStore = {
  token: string | null;
  session: Session | null;
  login: (token: string) => void;
  logout: () => void;
  refreshToken: () => Promise<string | null>;
};

const TOKEN_KEY = "token";

let refreshTokenPromise: Promise<string | null> | null = null;

export const useSession = create<SessionStore>((set, get) => ({
  token: localStorage.getItem(TOKEN_KEY),
  session: (() => {
    const t = localStorage.getItem(TOKEN_KEY);
    return t ? jwtDecode<Session>(t) : null;
  })(),

  login: (token) => {
    localStorage.setItem(TOKEN_KEY, token);
    set({ token, session: jwtDecode<Session>(token) });
  },

  logout: () => {
    localStorage.removeItem(TOKEN_KEY);
    set({ token: null, session: null });
  },

  refreshToken: async () => {
    const { token, login, logout } = get();

    if (!token) return null;

    const currentSession = jwtDecode<Session>(token);

    if (currentSession.exp < Date.now() / 1000) {
      if (!refreshTokenPromise) {
        refreshTokenPromise = publicFetchClient
          .POST("/auth/refresh")
          .then((r) => r.data?.accessToken ?? null)
          .then((newToken) => {
            if (newToken) {
              login(newToken);
              return newToken;
            } else {
              logout();
              return null;
            }
          })
          .finally(() => {
            refreshTokenPromise = null;
          });
      }

      return await refreshTokenPromise;
    }

    return token;
  },
}));
