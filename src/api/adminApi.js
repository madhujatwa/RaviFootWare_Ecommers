import axios from "axios";

const API_BASE_URL = "http://localhost:8080/api";

const adminApi = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

// ==========================================
// REQUEST INTERCEPTOR
// ==========================================

adminApi.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("accessToken");

    console.log("========== API REQUEST ==========");
    console.log("METHOD:", config.method?.toUpperCase());
    console.log("URL:", config.url);
    console.log(
      "FULL URL:",
      `${config.baseURL}${config.url}`
    );
    console.log("TOKEN EXISTS:", !!token);
    console.log("TOKEN LENGTH:", token?.length);

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    console.log(
      "AUTH HEADER EXISTS:",
      !!config.headers.Authorization
    );

    console.log("=================================");

    return config;
  },
  (error) => {
    console.error("========== REQUEST ERROR ==========");
    console.error(error);
    console.error("===================================");

    return Promise.reject(error);
  }
);

// ==========================================
// RESPONSE INTERCEPTOR
// ==========================================

adminApi.interceptors.response.use(
  (response) => {
    console.log("========== API RESPONSE ==========");
    console.log("STATUS:", response.status);
    console.log("URL:", response.config.url);
    console.log("RESPONSE DATA:", response.data);
    console.log("==================================");

    return response;
  },
  (error) => {
    console.error(
      "========== API RESPONSE ERROR =========="
    );

    console.error(
      "STATUS:",
      error.response?.status
    );

    console.error(
      "DATA:",
      error.response?.data
    );

    console.error(
      "URL:",
      error.config?.url
    );

    console.error(
      "METHOD:",
      error.config?.method?.toUpperCase()
    );

    console.error(
      "AUTH HEADER EXISTS:",
      !!error.config?.headers?.Authorization
    );

    console.error(
      "========================================"
    );

    return Promise.reject(error);
  }
);

// ==========================================
// DISTRIBUTOR
// ==========================================

export const registerDistributor = (distributorData) => {
  return adminApi.post(
    "/distributors/register",
    distributorData
  );
};

// ==========================================
// PRODUCTS
// ==========================================

export const getProducts = () => {
  return adminApi.get("/products");
};

export const getProductById = (id) => {
  return adminApi.get(`/products/${id}`);
};

// IMPORTANT:
// Return FULL Axios response
export const createProduct = async (productData) => {
  const response = await adminApi.post("/products", productData);

  console.log("========== CREATE PRODUCT ==========");
  console.log("STATUS:", response.status);
  console.log("DATA:", response.data);

  console.log(
    "DATA JSON:",
    JSON.stringify(response.data, null, 2)
  );

  console.log(
    "DATA KEYS:",
    Object.keys(response.data || {})
  );

  console.log("PRODUCT ID:", response.data?.id);
  console.log("PRODUCT ID 2:", response.data?.productId);

  console.log("====================================");

  return response;
};

export const updateProduct = (id, productData) => {
  return adminApi.put(
    `/products/${id}`,
    productData
  );
};

export const deleteProduct = (id) => {
  return adminApi.delete(`/products/${id}`);
};

export const getProductsByCategory = (categoryId) => {
  return adminApi.get(
    `/products/category/${categoryId}`
  );
};

export const searchProducts = (keyword) => {
  return adminApi.get("/products/search", {
    params: {
      keyword,
    },
  });
};
// ==========================================
// PRODUCT IMAGES
// ==========================================

export const uploadProductImage = async (
  productId,
  image,
  isPrimary = true
) => {
  const formData = new FormData();

  formData.append("productId", String(productId));
  formData.append("isPrimary", String(isPrimary));
  formData.append("file", image);

  console.log("========== UPLOAD PRODUCT IMAGE ==========");
  console.log("PRODUCT ID:", productId);
  console.log("IMAGE NAME:", image?.name);
  console.log("IMAGE TYPE:", image?.type);
  console.log("IMAGE SIZE:", image?.size);

  const response = await adminApi.post(
    "/product-images/upload",
    formData,
    {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    }
  );

  console.log("IMAGE UPLOAD STATUS:", response.status);
  console.log("IMAGE UPLOAD RESPONSE`:", response.data);
  console.log("IMAGE URL:", response.data?.imageUrl);

  return response;
};

