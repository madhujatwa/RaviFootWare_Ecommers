import axiosClient from "../../../services/axiosClient";

export const loginApi = async (credentials) => {
  const response = await axiosClient.post(
    "/auth/login",
    credentials
  );

  return response.data;
};

export const registerWholesalerApi = async (data) => {
  const response = await axiosClient.post(
    "/wholesalers/register",
    data
  );

  return response.data;
};