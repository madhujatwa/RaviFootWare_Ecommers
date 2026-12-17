
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
    getAllOrders,
    updateOrderStatus,
} from "../../api/orderApi";

const OrderStatusBadge = ({ status }) => {
    const statusStyles = {
        PENDING: "bg-yellow-100 text-yellow-700",
        CONFIRMED: "bg-blue-100 text-blue-700",
        PROCESSING: "bg-indigo-100 text-indigo-700",
        SHIPPED: "bg-purple-100 text-purple-700",
        DELIVERED: "bg-green-100 text-green-700",
        CANCELLED: "bg-red-100 text-red-700",
    };

    return (
        <span
            className={`inline-block px-3 py-1 rounded-full text-sm font-semibold ${
                statusStyles[status] || "bg-gray-100 text-gray-700"
            }`}
        >
            {status || "UNKNOWN"}
        </span>
    );
};

const AdminOrders = () => {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [selectedStatuses, setSelectedStatuses] = useState({});
    const [updatingId, setUpdatingId] = useState(null);
    const [message, setMessage] = useState("");
    const [errorMessage, setErrorMessage] = useState("");

    const navigate = useNavigate();

    useEffect(() => {
        loadOrders();
    }, []);

    const loadOrders = async () => {
        try {
            setLoading(true);

            const data = await getAllOrders();

            console.log("ADMIN ORDERS:", data);

            setOrders(Array.isArray(data) ? data : []);
        } catch (error) {
            console.error("Failed to load orders:", error);
            setErrorMessage("Failed to load orders.");
        } finally {
            setLoading(false);
        }
    };

    const getNextStatus = (status) => {
        const nextStatuses = {
            PENDING: "CONFIRMED",
            CONFIRMED: "PROCESSING",
            PROCESSING: "SHIPPED",
            SHIPPED: "DELIVERED",
        };

        return nextStatuses[status] || null;
    };

    const handleStatusUpdate = async (orderId) => {
        const newStatus = selectedStatuses[orderId];

        if (!newStatus) {
            setErrorMessage("Please select a status.");
            return;
        }

        try {
            setUpdatingId(orderId);
            setMessage("");
            setErrorMessage("");

            const updatedOrder = await updateOrderStatus(
                orderId,
                newStatus
            );

            setOrders((previousOrders) =>
                previousOrders.map((order) =>
                    order.id === orderId
                        ? {
                              ...order,
                              status: updatedOrder?.status || newStatus,
                          }
                        : order
                )
            );

            setSelectedStatuses((previous) => ({
                ...previous,
                [orderId]: "",
            }));

            setMessage(
                `Order ${orderId} status updated to ${newStatus}.`
            );
        } catch (error) {
            console.error("Status update failed:", error);

            setErrorMessage(
                error.response?.data?.message ||
                    error.response?.data?.error ||
                    "Failed to update order status."
            );
        } finally {
            setUpdatingId(null);
        }
    };

    if (loading) {
        return (
            <div className="p-6">
                <p className="text-gray-600">Loading orders...</p>
            </div>
        );
    }

    return (
        <div className="p-6 bg-gray-50 min-h-screen">

            {/* Header */}
            <div className="mb-6">
                <h1 className="text-3xl font-bold text-gray-900">
                    All Orders
                </h1>

                <p className="text-gray-500 mt-1">
                    Manage wholesaler orders and update order status.
                </p>
            </div>

            {/* Messages */}
            {message && (
                <div className="mb-4 p-3 rounded-lg bg-green-100 text-green-700">
                    {message}
                </div>
            )}

            {errorMessage && (
                <div className="mb-4 p-3 rounded-lg bg-red-100 text-red-700">
                    {errorMessage}
                </div>
            )}

            {/* No Orders */}
            {orders.length === 0 ? (
                <div className="bg-white rounded-xl shadow-sm p-8 text-center">
                    <p className="text-gray-500">
                        No orders found.
                    </p>
                </div>
            ) : (
                <div className="bg-white rounded-xl shadow-sm overflow-x-auto">

                    <table className="w-full min-w-[1100px]">

                        <thead>
                            <tr className="border-b bg-gray-100">

                                <th className="text-left p-4">
                                    Order
                                </th>

                                <th className="text-left p-4">
                                    Wholesaler
                                </th>

                                <th className="text-left p-4">
                                    Products
                                </th>

                                <th className="text-left p-4">
                                    Amount
                                </th>

                                <th className="text-left p-4">
                                    Status
                                </th>

                                <th className="text-left p-4">
                                    Date
                                </th>

                                <th className="text-center p-4">
                                    Action
                                </th>

                            </tr>
                        </thead>

                        <tbody>

                            {orders.map((order) => {
                                const nextStatus = getNextStatus(
                                    order.status
                                );

                                return (
                                    <tr
                                        key={order.id}
                                        className="border-b hover:bg-gray-50"
                                    >

                                        {/* Order Number */}
                                        <td className="p-4 font-semibold text-gray-800">
                                            {order.orderNumber || `#${order.id}`}
                                        </td>

                                        {/* Wholesaler */}
                                        <td className="p-4">
                                            <div>
                                                <p className="font-semibold text-gray-800">
                                                    {order.wholesalerName || "N/A"}
                                                </p>

                                                {order.wholesalerId && (
                                                    <p className="text-sm text-gray-500">
                                                        ID: {order.wholesalerId}
                                                    </p>
                                                )}
                                            </div>
                                        </td>

                                        {/* Products */}
                                        <td className="p-4">
                                            {order.items &&
                                            order.items.length > 0 ? (
                                                <div className="space-y-1">
                                                    {order.items.map(
                                                        (item, index) => (
                                                            <div
                                                                key={
                                                                    item.id ||
                                                                    index
                                                                }
                                                                className="text-sm"
                                                            >
                                                                <span className="font-medium">
                                                                    {item.productName ||
                                                                        "Product"}
                                                                </span>

                                                                <span className="text-gray-500">
                                                                    {" "}×{" "}
                                                                    {item.quantity}
                                                                </span>
                                                            </div>
                                                        )
                                                    )}
                                                </div>
                                            ) : (
                                                <span className="text-gray-400">
                                                    No products
                                                </span>
                                            )}
                                        </td>

                                        {/* Amount */}
                                        <td className="p-4 font-semibold text-gray-800">
                                            ₹
                                            {Number(
                                                order.finalAmount ??
                                                order.totalAmount ??
                                                0
                                            ).toLocaleString("en-IN")}
                                        </td>

                                        {/* Status Management */}
                                        <td className="p-4">
                                            <div className="flex flex-col gap-3 min-w-[160px]">

                                                <OrderStatusBadge
                                                    status={order.status}
                                                />

                                                {nextStatus && (
                                                    <>
                                                        <select
                                                            value={
                                                                selectedStatuses[
                                                                    order.id
                                                                ] || ""
                                                            }
                                                            onChange={(e) =>
                                                                setSelectedStatuses(
                                                                    (previous) => ({
                                                                        ...previous,
                                                                        [order.id]:
                                                                            e.target.value,
                                                                    })
                                                                )
                                                            }
                                                            disabled={
                                                                updatingId ===
                                                                order.id
                                                            }
                                                            className="border border-gray-300 rounded-lg px-2 py-2 text-sm outline-none focus:ring-2 focus:ring-orange-400"
                                                        >
                                                            <option value="">
                                                                Select status
                                                            </option>

                                                            <option value={nextStatus}>
                                                                {nextStatus}
                                                            </option>
                                                        </select>

                                                        <button
                                                            onClick={() =>
                                                                handleStatusUpdate(
                                                                    order.id
                                                                )
                                                            }
                                                            disabled={
                                                                !selectedStatuses[
                                                                    order.id
                                                                ] ||
                                                                updatingId ===
                                                                    order.id
                                                            }
                                                            className="bg-orange-500 text-white px-3 py-2 rounded-lg text-sm font-semibold hover:bg-orange-600 disabled:opacity-50 disabled:cursor-not-allowed"
                                                        >
                                                            {updatingId ===
                                                            order.id
                                                                ? "Updating..."
                                                                : "Update Status"}
                                                        </button>
                                                    </>
                                                )}

                                                {!nextStatus && (
                                                    <span className="text-xs text-gray-400">
                                                        No further updates
                                                    </span>
                                                )}
                                            </div>
                                        </td>

                                        {/* Date */}
                                        <td className="p-4 text-sm text-gray-600">
                                            {order.orderedAt
                                                ? new Date(
                                                      order.orderedAt
                                                  ).toLocaleDateString(
                                                      "en-IN"
                                                  )
                                                : "N/A"}
                                        </td>

                                        {/* Action */}
                                        <td className="p-4 text-center">
                                            <button
                                                onClick={() =>
                                                    navigate(
                                                        `/admin/orders/${order.id}`
                                                    )
                                                }
                                                className="text-orange-500 font-semibold hover:text-orange-700"
                                            >
                                                View
                                            </button>
                                        </td>

                                    </tr>
                                );
                            })}

                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
};

export default AdminOrders;
