import { create } from "zustand";

import productApi from "../api/productApi";

const useSearchStore = create((set) => ({
  query: "",
  results: [],
  suggestions: [],

  loading: false,
  suggestionLoading: false,
  error: null,

  searchProducts: async (keyword) => {
    const value = keyword.trim();

    if (!value) {
      set({
        query: "",
        results: [],
        error: null,
      });

      return;
    }

    set({
      query: value,
      loading: true,
      error: null,
    });

    try {
      const results =
        await productApi.searchProducts(value);

      set({
        results: results || [],
        loading: false,
      });

      return results;
    } catch (error) {
      set({
        results: [],
        loading: false,
        error:
          error.response?.data?.message ||
          "Unable to search products",
      });

      return [];
    }
  },

  getSuggestions: async (query) => {
    const value = query.trim();

    if (!value) {
      set({
        suggestions: [],
      });

      return;
    }

    set({
      suggestionLoading: true,
    });

    try {
      const suggestions =
        await productApi.getSuggestions(value);

      set({
        suggestions: suggestions || [],
        suggestionLoading: false,
      });

      return suggestions;
    } catch {
      set({
        suggestions: [],
        suggestionLoading: false,
      });
    }
  },

  clearSearch: () => {
    set({
      query: "",
      results: [],
      suggestions: [],
      error: null,
    });
  },
}));

export default useSearchStore;