export const getProductsByBrand = (brand) => {
  return adminApi.get(
    `/products/brand/${encodeURIComponent(brand)}`
  );
};

export const getProductsByGender = (gender) => {
  return adminApi.get(
    `/products/gender/${encodeURIComponent(gender)}`
  );
};

// ==========================================
// USERS
// ==========================================

export const getUsers = async () => {
  try {
    console.log("========== GET USERS START ==========");

    const response = await adminApi.get("/users");

    console.log("STATUS:", response.status);
    console.log("URL:", response.config.url);
    console.log(
      "FULL URL:",
      `${response.config.baseURL}${response.config.url}`
    );
    console.log("RESPONSE DATA:", response.data);

    console.log(
      "========== GET USERS SUCCESS =========="
    );

    return response;
  } catch (error) {
    console.error("========== GET USERS ERROR ==========");

    console.error(
      "STATUS:",
      error.response?.status
    );

    console.error(
      "DATA:",
      error.response?.data
    );

    console.error(
      "URL:",
      error.config?.url
    );

    console.error(
      "AUTH HEADER EXISTS:",
      !!error.config?.headers?.Authorization
    );

    console.error(
      "======================================"
    );

    throw error;
  }
};

export const getUserById = (id) => {
  return adminApi.get(`/users/${id}`);
};

export const getUsersByRole = (role) => {
  return adminApi.get(`/users/role/${role}`);
};

// ==========================================
// WHOLESALERS
// ==========================================

export const getWholesalers = () => {
  return adminApi.get("/wholesalers");
};

// ==========================================
// CATEGORIES
// ==========================================

export const getCategories = () => {
  return adminApi.get("/categories");
};

// ==========================================
// PRODUCT VARIANTS
// ==========================================

export const getProductVariants = (productId) => {
  return adminApi.get(
    `/product-variants/product/${productId}`
  );
};

export const getVariantById = (variantId) => {
  return adminApi.get(
    `/product-variants/${variantId}`
  );
};

// IMPORTANT:
// Return FULL Axios response
export const createProductVariant = async (
  variantData
) => {
  const response = await adminApi.post(
    "/product-variants",
    variantData
  );

  console.log("========== CREATE VARIANT ==========");
  console.log("STATUS:", response.status);
  console.log("DATA:", response.data);
  console.log("=====================================");

  return response;
};

export const updateProductVariant = (
  variantId,
  variantData
) => {
  return adminApi.put(
    `/product-variants/${variantId}`,
    variantData
  );
};

export const deleteProductVariant = (variantId) => {
  return adminApi.delete(
    `/product-variants/${variantId}`
  );
};

export const updateVariantStock = (
  variantId,
  stockQuantity
) => {
  return adminApi.patch(
    `/product-variants/${variantId}/stock`,
    null,
    {
      params: {
        stockQuantity,
      },
    }
  );
};
// ==========================================
// ORDERS
// ==========================================

// Get all orders of logged-in wholesaler
export const getWholesalerOrders = (wholesalerId) => {
  return adminApi.get(`/orders/wholesaler/${wholesalerId}`);
};

// Get single order details
export const getOrderById = (orderId) => {
  return adminApi.get(`/orders/${orderId}`);
};

// Cancel wholesaler order
export const cancelOrder = (orderId, wholesalerId) => {
  return adminApi.put(
    `/orders/${orderId}/cancel/${wholesalerId}`
  );
};
// ==========================================
// DEFAULT EXPORT
// ==========================================

export default adminApi;