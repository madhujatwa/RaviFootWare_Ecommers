import axiosClient from "./axiosClient";

const productApi = {

  // ==========================================
  // GET ALL PRODUCTS
  // GET /api/products
  // ==========================================

  getAllProducts: async () => {
    const response = await axiosClient.get("/products");

    return response.data;
  },


  // ==========================================
  // GET PRODUCT BY ID
  // GET /api/products/{productId}
  // ==========================================

  getProductById: async (productId) => {
    const response = await axiosClient.get(
      `/products/${productId}`
    );

    return response.data;
  },

   getProductVariants: async (productId) => {
  const response = await axiosClient.get(
    `/product-variants/product/${productId}`
  );

  return response.data;
},

  // ==========================================
  // GET PRODUCTS BY CATEGORY ID
  // GET /api/products/category/{categoryId}
  // ==========================================

  getProductsByCategory: async (categoryId) => {
    const response = await axiosClient.get(
      `/products/category/${categoryId}`
    );

    return response.data;
  },


  // ==========================================
  // GET PRODUCTS BY CATEGORY NAME
  // GET /api/products/category?category=Men
  // ==========================================

  getProductsByCategoryName: async (category) => {
    const response = await axiosClient.get(
      "/products/category",
      {
        params: {
          category,
        },
      }
    );

    return response.data;
  },


  // ==========================================
  // SEARCH PRODUCTS
  // GET /api/products/search?keyword=shoe
  // ==========================================

  searchProducts: async (keyword) => {
    const response = await axiosClient.get(
      "/products/search",
      {
        params: {
          keyword,
        },
      }
    );

    return response.data;
  },


  // ==========================================
  // PRODUCT SEARCH SUGGESTIONS
  // GET /api/products/suggest?q=shoe
  // ==========================================

  getSuggestions: async (query) => {
    const response = await axiosClient.get(
      "/products/suggest",
      {
        params: {
          q: query,
        },
      }
    );

    return response.data;
  },


  // ==========================================
  // GET PRODUCTS BY BRAND
  // GET /api/products/brand/{brand}
  // ==========================================

  getProductsByBrand: async (brand) => {
    const response = await axiosClient.get(
      `/products/brand/${encodeURIComponent(brand)}`
    );

    return response.data;
  },


  // ==========================================
  // GET PRODUCTS BY GENDER
  // GET /api/products/gender/{gender}
  // ==========================================

  getProductsByGender: async (gender) => {
    const response = await axiosClient.get(
      `/products/gender/${encodeURIComponent(gender)}`
    );

    return response.data;
  },


  // ==========================================
  // GET PRODUCTS BY PRICE RANGE
  // GET /api/products/price?minPrice=500&maxPrice=2000
  // ==========================================

  getProductsByPriceRange: async (
    minPrice,
    maxPrice
  ) => {
    const response = await axiosClient.get(
      "/products/price",
      {
        params: {
          minPrice,
          maxPrice,
        },
      }
    );

    return response.data;
  },


  // ==========================================
  // GET AVAILABLE PRODUCTS
  // GET /api/products/in-stock
  // ==========================================

  getAvailableProducts: async () => {
    const response = await axiosClient.get(
      "/products/in-stock"
    );

    return response.data;
  },
 


  // ==========================================
  // GET PRODUCTS BY SIZE
  // GET /api/products/size?size=8&system=UK
  // ==========================================

  getProductsBySize: async (
    size,
    system
  ) => {
    const response = await axiosClient.get(
      "/products/size",
      {
        params: {
          size,
          system,
        },
      }
    );

    return response.data;
  },

};

export default productApi;