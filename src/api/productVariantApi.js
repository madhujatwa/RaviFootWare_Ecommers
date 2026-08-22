import axiosClient from "./axiosClient";

const productVariantApi = {
  // Get all variants of a product
  getVariantsByProduct: async (productId) => {
    const response = await axiosClient.get(
      `/product-variants/product/${productId}`
    );

    return response.data;
  },

  // Get variant by ID
  getVariantById: async (variantId) => {
    const response = await axiosClient.get(
      `/product-variants/${variantId}`
    );

    return response.data;
  },

  // Get variant by SKU
  getVariantBySku: async (sku) => {
    const response = await axiosClient.get(
      `/product-variants/sku/${sku}`
    );

    return response.data;
  },
};

export default productVariantApi;