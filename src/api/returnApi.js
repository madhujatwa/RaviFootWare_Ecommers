
import axiosClient from "./axiosClient";

const returnApi = {
  createReturn: (wholesalerId, payload) =>
    axiosClient.post(`/returns/wholesaler/${wholesalerId}`, payload),

  getWholesalerReturns: (wholesalerId) =>
    axiosClient.get(`/returns/wholesaler/${wholesalerId}`),

  getAllReturns: () =>
    axiosClient.get("/returns"),

  getReturnById: (returnId) =>
    axiosClient.get(`/returns/${returnId}`),

  updateReturnStatus: (returnId, status, adminNote = "") =>
    axiosClient.put(`/returns/${returnId}/status`, null, {
      params: { status, adminNote },
    }),
};

export default returnApi;
