import axiosClient from "./axiosClient";

const productImageApi = {
  getImagesByProduct: async (productId) => {
    const response = await axiosClient.get(
      `/product-images/product/${productId}`
    );

    return response.data;
  },

  getPrimaryImage: async (productId) => {
    const response = await axiosClient.get(
      `/product-images/product/${productId}/primary`
    );

    return response.data;
  },

  getImageById: async (imageId) => {
    const response = await axiosClient.get(
      `/product-images/${imageId}`
    );

    return response.data;
  },
};

export default productImageApi;