
import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, Package, MapPin, CalendarDays } from "lucide-react";
import { getOrderById } from "../../api/orderApi";

const OrderStatusBadge = ({ status }) => {
    const styles = {
        PENDING: "bg-yellow-100 text-yellow-700",
        CONFIRMED: "bg-blue-100 text-blue-700",
        PROCESSING: "bg-indigo-100 text-indigo-700",
        SHIPPED: "bg-purple-100 text-purple-700",
        DELIVERED: "bg-green-100 text-green-700",
        CANCELLED: "bg-red-100 text-red-700",
    };

    return (
        <span className={`px-3 py-1 rounded-full text-sm font-semibold ${
            styles[status] || "bg-gray-100 text-gray-700"
        }`}>
            {status || "UNKNOWN"}
        </span>
    );
};

const formatDate = (date) => {
    if (!date) return "N/A";

    return new Date(date).toLocaleDateString("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric",
    });
};

const formatPrice = (amount) => {
    return Number(amount || 0).toLocaleString("en-IN", {
        style: "currency",
        currency: "INR",
        maximumFractionDigits: 2,
    });
};

const AdminOrderDetails = () => {
    const { orderId } = useParams();
    const navigate = useNavigate();

    const [order, setOrder] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const loadOrder = async () => {
            try {
                setLoading(true);
                setError("");

                const data = await getOrderById(orderId);
                setOrder(data);
            } catch (error) {
                console.error("Failed to load order:", error);
                setError(
                    error.response?.data?.message ||
                    "Failed to load order details."
                );
            } finally {
                setLoading(false);
            }
        };

        loadOrder();
    }, [orderId]);

    if (loading) {
        return (
            <div className="min-h-screen bg-gray-50 p-8">
                <p className="text-gray-600">Loading order details...</p>
            </div>
        );
    }

    if (error || !order) {
        return (
            <div className="min-h-screen bg-gray-50 p-8">
                <button
                    onClick={() => navigate("/admin/orders")}
                    className="flex items-center gap-2 text-orange-600 mb-6"
                >
                    <ArrowLeft size={18} />
                    Back to Orders
                </button>

                <div className="bg-white rounded-xl p-6 shadow-sm">
                    <p className="text-red-600">
                        {error || "Order not found."}
                    </p>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50 p-6 md:p-8">

            <button
                onClick={() => navigate("/admin/orders")}
                className="flex items-center gap-2 text-gray-600 hover:text-orange-600 mb-6"
            >
                <ArrowLeft size={18} />
                Back to Orders
            </button>

            {/* Header */}
            <div className="flex flex-wrap justify-between items-center gap-4 mb-8">
                <div>
                    <p className="text-sm text-gray-500 mb-1">
                        Order Details
                    </p>

                    <h1 className="text-2xl md:text-3xl font-bold text-gray-900">
                        {order.orderNumber || `#${order.id}`}
                    </h1>
                </div>

                <OrderStatusBadge status={order.status} />
            </div>

            {/* Wholesaler and Order Information */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">

                <div className="bg-white rounded-xl shadow-sm p-6">
                    <h2 className="font-bold text-lg mb-4">
                        Wholesaler Information
                    </h2>

                    <p className="text-gray-500 text-sm">Name</p>
                    <p className="font-semibold mb-3">
                        {order.wholesalerName ||
                            order.wholesaler?.name ||
                            "N/A"}
                    </p>

                    <p className="text-gray-500 text-sm">Wholesaler ID</p>
                    <p className="font-semibold">
                        {order.wholesalerId ||
                            order.wholesaler?.id ||
                            "N/A"}
                    </p>
                </div>

                <div className="bg-white rounded-xl shadow-sm p-6">
                    <h2 className="font-bold text-lg mb-4">
                        Order Information
                    </h2>

                    <div className="flex items-center gap-2 mb-3">
                        <CalendarDays size={18} className="text-orange-500" />
                        <span className="text-gray-600">Order Date:</span>
                        <span className="font-medium">
                            {formatDate(order.orderedAt)}
                        </span>
                    </div>

                    <div className="flex items-center gap-2">
                        <Package size={18} className="text-orange-500" />
                        <span className="text-gray-600">Expected Delivery:</span>
                        <span className="font-medium">
                            {formatDate(order.expectedDelivery)}
                        </span>
                    </div>
                </div>
            </div>

            {/* Delivery Address */}
            <div className="bg-white rounded-xl shadow-sm p-6 mb-6">
                <h2 className="font-bold text-lg mb-3 flex items-center gap-2">
                    <MapPin className="text-orange-500" size={20} />
                    Delivery Address
                </h2>

                <p className="text-gray-700">
                    {order.deliveryAddress || "Address not available"}
                </p>
            </div>

            {/* Order Items */}
            <div className="bg-white rounded-xl shadow-sm p-6 mb-6">
                <h2 className="font-bold text-lg mb-5">
                    Order Items ({order.items?.length || 0})
                </h2>

                {order.items?.length > 0 ? (
                    <div className="overflow-x-auto">
                        <table className="w-full min-w-[650px]">
                            <thead>
                                <tr className="border-b bg-gray-50 text-left">
                                    <th className="p-3">Product</th>
                                    <th className="p-3">Variant</th>
                                    <th className="p-3">SKU</th>
                                    <th className="p-3">Price</th>
                                    <th className="p-3">Quantity</th>
                                    <th className="p-3">Subtotal</th>
                                </tr>
                            </thead>

                            <tbody>
                                {order.items.map((item) => (
                                    <tr
                                        key={item.id}
                                        className="border-b last:border-0"
                                    >
                                        <td className="p-3 font-semibold">
                                            {item.productName ||
                                                item.variant?.product?.productName ||
                                                "Product"}
                                        </td>

                                        <td className="p-3 text-sm text-gray-600">
                                            {item.color || "N/A"} / Size{" "}
                                            {item.size || item.variant?.size || "N/A"}
                                            {item.sizeSystem
                                                ? ` (${item.sizeSystem})`
                                                : ""}
                                        </td>

                                        <td className="p-3 text-sm text-gray-600">
                                            {item.sku || "N/A"}
                                        </td>

                                        <td className="p-3">
                                            {formatPrice(item.price)}
                                        </td>

                                        <td className="p-3">
                                            {item.quantity}
                                        </td>

                                        <td className="p-3 font-semibold">
                                            {formatPrice(
                                                item.subtotal ??
                                                item.price * item.quantity
                                            )}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                ) : (
                    <p className="text-gray-500">
                        No order items found.
                    </p>
                )}
            </div>

            {/* Order Summary */}
            <div className="bg-white rounded-xl shadow-sm p-6 max-w-md ml-auto">
                <h2 className="font-bold text-lg mb-4">
                    Order Summary
                </h2>

                <div className="flex justify-between mb-3 text-gray-600">
                    <span>Total Amount</span>
                    <span>
                        {formatPrice(order.totalAmount)}
                    </span>
                </div>

                <div className="flex justify-between border-t pt-4">
                    <span className="font-bold text-lg">
                        Final Amount
                    </span>

                    <span className="font-bold text-xl text-orange-600">
                        {formatPrice(
                            order.finalAmount ?? order.totalAmount
                        )}
                    </span>
                </div>
            </div>

        </div>
    );
};

export default AdminOrderDetails;
