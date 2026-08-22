import { create } from "zustand";

import productApi from "../api/productApi";


const useProductStore = create((set) => ({

  // ==========================================
  // STATE
  // ==========================================

  products: [],

  selectedProduct: null,

  loading: false,

  error: null,


  // ==========================================
  // GET ALL PRODUCTS
  // ==========================================

  fetchProducts: async () => {

    set({
      loading: true,
      error: null,
    });

    try {

      const data =
        await productApi.getAllProducts();

      set({
        products: data || [],
        loading: false,
      });

      return data;

    } catch (error) {

      console.error(
        "Fetch products error:",
        error
      );

      set({
        products: [],
        loading: false,
        error:
          error.response?.data?.message ||
          "Failed to load products",
      });

      return [];
    }
  },


  // ==========================================
  // GET PRODUCT BY ID
  // ==========================================

  fetchProductById: async (productId) => {

    set({
      loading: true,
      error: null,
    });

    try {

      const data =
        await productApi.getProductById(
          productId
        );

      set({
        selectedProduct: data,
        loading: false,
      });

      return data;

    } catch (error) {

      console.error(
        "Fetch product error:",
        error
      );

      set({
        selectedProduct: null,
        loading: false,
        error:
          error.response?.data?.message ||
          "Failed to load product",
      });

      return null;
    }
  },


  // ==========================================
  // GET PRODUCTS BY CATEGORY ID
  // ==========================================

  fetchProductsByCategory: async (
    categoryId
  ) => {

    set({
      loading: true,
      error: null,
    });

    try {

      const data =
        await productApi.getProductsByCategory(
          categoryId
        );

      set({
        products: data || [],
        loading: false,
      });

      return data;

    } catch (error) {

      console.error(
        "Category products error:",
        error
      );

      set({
        products: [],
        loading: false,
        error:
          error.response?.data?.message ||
          "Failed to load category products",
      });

      return [];
    }
  },


  // ==========================================
  // GET PRODUCTS BY CATEGORY NAME
  // ==========================================

  fetchByCategoryName: async (
    category
  ) => {

    set({
      loading: true,
      error: null,
    });

    try {

      const data =
        await productApi.getProductsByCategoryName(
          category
        );

      set({
        products: data || [],
        loading: false,
      });

      return data;

    } catch (error) {

      console.error(
        "Category name products error:",
        error
      );

      set({
        products: [],
        loading: false,
        error:
          error.response?.data?.message ||
          "Failed to load category products",
      });

      return [];
    }
  },


  // ==========================================
  // SEARCH PRODUCTS
  // ==========================================

  searchProducts: async (
    keyword
  ) => {

    set({
      loading: true,
      error: null,
    });

    try {

      const data =
        await productApi.searchProducts(
          keyword
        );

      set({
        products: data || [],
        loading: false,
      });

      return data;

    } catch (error) {

      console.error(
        "Search products error:",
        error
      );

      set({
        products: [],
        loading: false,
        error:
          error.response?.data?.message ||
          "Failed to search products",
      });

      return [];
    }
  },


  // ==========================================
  // PRODUCT SUGGESTIONS
  // ==========================================

  getSuggestions: async (
    query
  ) => {

    if (!query?.trim()) {
      return [];
    }

    try {

      const data =
        await productApi.getSuggestions(
          query
        );

      return data || [];

    } catch (error) {

      console.error(
        "Product suggestions error:",
        error
      );

      return [];
    }
  },


  // ==========================================
  // GET PRODUCTS BY BRAND
  // ==========================================

  fetchProductsByBrand: async (
    brand
  ) => {

    set({
      loading: true,
      error: null,
    });

    try {

      const data =
        await productApi.getProductsByBrand(
          brand
        );

      set({
        products: data || [],
        loading: false,
      });

      return data;

    } catch (error) {

      console.error(
        "Brand products error:",
        error
      );

      set({
        products: [],
        loading: false,
        error:
          error.response?.data?.message ||
          "Failed to load brand products",
      });

      return [];
    }
  },


  // ==========================================
  // GET PRODUCTS BY GENDER
  // ==========================================

  fetchProductsByGender: async (
    gender
  ) => {

    set({
      loading: true,
      error: null,
    });

    try {

      const data =
        await productApi.getProductsByGender(
          gender
        );

      set({
        products: data || [],
        loading: false,
      });

      return data;

    } catch (error) {

      console.error(
        "Gender products error:",
        error
      );

      set({
        products: [],
        loading: false,
        error:
          error.response?.data?.message ||
          "Failed to load products",
      });

      return [];
    }
  },


  // ==========================================
  // GET PRODUCTS BY PRICE
  // ==========================================

  fetchProductsByPriceRange: async (
    minPrice,
    maxPrice
  ) => {

    set({
      loading: true,
      error: null,
    });

    try {

      const data =
        await productApi.getProductsByPriceRange(
          minPrice,
          maxPrice
        );

      set({
        products: data || [],
        loading: false,
      });

      return data;

    } catch (error) {

      console.error(
        "Price filter error:",
        error
      );

      set({
        products: [],
        loading: false,
        error:
          error.response?.data?.message ||
          "Failed to filter products",
      });

      return [];
    }
  },


  // ==========================================
  // GET AVAILABLE PRODUCTS
  // ==========================================

  fetchAvailableProducts: async () => {

    set({
      loading: true,
      error: null,
    });

    try {

      const data =
        await productApi.getAvailableProducts();

      set({
        products: data || [],
        loading: false,
      });

      return data;

    } catch (error) {

      console.error(
        "Available products error:",
        error
      );

      set({
        products: [],
        loading: false,
        error:
          error.response?.data?.message ||
          "Failed to load available products",
      });

      return [];
    }
  },


  // ==========================================
  // GET PRODUCTS BY SIZE
  // ==========================================

  fetchProductsBySize: async (
    size,
    system
  ) => {

    set({
      loading: true,
      error: null,
    });

    try {

      const data =
        await productApi.getProductsBySize(
          size,
          system
        );

      set({
        products: data || [],
        loading: false,
      });

      return data;

    } catch (error) {

      console.error(
        "Size filter error:",
        error
      );

      set({
        products: [],
        loading: false,
        error:
          error.response?.data?.message ||
          "Failed to filter products",
      });

      return [];
    }
  },


  // ==========================================
  // CLEAR ERROR
  // ==========================================

  clearError: () => {

    set({
      error: null,
    });

  },


  // ==========================================
  // CLEAR SELECTED PRODUCT
  // ==========================================

  clearSelectedProduct: () => {

    set({
      selectedProduct: null,
    });

  },

}));


export default useProductStore;