import axiosClient from "./axiosClient";

const categoryApi = {
  getAllCategories: async () => {
    const response = await axiosClient.get("/categories");
    return response.data;
  },

  getCategoryById: async (categoryId) => {
    const response = await axiosClient.get(
      `/categories/${categoryId}`
    );

    return response.data;
  },

  searchCategories: async (keyword) => {
    const response = await axiosClient.get(
      "/categories/search",
      {
        params: {
          keyword,
        },
      }
    );

    return response.data;
  },
};

export default categoryApi;