
import axiosClient from "./axiosClient";

// PLACE ORDER
export const placeOrder = async (wholesalerId, orderData) => {
    const response = await axiosClient.post(
        `/orders/wholesaler/${wholesalerId}`,
        orderData
    );

    console.log("PLACE ORDER RESPONSE:", response.data);

    return response.data;
};

// GET WHOLESALER ORDERS
export const getWholesalerOrders = async (wholesalerId) => {
    const response = await axiosClient.get(
        `/orders/wholesaler/${wholesalerId}`
    );

    console.log("WHOLESALER ORDERS:", response.data);

    return response.data;
};

// GET SINGLE ORDER
export const getOrderById = async (orderId) => {
    const response = await axiosClient.get(
        `/orders/${orderId}`
    );

    return response.data;
};

// CANCEL ORDER
export const cancelOrder = async (orderId, wholesalerId) => {
    const response = await axiosClient.put(
        `/orders/${orderId}/cancel/${wholesalerId}`
    );

    return response.data;
};

// ADMIN - GET ALL ORDERS
export const getAllOrders = async () => {
    try {
        const response = await axiosClient.get("/orders");

        console.log("GET ALL ORDERS:", response.data);

        return response.data;
    } catch (error) {
        console.error("GET ALL ORDERS ERROR:", error);
        throw error;
    }
};

// ADMIN - UPDATE ORDER STATUS
export const updateOrderStatus = async (orderId, status) => {
    const response = await axiosClient.put(
        `/orders/${orderId}/status`,
        null,
        {
            params: { status },
        }
    );

    console.log("UPDATE ORDER STATUS:", response.data);

    return response.data;
};

// ADMIN - TOTAL REVENUE
export const getTotalRevenue = async () => {
    const response = await axiosClient.get("/orders/revenue");

    return response.data;
};
