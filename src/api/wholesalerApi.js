const BASE_URL = "http://localhost:8080/api";

const getToken = () => {
  return localStorage.getItem("accessToken");
};

const request = async (url, options = {}) => {
  const token = getToken();

  const response = await fetch(`${BASE_URL}${url}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",

      ...(token && {
        Authorization: `Bearer ${token}`,
      }),

      ...options.headers,
    },
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(errorText || `API Error: ${response.status}`);
  }

  return response.json();
};


// ==========================================
// WHOLESALER
// ==========================================

// Register Wholesaler
export const registerWholesaler = async (wholesalerData) => {
  return request("/wholesalers/register", {
    method: "POST",
    body: JSON.stringify(wholesalerData),
  });
};


// Get wholesaler by ID
export const getWholesalerById = async (id) => {
  return request(`/wholesalers/${id}`);
};


// Get wholesaler by email
export const getWholesalerByEmail = async (email) => {
  return request(
    `/wholesalers/email/${encodeURIComponent(email)}`
  );
};


// Get wholesaler by GSTIN
export const getWholesalerByGstin = async (gstin) => {
  return request(
    `/wholesalers/gstin/${encodeURIComponent(gstin)}`
  );
};


// Update wholesaler
export const updateWholesaler = async (id, wholesalerData) => {
  return request(`/wholesalers/${id}`, {
    method: "PUT",
    body: JSON.stringify(wholesalerData),
  });
};


// ==========================================
// PRODUCTS
// ==========================================

// Get all products
export const getAllProducts = async () => {
  return request("/products");
};


// Get available products
export const getAvailableProducts = async () => {
  return request("/products/in-stock");
};


// Get product by ID
export const getProductById = async (productId) => {
  return request(`/products/${productId}`);
};


// Search products
export const searchProducts = async (keyword) => {
  return request(
    `/products/search?keyword=${encodeURIComponent(keyword)}`
  );
};


// Products by category
export const getProductsByCategory = async (categoryId) => {
  return request(`/products/category/${categoryId}`);
};


// Products by category name
export const getProductsByCategoryName = async (category) => {
  return request(
    `/products/category?category=${encodeURIComponent(category)}`
  );
};


// Products by brand
export const getProductsByBrand = async (brand) => {
  return request(
    `/products/brand/${encodeURIComponent(brand)}`
  );
};


// Products by gender
export const getProductsByGender = async (gender) => {
  return request(
    `/products/gender/${encodeURIComponent(gender)}`
  );
};


// Products by price
export const getProductsByPrice = async (
  minPrice,
  maxPrice
) => {
  return request(
    `/products/price?minPrice=${minPrice}&maxPrice=${maxPrice}`
  );
};


// ==========================================
// CATEGORY
// ==========================================

export const getAllCategories = async () => {
  return request("/categories");
};


// Search category
export const searchCategories = async (keyword) => {
  return request(
    `/categories/search?keyword=${encodeURIComponent(keyword)}`
  );
};