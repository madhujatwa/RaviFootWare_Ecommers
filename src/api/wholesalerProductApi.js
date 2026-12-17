import axiosClient from "./axiosClient";

const wholesalerProductApi = {

  // All products from Admin/Distributor catalog
  getAvailableProducts: async (wholesalerId) => {
    const response = await axiosClient.get(
      `/wholesaler/products/available/${wholesalerId}`
    );

    return response.data;
  },

  // Products already added by this wholesaler
  getMyProducts: async (wholesalerId) => {
    const response = await axiosClient.get(
      `/wholesaler/products/my/${wholesalerId}`
    );

    return response.data;
  },

  // Add product to wholesaler's list
  addProduct: async (wholesalerId, productId) => {
    const response = await axiosClient.post(
      `/wholesaler/products/${wholesalerId}/${productId}`
    );

    return response.data;
  },

  // Remove product from wholesaler's list
  removeProduct: async (wholesalerId, productId) => {
    const response = await axiosClient.delete(
      `/wholesaler/products/${wholesalerId}/${productId}`
    );

    return response.data;
  },

};

export default wholesalerProductApi;