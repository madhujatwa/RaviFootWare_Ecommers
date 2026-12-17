import { create } from "zustand";

const CART_KEY = "bulkCart";

const loadCartFromStorage = () => {
  try {
    const savedCart = localStorage.getItem(CART_KEY);

    if (!savedCart) {
      return [];
    }

    const parsedCart = JSON.parse(savedCart);

    return Array.isArray(parsedCart) ? parsedCart : [];
  } catch (error) {
    console.error("Error loading bulk cart:", error);
    return [];
  }
};

const saveCartToStorage = (cartItems) => {
  try {
    localStorage.setItem(CART_KEY, JSON.stringify(cartItems));
  } catch (error) {
    console.error("Error saving bulk cart:", error);
  }
};

const useCartStore = create((set) => ({
  cartItems: loadCartFromStorage(),

  // ==========================================
  // ADD TO BULK CART
  // ==========================================
  addToCart: (newItem) => {
    set((state) => {
      const existingItem = state.cartItems.find(
        (item) =>
          Number(item.variantId) === Number(newItem.variantId)
      );

      let updatedCart;

      if (existingItem) {
        const newQuantity =
          Number(existingItem.quantity || 0) +
          Number(newItem.quantity || 0);

        const price = Number(
          existingItem.wholesalePrice ||
            existingItem.price ||
            newItem.wholesalePrice ||
            newItem.price ||
            0
        );

        updatedCart = state.cartItems.map((item) => {
          if (
            Number(item.variantId) !==
            Number(newItem.variantId)
          ) {
            return item;
          }

          return {
            ...item,
            quantity: newQuantity,
            wholesalePrice: price,
            price: price,
            totalPrice: price * newQuantity,
          };
        });
      } else {
        const quantity = Number(newItem.quantity || 1);

        const price = Number(
          newItem.wholesalePrice ||
            newItem.price ||
            0
        );

        const item = {
          ...newItem,
          quantity,
          wholesalePrice: price,
          price: price,
          totalPrice: price * quantity,
        };

        updatedCart = [
          ...state.cartItems,
          item,
        ];
      }

      saveCartToStorage(updatedCart);

      return {
        cartItems: updatedCart,
      };
    });
  },

  // ==========================================
  // UPDATE QUANTITY
  // ==========================================
  updateQuantity: (variantId, quantity) => {
    set((state) => {
      const updatedCart = state.cartItems.map((item) => {
        if (
          Number(item.variantId) !== Number(variantId)
        ) {
          return item;
        }

        const newQuantity = Number(quantity);

        const price = Number(
          item.wholesalePrice ||
            item.price ||
            0
        );

        return {
          ...item,
          quantity: newQuantity,
          totalPrice: price * newQuantity,
        };
      });

      saveCartToStorage(updatedCart);

      return {
        cartItems: updatedCart,
      };
    });
  },

  // ==========================================
  // REMOVE ITEM
  // ==========================================
  removeFromCart: (variantId) => {
    set((state) => {
      const updatedCart = state.cartItems.filter(
        (item) =>
          Number(item.variantId) !== Number(variantId)
      );

      saveCartToStorage(updatedCart);

      return {
        cartItems: updatedCart,
      };
    });
  },

  // ==========================================
  // CLEAR CART
  // ==========================================
  clearCart: () => {
    localStorage.removeItem(CART_KEY);

    set({
      cartItems: [],
    });
  },

  // ==========================================
  // TOTAL QUANTITY
  // ==========================================
  getTotalQuantity: () => {
    const cartItems = loadCartFromStorage();

    return cartItems.reduce(
      (total, item) =>
        total + Number(item.quantity || 0),
      0
    );
  },

  // ==========================================
  // TOTAL AMOUNT
  // ==========================================
  getTotalAmount: () => {
    const cartItems = loadCartFromStorage();

    return cartItems.reduce(
      (total, item) =>
        total +
        Number(
          item.wholesalePrice ||
            item.price ||
            0
        ) *
          Number(item.quantity || 0),
      0
    );
  },
}));

export default useCartStore;