import axiosClient from "./axiosClient";

const wishlistApi = {

    // ==========================================
    // ADD PRODUCT TO WISHLIST
    // POST /api/wishlist/{userId}/{productId}
    // ==========================================
    addToWishlist: async (userId, productId) => {

        const response = await axiosClient.post(
            `/wishlist/${userId}/${productId}`
        );

        return response.data;
    },


    // ==========================================
    // GET USER WISHLIST
    // GET /api/wishlist/{userId}
    // ==========================================
    getWishlist: async (userId) => {

        const response = await axiosClient.get(
            `/wishlist/${userId}`
        );

        return response.data;
    },


    // ==========================================
    // REMOVE PRODUCT FROM WISHLIST
    // DELETE /api/wishlist/{userId}/{productId}
    // ==========================================
    removeFromWishlist: async (userId, productId) => {

        const response = await axiosClient.delete(
            `/wishlist/${userId}/${productId}`
        );

        return response.data;
    },


    // ==========================================
    // CHECK PRODUCT IN WISHLIST
    // GET /api/wishlist/{userId}/check/{productId}
    // ==========================================
    checkWishlist: async (userId, productId) => {

        const response = await axiosClient.get(
            `/wishlist/${userId}/check/${productId}`
        );

        return response.data;
    },

};

export default wishlistApi;