
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import {
    getWholesalerOrders,
    cancelOrder,
} from "../../api/orderApi";


const OrderHistory = () => {

    const navigate = useNavigate();

    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const [cancellingOrderId, setCancellingOrderId] =
        useState(null);

    const wholesalerId =
        localStorage.getItem("userId");


    // ==========================================
    // LOAD ORDERS
    // ==========================================

    useEffect(() => {

        const loadOrders = async () => {

            if (!wholesalerId) {

                setError(
                    "Wholesaler information not found. Please login again."
                );

                setLoading(false);

                return;
            }

            try {

                setLoading(true);
                setError("");

                console.log(
                    "Loading orders for wholesaler:",
                    wholesalerId
                );

                const data =
                    await getWholesalerOrders(
                        wholesalerId
                    );

                console.log(
                    "ORDER HISTORY DATA:",
                    data
                );

                setOrders(
                    Array.isArray(data)
                        ? data
                        : []
                );

            } catch (error) {

                console.error(
                    "GET ORDER HISTORY ERROR:",
                    error
                );

                setError(
                    error.response?.data?.message ||
                    "Unable to load order history."
                );

            } finally {

                setLoading(false);
            }
        };


        loadOrders();

    }, [wholesalerId]);


    // ==========================================
    // CANCEL ORDER
    // ==========================================

    const handleCancelOrder = async (
        orderId
    ) => {

        const confirmCancel =
            window.confirm(
                "Are you sure you want to cancel this order?"
            );

        if (!confirmCancel) {
            return;
        }


        try {

            setCancellingOrderId(orderId);

            const updatedOrder =
                await cancelOrder(
                    orderId,
                    wholesalerId
                );

            console.log(
                "CANCELLED ORDER:",
                updatedOrder
            );


            // Update only cancelled order
            setOrders((previousOrders) =>
                previousOrders.map((order) =>
                    order.id === orderId
                        ? updatedOrder
                        : order
                )
            );


            alert(
                "Order cancelled successfully"
            );

        } catch (error) {

            console.error(
                "CANCEL ORDER ERROR:",
                error
            );

            alert(
                error.response?.data?.message ||
                "Unable to cancel order."
            );

        } finally {

            setCancellingOrderId(null);
        }
    };


    // ==========================================
    // LOADING
    // ==========================================

    if (loading) {

        return (
            <div className="min-h-screen bg-gray-50 p-6">

                <div className="max-w-6xl mx-auto">

                    <h1 className="text-3xl font-bold mb-6">
                        Order History
                    </h1>

                    <div className="bg-white rounded-xl shadow p-8 text-center">

                        <p className="text-gray-500">
                            Loading your orders...
                        </p>

                    </div>

                </div>

            </div>
        );
    }


    // ==========================================
    // ERROR
    // ==========================================

    if (error) {

        return (
            <div className="min-h-screen bg-gray-50 p-6">

                <div className="max-w-6xl mx-auto">

                    <h1 className="text-3xl font-bold mb-6">
                        Order History
                    </h1>

                    <div className="bg-white rounded-xl shadow p-8 text-center">

                        <p className="text-red-500 mb-4">
                            {error}
                        </p>

                        <button
                            onClick={() =>
                                window.location.reload()
                            }
                            className="bg-black text-white px-5 py-2 rounded-lg"
                        >
                            Try Again
                        </button>

                    </div>

                </div>

            </div>
        );
    }


    // ==========================================
    // NO ORDERS
    // ==========================================

    if (orders.length === 0) {

        return (
            <div className="min-h-screen bg-gray-50 p-6">

                <div className="max-w-6xl mx-auto">

                    <div className="flex justify-between items-center mb-6">

                        <h1 className="text-3xl font-bold">
                            Order History
                        </h1>

                    </div>


                    <div className="bg-white rounded-xl shadow p-10 text-center">

                        <div className="text-5xl mb-4">
                            📦
                        </div>

                        <h2 className="text-xl font-semibold mb-2">
                            No Orders Yet
                        </h2>

                        <p className="text-gray-500 mb-6">
                            You have not placed any orders yet.
                        </p>

                        <button
                            onClick={() =>
                                navigate("/wholesaler/products")
                            }
                            className="bg-orange-500 text-white px-6 py-3 rounded-lg hover:bg-orange-600"
                        >
                            Browse Products
                        </button>

                    </div>

                </div>

            </div>
        );
    }


    // ==========================================
    // ORDER HISTORY UI
    // ==========================================

    return (

        <div className="min-h-screen bg-gray-50 p-6">

            <div className="max-w-6xl mx-auto">

                {/* HEADER */}

                <div className="flex justify-between items-center mb-6">

                    <div>

                        <h1 className="text-3xl font-bold">
                            Order History
                        </h1>

                        <p className="text-gray-500 mt-1">
                            View and manage your orders
                        </p>

                    </div>

                    <div className="text-sm text-gray-500">
                        {orders.length}{" "}
                        {orders.length === 1
                            ? "Order"
                            : "Orders"}
                    </div>

                </div>


                {/* ORDERS */}

                <div className="space-y-5">

                    {orders.map((order) => (

                        <div
                            key={order.id}
                            className="bg-white rounded-xl shadow-sm border p-6"
                        >

                            {/* TOP SECTION */}

                            <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-4 mb-5">

                                <div>

                                    <h2 className="text-lg font-bold">
                                        Order #{order.orderNumber}
                                    </h2>

                                    <p className="text-sm text-gray-500 mt-1">

                                        Ordered on{" "}

                                        {order.orderedAt
                                            ? new Date(
                                                order.orderedAt
                                            ).toLocaleDateString(
                                                "en-IN",
                                                {
                                                    day: "2-digit",
                                                    month: "short",
                                                    year: "numeric",
                                                }
                                            )
                                            : "N/A"}

                                    </p>

                                </div>


                                {/* STATUS */}

                                <OrderStatusBadge
                                    status={order.status}
                                />

                            </div>


                            {/* ORDER ITEMS */}

                            <div className="border-t border-b py-4">

                                <div className="space-y-4">

                                    {order.items?.map(
                                        (item) => (

                                            <div
                                                key={item.id}
                                                className="flex justify-between items-center gap-4"
                                            >

                                                <div>

                                                    <h3 className="font-semibold text-gray-800">
                                                        {item.productName ||
                                                            "Product"}
                                                    </h3>

                                                    <div className="text-sm text-gray-500 mt-1 space-x-3">

                                                        {item.color && (
                                                            <span>
                                                                Color:{" "}
                                                                {item.color}
                                                            </span>
                                                        )}

                                                        {item.size && (
                                                            <span>
                                                                Size:{" "}
                                                                {item.size}{" "}
                                                                {item.sizeSystem ||
                                                                    ""}
                                                            </span>
                                                        )}

                                                        <span>
                                                            Qty:{" "}
                                                            {item.quantity}
                                                        </span>

                                                    </div>

                                                    {item.sku && (
                                                        <p className="text-xs text-gray-400 mt-1">
                                                            SKU:{" "}
                                                            {item.sku}
                                                        </p>
                                                    )}

                                                </div>


                                                <div className="font-semibold whitespace-nowrap">

                                                    ₹
                                                    {item.subtotal ??
                                                        (
                                                            item.price *
                                                            item.quantity
                                                        )}

                                                </div>

                                            </div>

                                        )
                                    )}

                                </div>

                            </div>


                            {/* BOTTOM SECTION */}

                            <div className="flex flex-col md:flex-row md:justify-between gap-4 mt-5">

                                <div>

                                    <p className="text-sm text-gray-500">
                                        Delivery Address
                                    </p>

                                    <p className="font-medium mt-1">
                                        {order.deliveryAddress ||
                                            "N/A"}
                                    </p>

                                </div>


                                <div className="text-left md:text-right">

                                    <p className="text-sm text-gray-500">
                                        Total Amount
                                    </p>

                                    <p className="text-xl font-bold mt-1">
                                        ₹
                                        {order.finalAmount ??
                                            order.totalAmount ??
                                            0}
                                    </p>

                                </div>

                            </div>


                            {/* ACTIONS */}

                            <div className="flex flex-wrap gap-3 mt-5">

                                {/* VIEW DETAILS */}

                                <button
                                    onClick={() =>
                                        navigate(
                                            `/wholesaler/orders/${order.id}`
                                        )
                                    }
                                    className="px-5 py-2.5 rounded-lg bg-black text-white hover:bg-gray-800"
                                >
                                    View Details
                                </button>


                                {/* CANCEL */}

                                {order.status ===
                                    "PENDING" && (

                                    <button
                                        disabled={
                                            cancellingOrderId ===
                                            order.id
                                        }
                                        onClick={() =>
                                            handleCancelOrder(
                                                order.id
                                            )
                                        }
                                        className="px-5 py-2.5 rounded-lg border border-red-500 text-red-500 hover:bg-red-50 disabled:opacity-50"
                                    >

                                        {cancellingOrderId ===
                                        order.id
                                            ? "Cancelling..."
                                            : "Cancel Order"}

                                    </button>

                                )}

                            </div>

                        </div>

                    ))}

                </div>

            </div>

        </div>
    );
};


// ==========================================
// STATUS BADGE
// ==========================================

const OrderStatusBadge = ({
    status,
}) => {

    const statusConfig = {

        PENDING: {
            text: "Pending",
            className:
                "bg-yellow-100 text-yellow-700",
        },

        CONFIRMED: {
            text: "Confirmed",
            className:
                "bg-blue-100 text-blue-700",
        },

        PROCESSING: {
            text: "Processing",
            className:
                "bg-purple-100 text-purple-700",
        },

        SHIPPED: {
            text: "Shipped",
            className:
                "bg-indigo-100 text-indigo-700",
        },

        DELIVERED: {
            text: "Delivered",
            className:
                "bg-green-100 text-green-700",
        },

        CANCELLED: {
            text: "Cancelled",
            className:
                "bg-red-100 text-red-700",
        },
    };


    const config =
        statusConfig[status] || {
            text: status || "Unknown",
            className:
                "bg-gray-100 text-gray-700",
        };


    return (
        <span
            className={`inline-flex px-3 py-1 rounded-full text-sm font-semibold ${config.className}`}
        >
            {config.text}
        </span>
    );
};


export default OrderHistory;

