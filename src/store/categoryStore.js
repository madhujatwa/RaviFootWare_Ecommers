import { create } from "zustand";

import categoryApi from "../api/categoryApi";

const useCategoryStore = create((set) => ({
  categories: [],

  selectedCategory: null,

  loading: false,

  error: null,

  fetchCategories: async () => {
    set({
      loading: true,
      error: null,
    });

    try {
      const categories =
        await categoryApi.getAllCategories();

      set({
        categories,
        loading: false,
      });
    } catch (error) {
      set({
        loading: false,
        error:
          error.response?.data?.message ||
          "Failed to load categories",
      });
    }
  },

  fetchCategoryById: async (categoryId) => {
    set({
      loading: true,
      error: null,
    });

    try {
      const category =
        await categoryApi.getCategoryById(categoryId);

      set({
        selectedCategory: category,
        loading: false,
      });

      return category;
    } catch (error) {
      set({
        loading: false,
        error:
          error.response?.data?.message ||
          "Failed to load category",
      });

      return null;
    }
  },

  searchCategories: async (keyword) => {
    set({
      loading: true,
      error: null,
    });

    try {
      const categories =
        await categoryApi.searchCategories(keyword);

      set({
        categories,
        loading: false,
      });
    } catch (error) {
      set({
        loading: false,
        error:
          error.response?.data?.message ||
          "Category search failed",
      });
    }
  },

  clearCategories: () => {
    set({
      categories: [],
      selectedCategory: null,
      error: null,
    });
  },
}));

export default useCategoryStore;