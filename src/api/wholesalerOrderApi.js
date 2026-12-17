
import axiosClient from "./axiosClient";

const wholesalerOrderApi = {
  placeOrder: async (wholesalerId, orderData) => {
    const response = await axiosClient.post(
      `/orders/wholesaler/${wholesalerId}`,
      orderData
    );
    return response.data;
  },

  getMyOrders: async (wholesalerId) => {
    const response = await axiosClient.get(
      `/orders/wholesaler/${wholesalerId}`
    );
    return response.data;
  },

  getOrderById: async (orderId) => {
    const response = await axiosClient.get(`/orders/${orderId}`);
    return response.data;
  },

  cancelOrder: async (orderId, wholesalerId) => {
    const response = await axiosClient.put(
      `/orders/${orderId}/cancel/${wholesalerId}`
    );
    return response.data;
  },
};

export default wholesalerOrderApi;
