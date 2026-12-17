import axios from "axios";

const cartApi = axios.create({
  baseURL: "http://localhost:8080/api",
});

cartApi.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

// Get cart
export const getCart = () => {
  return cartApi.get("/wholesaler/cart");
};

// Add item
export const addToCart = (data) => {
  return cartApi.post("/wholesaler/cart/add", data);
};

// Update quantity
export const updateCartItem = (itemId, data) => {
  return cartApi.put(
    `/wholesaler/cart/update/${itemId}`,
    data
  );
};

// Remove item
export const removeCartItem = (itemId) => {
  return cartApi.delete(
    `/wholesaler/cart/remove/${itemId}`
  );
};