
import React, { useEffect, useState } from "react";
import OrderInvoice from "../../components/wholesaler/OrderInvoice";
import { useNavigate, useParams } from "react-router-dom";

import {
    ArrowLeft,
    Package,
    MapPin,
    CalendarDays,
    CheckCircle2,
    Circle,
    ShoppingBag,
    Receipt,
    XCircle,
    Hash,
    Palette,
    Ruler,
    Boxes,
    IndianRupee,
    RefreshCw,
    Truck
} from "lucide-react";

import {
    getOrderById,
    cancelOrder
} from "../../api/orderApi";

const steps = [
    {
        status: "PENDING",
        label: "Order Placed",
        description: "Your order has been placed."
    },
    {
        status: "CONFIRMED",
        label: "Confirmed",
        description: "Order confirmed by distributor."
    },
    {
        status: "PROCESSING",
        label: "Processing",
        description: "Your order is being prepared."
    },
    {
        status: "SHIPPED",
        label: "Shipped",
        description: "Your order is on the way."
    },
    {
        status: "DELIVERED",
        label: "Delivered",
        description: "Order successfully delivered."
    }
];

const formatDate = (date) => {
    if (!date) return "Not available";

    const parsedDate = new Date(date);

    if (Number.isNaN(parsedDate.getTime())) {
        return "Not available";
    }

    return parsedDate.toLocaleDateString("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric"
    });
};

const formatDateTime = (date) => {
    if (!date) return "Not available";

    const parsedDate = new Date(date);

    if (Number.isNaN(parsedDate.getTime())) {
        return "Not available";
    }

    return parsedDate.toLocaleString("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit"
    });
};

const money = (amount) => {
    return Number(amount || 0).toLocaleString("en-IN", {
        maximumFractionDigits: 2
    });
};

const statusColors = {
    PENDING: "bg-yellow-100 text-yellow-700 border-yellow-200",
    CONFIRMED: "bg-blue-100 text-blue-700 border-blue-200",
    PROCESSING: "bg-purple-100 text-purple-700 border-purple-200",
    SHIPPED: "bg-orange-100 text-orange-700 border-orange-200",
    DELIVERED: "bg-green-100 text-green-700 border-green-200",
    CANCELLED: "bg-red-100 text-red-700 border-red-200"
};

