import { create } from "zustand";

import productVariantApi from "../api/productVariantApi";

const useProductVariantStore = create((set) => ({
  variants: [],

  selectedVariant: null,

  loading: false,

  error: null,

  // =========================
  // GET PRODUCT VARIANTS
  // =========================

  fetchVariantsByProduct: async (productId) => {
    set({
      loading: true,
      error: null,
    });

    try {
      const variants =
        await productVariantApi.getVariantsByProduct(
          productId
        );

      set({
        variants,
        loading: false,
      });

      return variants;
    } catch (error) {
      set({
        loading: false,
        error:
          error.response?.data?.message ||
          "Failed to load product variants",
      });

      return [];
    }
  },

  // =========================
  // GET VARIANT BY ID
  // =========================

  fetchVariantById: async (variantId) => {
    set({
      loading: true,
      error: null,
    });

    try {
      const variant =
        await productVariantApi.getVariantById(
          variantId
        );

      set({
        selectedVariant: variant,
        loading: false,
      });

      return variant;
    } catch (error) {
      set({
        loading: false,
        error:
          error.response?.data?.message ||
          "Failed to load variant",
      });

      return null;
    }
  },

  // =========================
  // GET VARIANT BY SKU
  // =========================

  fetchVariantBySku: async (sku) => {
    set({
      loading: true,
      error: null,
    });

    try {
      const variant =
        await productVariantApi.getVariantBySku(sku);

      set({
        selectedVariant: variant,
        loading: false,
      });

      return variant;
    } catch (error) {
      set({
        loading: false,
        error:
          error.response?.data?.message ||
          "Failed to load variant",
      });

      return null;
    }
  },

  // =========================
  // SELECT VARIANT
  // =========================

  setSelectedVariant: (variant) => {
    set({
      selectedVariant: variant,
    });
  },

  // =========================
  // CLEAR
  // =========================

  clearVariants: () => {
    set({
      variants: [],
      selectedVariant: null,
      loading: false,
      error: null,
    });
  },
}));

export default useProductVariantStore;