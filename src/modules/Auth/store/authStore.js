import { create } from "zustand";
import { AUTH_STORAGE_KEY } from "../constants/authConstants";

const getStoredAuth = () => {
  try {
    const storedAuth =
      localStorage.getItem(AUTH_STORAGE_KEY);

    if (!storedAuth) {
      return null;
    }

    return JSON.parse(storedAuth);
  } catch (error) {
    console.error("Invalid stored authentication data");

    localStorage.removeItem(AUTH_STORAGE_KEY);

    return null;
  }
};

const storedAuth = getStoredAuth();

const useAuthStore = create((set) => ({
  auth: storedAuth,

  isAuthenticated: Boolean(
    storedAuth?.accessToken
  ),

  login: (authData) => {
    localStorage.setItem(
      AUTH_STORAGE_KEY,
      JSON.stringify(authData)
    );

    set({
      auth: authData,
      isAuthenticated: true,
    });
  },

  logout: () => {
    localStorage.removeItem(AUTH_STORAGE_KEY);

    set({
      auth: null,
      isAuthenticated: false,
    });
  },
}));

export default useAuthStore;