const OrderStatusBadge = ({ status }) => (
    <span
        className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-bold ${
            statusColors[status] || "bg-gray-100 text-gray-600"
        }`}
    >
        <span className="h-2 w-2 rounded-full bg-current" />
        {status || "UNKNOWN"}
    </span>
);

const InfoCard = ({ icon: Icon, label, value, description }) => (
    <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
        <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-orange-50 text-orange-600">
            <Icon size={20} />
        </div>

        <p className="text-sm text-gray-500">{label}</p>

        <h3 className="mt-1 font-bold text-gray-900">
            {value}
        </h3>

        {description && (
            <p className="mt-1 text-xs text-gray-400">
                {description}
            </p>
        )}
    </div>
);

const OrderDetails = () => {
    const { orderId } = useParams();
    const navigate = useNavigate();

    const [order, setOrder] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [cancelling, setCancelling] = useState(false);

    const wholesalerId = localStorage.getItem("userId");

    const loadOrder = async () => {
        try {
            setLoading(true);
            setError("");

            const response = await getOrderById(orderId);

            console.log("ADVANCED ORDER DETAILS:", response);

            setOrder(response);
        } catch (err) {
            console.error("ORDER DETAILS ERROR:", err);

            setError(
                err.response?.data?.message ||
                "Unable to load order details."
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadOrder();
    }, [orderId]);

    const handleCancel = async () => {
        const confirmed = window.confirm(
            "Are you sure you want to cancel this order?"
        );

        if (!confirmed) return;

        try {
            setCancelling(true);

            const updatedOrder = await cancelOrder(
                orderId,
                wholesalerId
            );

            setOrder(updatedOrder);

            alert("Order cancelled successfully.");
        } catch (err) {
            console.error("CANCEL ORDER ERROR:", err);

            alert(
                err.response?.data?.message ||
                "Unable to cancel this order."
            );
        } finally {
            setCancelling(false);
        }
    };

    if (loading) {
        return (
            <div className="flex min-h-screen items-center justify-center bg-gray-50">
                <RefreshCw
                    className="animate-spin text-orange-500"
                    size={32}
                />
            </div>
        );
    }

    if (error || !order) {
        return (
            <div className="flex min-h-screen items-center justify-center bg-gray-50 p-6">
                <div className="w-full max-w-md rounded-2xl bg-white p-8 text-center shadow">
                    <Package
                        size={40}
                        className="mx-auto mb-4 text-gray-400"
                    />

                    <h2 className="text-xl font-bold text-gray-900">
                        Order Not Found
                    </h2>

                    <p className="mt-2 text-sm text-gray-500">
                        {error || "Unable to find this order."}
                    </p>

                    <button
                        onClick={() => navigate("/wholesaler/order-history")}
                        className="mt-6 rounded-xl bg-orange-500 px-6 py-3 font-semibold text-white"
                    >
                        Back to Orders
                    </button>
                </div>
            </div>
        );
    }

    const isCancelled = order.status === "CANCELLED";

    const currentStep = steps.findIndex(
        (step) => step.status === order.status
    );

    const orderItems = Array.isArray(order.items) ? order.items : [];

    const totalQuantity = orderItems.reduce(
        (total, item) => total + Number(item.quantity || 0),
        0
    );

    const finalAmount = order.finalAmount ?? order.totalAmount ?? 0;

    return (
        <div className="min-h-screen bg-[#f7f7f8] px-4 py-6 md:px-8">

            <div className="mx-auto max-w-7xl">

                {/* HEADER */}

                <div className="mb-7 flex flex-col justify-between gap-4 md:flex-row md:items-center">

                    <div>
                        <button
                            onClick={() => navigate("/wholesaler/order-history")}
                            className="mb-4 flex items-center gap-2 text-sm font-semibold text-gray-500 hover:text-orange-600"
                        >
                            <ArrowLeft size={17} />
                            Back to Order History
                        </button>

                        <h1 className="text-2xl font-extrabold text-gray-900 md:text-3xl">
                            Order Overview
                        </h1>

                        <p className="mt-2 text-sm text-gray-500">
                            Manage and track your wholesale order.
                        </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-3">
                        <OrderStatusBadge status={order.status} />

                        {/* PDF DOWNLOAD COMPONENT */}

                        <OrderInvoice order={order} />
                    </div>

                </div>

                {/* ORDER IDENTIFICATION */}

                <div className="mb-6 overflow-hidden rounded-2xl bg-[#171717] p-6 text-white shadow-lg md:p-8">

                    <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">

                        <div>
                            <p className="text-sm font-medium text-gray-400">
                                ORDER NUMBER
                            </p>

                            <h2 className="mt-2 break-all text-xl font-bold md:text-2xl">
                                {order.orderNumber || `#${order.id}`}
                            </h2>

                            <p className="mt-3 text-sm text-gray-400">
                                Placed on {formatDateTime(order.orderedAt)}
                            </p>
                        </div>

                        <div className="grid grid-cols-2 gap-6">

                            <div>
                                <p className="text-xs text-gray-400">
                                    TOTAL ITEMS
                                </p>

                                <p className="mt-2 text-2xl font-bold">
                                    {totalQuantity}
                                </p>

                                <p className="text-xs text-gray-400">
                                    Pairs
                                </p>
                            </div>

                            <div>
                                <p className="text-xs text-gray-400">
                                    ORDER VALUE
                                </p>

                                <p className="mt-2 text-2xl font-bold text-orange-400">
                                    ₹{money(finalAmount)}
                                </p>

                                <p className="text-xs text-gray-400">
                                    Final amount
                                </p>
                            </div>

                        </div>

                    </div>

                </div>

                {/* SUMMARY CARDS */}

                <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">

                    <InfoCard
                        icon={CalendarDays}
                        label="Order Date"
                        value={formatDate(order.orderedAt)}
                    />

                    <InfoCard
                        icon={Truck}
                        label="Expected Delivery"
                        value={formatDate(order.expectedDelivery)}
                    />

                    <InfoCard
                        icon={Boxes}
                        label="Total Quantity"
                        value={`${totalQuantity} Pairs`}
                    />

                    <InfoCard
                        icon={IndianRupee}
                        label="Order Amount"
                        value={`₹${money(finalAmount)}`}
                    />

                </div>

                {/* ORDER TRACKING */}

                <div className="mb-6 rounded-2xl border border-gray-200 bg-white p-6 shadow-sm md:p-8">

                    <div className="mb-7 flex items-center justify-between">

                        <div>
                            <h2 className="text-xl font-bold text-gray-900">
                                Order Tracking
                            </h2>

                            <p className="mt-1 text-sm text-gray-500">
                                Current progress of your order
                            </p>
                        </div>

                        <Package className="text-orange-500" size={26} />

                    </div>

                    {isCancelled ? (

                        <div className="rounded-xl border border-red-200 bg-red-50 p-5">

                            <div className="flex items-center gap-3 text-red-600">

                                <XCircle size={24} />

                                <div>
                                    <h3 className="font-bold">
                                        Order Cancelled
                                    </h3>

                                    <p className="mt-1 text-sm">
                                        This order is no longer being processed.
                                    </p>
                                </div>

                            </div>

                        </div>

                    ) : (

                        <div className="grid grid-cols-5 gap-2">

                            {steps.map((step, index) => {
                                const completed = currentStep >= index;

                                return (
                                    <div
                                        key={step.status}
                                        className="relative text-center"
                                    >

                                        <div
                                            className="mx-auto flex h-10 w-10 items-center justify-center rounded-full"
                                            style={{
                                                background: completed
                                                    ? "#f97316"
                                                    : "#f3f4f6",
                                                color: completed
                                                    ? "white"
                                                    : "#9ca3af"
                                            }}
                                        >
                                            {completed ? (
                                                <CheckCircle2 size={21} />
                                            ) : (
                                                <Circle size={21} />
                                            )}
                                        </div>

                                        <p
                                            className={`mt-3 text-[10px] font-bold sm:text-xs ${
                                                completed
                                                    ? "text-orange-600"
                                                    : "text-gray-400"
                                            }`}
                                        >
                                            {step.label}
                                        </p>

                                    </div>
                                );
                            })}

                        </div>

                    )}

                    <p className="mt-6 text-xs text-gray-400">
                        Timeline is based on the current order status.
                        Individual stage dates will appear when the backend
                        provides them.
                    </p>

                </div>

                {/* MAIN CONTENT */}

                <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">

                    {/* LEFT SECTION */}

                    <div className="space-y-6 lg:col-span-2">

                        {/* PRODUCT DETAILS */}

                        <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">

                            <div className="mb-6 flex items-center justify-between">

                                <div>
                                    <h2 className="text-xl font-bold text-gray-900">
                                        Product Details
                                    </h2>

                                    <p className="mt-1 text-sm text-gray-500">
                                        Items included in this order
                                    </p>
                                </div>

                                <ShoppingBag
                                    className="text-orange-500"
                                    size={24}
                                />

                            </div>

                            <div className="space-y-4">

                                {orderItems.length > 0 ? (

                                    orderItems.map((item, index) => {

                                        const quantity = Number(item.quantity || 0);
                                        const price = Number(item.price || 0);
                                        const subtotal = item.subtotal ?? price * quantity;

                                        return (
                                            <div
                                                key={item.id || index}
                                                className="rounded-xl border border-gray-100 bg-gray-50 p-4"
                                            >

                                                <div className="flex flex-col justify-between gap-4 sm:flex-row">

                                                    <div className="flex gap-4">

                                                        <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-xl bg-orange-50 text-orange-500">
                                                            <Package size={34} />
                                                        </div>

                                                        <div>

                                                            <h3 className="font-bold text-gray-900">
                                                                {item.productName || "Product"}
                                                            </h3>

                                                            <p className="mt-1 text-xs text-gray-500">
                                                                Variant ID: {item.variantId ?? "N/A"}
                                                            </p>

                                                            <div className="mt-3 flex flex-wrap gap-2">

                                                                <span className="flex items-center gap-1 rounded-lg bg-white px-2 py-1 text-xs text-gray-600">
                                                                    <Palette size={13} />
                                                                    {item.color || "N/A"}
                                                                </span>

                                                                <span className="flex items-center gap-1 rounded-lg bg-white px-2 py-1 text-xs text-gray-600">
                                                                    <Ruler size={13} />
                                                                    {item.size || "N/A"} {item.sizeSystem || ""}
                                                                </span>

                                                                <span className="flex items-center gap-1 rounded-lg bg-white px-2 py-1 text-xs text-gray-600">
                                                                    <Hash size={13} />
                                                                    {item.sku || "N/A"}
                                                                </span>

                                                            </div>

                                                        </div>

                                                    </div>

                                                    <div className="sm:text-right">

                                                        <p className="text-xs text-gray-500">
                                                            ₹{money(price)} × {quantity}
                                                        </p>

                                                        <p className="mt-2 text-lg font-bold text-orange-600">
                                                            ₹{money(subtotal)}
                                                        </p>

                                                        <p className="text-xs text-gray-400">
                                                            {quantity} Pairs
                                                        </p>

                                                    </div>

                                                </div>

                                            </div>
                                        );
                                    })

                                ) : (

                                    <p className="rounded-xl bg-gray-50 p-5 text-center text-sm text-gray-500">
                                        No products found in this order.
                                    </p>

                                )}

                            </div>

                        </div>

                        {/* DELIVERY INFORMATION */}

                        <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">

                            <div className="mb-5 flex items-center gap-3">

                                <div className="rounded-xl bg-orange-50 p-3 text-orange-600">
                                    <MapPin size={22} />
                                </div>

                                <div>
                                    <h2 className="font-bold text-gray-900">
                                        Delivery Information
                                    </h2>

                                    <p className="text-xs text-gray-500">
                                        Shipping destination
                                    </p>
                                </div>

                            </div>

                            <div className="rounded-xl bg-gray-50 p-5">

                                <p className="text-xs font-bold uppercase tracking-wider text-gray-400">
                                    Delivery Address
                                </p>

                                <p className="mt-2 font-semibold text-gray-800">
                                    {order.deliveryAddress || "Address not available"}
                                </p>

                            </div>

                            <div className="mt-4 flex items-center gap-3">

                                <CalendarDays
                                    size={18}
                                    className="text-orange-500"
                                />

                                <div>
                                    <p className="text-xs text-gray-500">
                                        Expected delivery
                                    </p>

                                    <p className="text-sm font-semibold text-gray-800">
                                        {formatDate(order.expectedDelivery)}
                                    </p>
                                </div>

                            </div>

                        </div>

                    </div>

                    {/* RIGHT SECTION */}

                    <div className="space-y-6">

                        {/* ORDER INFORMATION */}

                        <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">

                            <h2 className="mb-5 font-bold text-gray-900">
                                Order Information
                            </h2>

                            <div className="space-y-4">

                                <div>
                                    <p className="text-xs text-gray-400">
                                        Wholesaler
                                    </p>

                                    <p className="mt-1 font-semibold text-gray-800">
                                        {order.wholesalerName || "Wholesaler"}
                                    </p>
                                </div>

                                <div className="border-t pt-4">
                                    <p className="text-xs text-gray-400">
                                        Wholesaler ID
                                    </p>

                                    <p className="mt-1 font-semibold text-gray-800">
                                        {order.wholesalerId ?? "N/A"}
                                    </p>
                                </div>

                                <div className="border-t pt-4">
                                    <p className="text-xs text-gray-400">
                                        Order ID
                                    </p>

                                    <p className="mt-1 font-semibold text-gray-800">
                                        #{order.id}
                                    </p>
                                </div>

                                <div className="border-t pt-4">
                                    <p className="text-xs text-gray-400">
                                        Order Status
                                    </p>

                                    <div className="mt-2">
                                        <OrderStatusBadge status={order.status} />
                                    </div>
                                </div>

                            </div>

                        </div>

                        {/* BILLING SUMMARY */}

                        <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">

                            <div className="mb-5 flex items-center gap-3">

                                <Receipt
                                    className="text-orange-500"
                                    size={23}
                                />

                                <h2 className="font-bold text-gray-900">
                                    Billing Summary
                                </h2>

                            </div>

                            <div className="space-y-4">

                                <div className="flex justify-between text-sm">
                                    <span className="text-gray-500">
                                        Total Items
                                    </span>

                                    <span className="font-semibold text-gray-800">
                                        {totalQuantity} Pairs
                                    </span>
                                </div>

                                <div className="flex justify-between text-sm">
                                    <span className="text-gray-500">
                                        Subtotal
                                    </span>

                                    <span className="font-semibold text-gray-800">
                                        ₹{money(order.totalAmount)}
                                    </span>
                                </div>

                                <div className="border-t border-dashed pt-4">

                                    <div className="flex justify-between">

                                        <span className="font-bold text-gray-900">
                                            Final Amount
                                        </span>

                                        <span className="text-xl font-extrabold text-orange-600">
                                            ₹{money(finalAmount)}
                                        </span>

                                    </div>

                                </div>

                            </div>

                        </div>

                        {/* ORDER ACTIONS */}

                        <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">

                            <h2 className="mb-4 font-bold text-gray-900">
                                Order Actions
                            </h2>

                            {order.status === "PENDING" ? (

                                <button
                                    onClick={handleCancel}
                                    disabled={cancelling}
                                    className="flex w-full items-center justify-center gap-2 rounded-xl bg-red-50 py-3 font-semibold text-red-600 hover:bg-red-100 disabled:opacity-50"
                                >
                                    <XCircle size={18} />

                                    {cancelling
                                        ? "Cancelling..."
                                        : "Cancel Order"}
                                </button>

                            ) : (

                                <p className="rounded-xl bg-gray-50 p-4 text-sm text-gray-500">
                                    {isCancelled
                                        ? "This order has already been cancelled."
                                        : "Cancellation is unavailable for this order status."}
                                </p>

                            )}

                        </div>

                    </div>

                </div>

            </div>

        </div>
    );
};

export default OrderDetails;
