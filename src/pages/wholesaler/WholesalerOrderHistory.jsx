
import React, { useCallback, useEffect, useState } from "react";
import {
  Package,
  Calendar,
  MapPin,
  Eye,
  XCircle,
  RefreshCw,
  ShoppingBag,
  IndianRupee,
  Clock,
  Truck,
  CheckCircle,
  AlertCircle,
  X,
  Loader2,
  Search,
  ChevronRight,
} from "lucide-react";

import WholesalerHeader from "../../components/wholesaler/WholesalerHeader";
import WholesalerSidebar from "../../components/wholesaler/WholesalerSidebar";
import wholesalerOrderApi from "../../api/wholesalerOrderApi";

const statusStyles = {
  PENDING: "bg-yellow-100 text-yellow-800",
  CONFIRMED: "bg-blue-100 text-blue-800",
  PROCESSING: "bg-purple-100 text-purple-800",
  SHIPPED: "bg-indigo-100 text-indigo-800",
  DELIVERED: "bg-green-100 text-green-800",
  CANCELLED: "bg-red-100 text-red-800",
};

const statusIcons = {
  PENDING: Clock,
  CONFIRMED: CheckCircle,
  PROCESSING: RefreshCw,
  SHIPPED: Truck,
  DELIVERED: CheckCircle,
  CANCELLED: XCircle,
};

const formatDate = (date) => {
  if (!date) return "Date not available";

  const parsedDate = new Date(date);

  if (Number.isNaN(parsedDate.getTime())) {
    return "Date not available";
  }

  return parsedDate.toLocaleString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
};

const formatCurrency = (amount) => {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 2,
  }).format(amount ?? 0);
};

const normalizeOrders = (response) => {
  if (Array.isArray(response)) return response;

  if (Array.isArray(response?.data)) return response.data;

  if (response?.data && typeof response.data === "object") {
    return [response.data];
  }

  if (response && typeof response === "object" && response.id) {
    return [response];
  }

  return [];
};

const WholesalerOrderHistory = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("ALL");
  const [cancellingId, setCancellingId] = useState(null);

  const wholesalerId = localStorage.getItem("userId");

  const fetchOrders = useCallback(async () => {
    if (!wholesalerId) {
      setError("Wholesaler ID not found. Please login again.");
      setLoading(false);
      return;
    }

    try {
      setLoading(true);
      setError("");

      const response = await wholesalerOrderApi.getMyOrders(
        wholesalerId
      );

      setOrders(normalizeOrders(response));
    } catch (err) {
      console.error("FETCH ORDERS ERROR:", err);

      setError(
        err.response?.data?.message ||
          err.response?.data ||
          "Unable to load your orders. Please try again."
      );
    } finally {
      setLoading(false);
    }
  }, [wholesalerId]);

  useEffect(() => {
    fetchOrders();
  }, [fetchOrders]);

  const handleCancelOrder = async (orderId) => {
    const confirmed = window.confirm(
      "Are you sure you want to cancel this order?"
    );

    if (!confirmed) return;

    try {
      setCancellingId(orderId);

      const updatedOrder = await wholesalerOrderApi.cancelOrder(
        orderId,
        wholesalerId
      );

      setOrders((prevOrders) =>
        prevOrders.map((order) =>
          order.id === orderId ? updatedOrder : order
        )
      );

      setSelectedOrder((prev) =>
        prev?.id === orderId ? updatedOrder : prev
      );

      alert("Order cancelled successfully!");
    } catch (err) {
      console.error("CANCEL ORDER ERROR:", err);

      alert(
        err.response?.data?.message ||
          err.response?.data ||
          "Unable to cancel order."
      );
    } finally {
      setCancellingId(null);
    }
  };

  const handleViewOrder = async (order) => {
    try {
      const response = await wholesalerOrderApi.getOrderById(
        order.id
      );

      setSelectedOrder(response);
    } catch (err) {
      console.error("ORDER DETAILS ERROR:", err);
      setSelectedOrder(order);
    }
  };

  const filteredOrders = orders.filter((order) => {
    const matchesSearch =
      order.orderNumber
        ?.toLowerCase()
        .includes(searchTerm.toLowerCase()) ||
      String(order.id).includes(searchTerm);

    const matchesStatus =
      statusFilter === "ALL" || order.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  const totalOrders = orders.length;

  const pendingOrders = orders.filter(
    (order) => order.status === "PENDING"
  ).length;

  const deliveredOrders = orders.filter(
    (order) => order.status === "DELIVERED"
  ).length;

  const totalSpent = orders
    .filter((order) => order.status !== "CANCELLED")
    .reduce(
      (total, order) => total + (order.finalAmount ?? order.totalAmount ?? 0),
      0
    );

  const renderStatus = (status) => {
    const StatusIcon = statusIcons[status] || Package;

    return (
      <span
        className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ${
          statusStyles[status] || "bg-gray-100 text-gray-700"
        }`}
      >
        <StatusIcon size={14} />
        {status || "UNKNOWN"}
      </span>
    );
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <WholesalerHeader />

      <div className="flex">
        <WholesalerSidebar />

        <main className="min-w-0 flex-1 p-4 md:p-6 lg:p-8">
          <div className="mb-7 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <h1 className="text-2xl font-bold text-gray-900 md:text-3xl">
                Order History
              </h1>

              <p className="mt-1 text-sm text-gray-500">
                Track and manage all your bulk orders.
              </p>
            </div>

            <button
              onClick={fetchOrders}
              disabled={loading}
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-orange-500 px-5 py-3 font-semibold text-white transition hover:bg-orange-600 disabled:opacity-60"
            >
              <RefreshCw
                size={18}
                className={loading ? "animate-spin" : ""}
              />
              Refresh Orders
            </button>
          </div>

          {/* SUMMARY CARDS */}

          <div className="mb-7 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-500">Total Orders</p>
                  <h2 className="mt-2 text-2xl font-bold text-gray-900">
                    {totalOrders}
                  </h2>
                </div>

                <div className="rounded-xl bg-orange-100 p-3 text-orange-600">
                  <ShoppingBag size={25} />
                </div>
              </div>
            </div>

            <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-500">Pending Orders</p>
                  <h2 className="mt-2 text-2xl font-bold text-yellow-600">
                    {pendingOrders}
                  </h2>
                </div>

                <div className="rounded-xl bg-yellow-100 p-3 text-yellow-600">
                  <Clock size={25} />
                </div>
              </div>
            </div>

            <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-500">Delivered Orders</p>
                  <h2 className="mt-2 text-2xl font-bold text-green-600">
                    {deliveredOrders}
                  </h2>
                </div>

                <div className="rounded-xl bg-green-100 p-3 text-green-600">
                  <Truck size={25} />
                </div>
              </div>
            </div>

            <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-500">Total Order Value</p>
                  <h2 className="mt-2 text-xl font-bold text-gray-900">
                    {formatCurrency(totalSpent)}
                  </h2>
                </div>

                <div className="rounded-xl bg-blue-100 p-3 text-blue-600">
                  <IndianRupee size={25} />
                </div>
              </div>
            </div>
          </div>

          {/* SEARCH AND FILTER */}

          <div className="mb-5 flex flex-col gap-3 rounded-xl border border-gray-200 bg-white p-4 shadow-sm md:flex-row">
            <div className="relative flex-1">
              <Search
                size={19}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
              />

              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search by order number or ID..."
                className="w-full rounded-lg border border-gray-200 py-3 pl-10 pr-4 outline-none transition focus:border-orange-500"
              />
            </div>

            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="rounded-lg border border-gray-200 bg-white px-4 py-3 outline-none focus:border-orange-500"
            >
              <option value="ALL">All Status</option>
              <option value="PENDING">Pending</option>
              <option value="CONFIRMED">Confirmed</option>
              <option value="PROCESSING">Processing</option>
              <option value="SHIPPED">Shipped</option>
              <option value="DELIVERED">Delivered</option>
              <option value="CANCELLED">Cancelled</option>
            </select>
          </div>

          {/* ORDERS LIST */}

          <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
            <div className="flex items-center justify-between border-b border-gray-200 px-5 py-4">
              <h2 className="font-bold text-gray-900">
                Your Orders ({filteredOrders.length})
              </h2>

              <Package size={21} className="text-orange-500" />
            </div>

            {loading ? (
              <div className="flex flex-col items-center justify-center py-20">
                <Loader2
                  size={38}
                  className="animate-spin text-orange-500"
                />
                <p className="mt-3 text-sm text-gray-500">
                  Loading your orders...
                </p>
              </div>
            ) : error ? (
              <div className="px-5 py-16 text-center">
                <AlertCircle
                  size={42}
                  className="mx-auto text-red-500"
                />
                <p className="mt-4 font-semibold text-gray-800">
                  Something went wrong
                </p>
                <p className="mt-2 text-sm text-red-600">{String(error)}</p>

                <button
                  onClick={fetchOrders}
                  className="mt-5 rounded-lg bg-orange-500 px-5 py-2.5 font-semibold text-white hover:bg-orange-600"
                >
                  Try Again
                </button>
              </div>
            ) : filteredOrders.length === 0 ? (
              <div className="px-5 py-16 text-center">
                <ShoppingBag
                  size={48}
                  className="mx-auto text-gray-300"
                />

                <h3 className="mt-4 text-lg font-bold text-gray-800">
                  No Orders Found
                </h3>

                <p className="mt-2 text-sm text-gray-500">
                  {orders.length === 0
                    ? "You have not placed any bulk orders yet."
                    : "No orders match your search or selected filter."}
                </p>
              </div>
            ) : (
              <div className="divide-y divide-gray-100">
                {filteredOrders.map((order) => (
                  <div
                    key={order.id}
                    className="p-5 transition hover:bg-gray-50"
                  >
                    <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-3">
                          <h3 className="font-bold text-gray-900">
                            {order.orderNumber || `Order #${order.id}`}
                          </h3>

                          {renderStatus(order.status)}
                        </div>

                        <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-sm text-gray-500">
                          <span className="inline-flex items-center gap-1.5">
                            <Calendar size={15} />
                            {formatDate(order.orderedAt)}
                          </span>

                          <span className="inline-flex items-center gap-1.5">
                            <ShoppingBag size={15} />
                            {order.items?.length || 0} Products
                          </span>

                          <span className="inline-flex items-center gap-1.5">
                            <MapPin size={15} />
                            {order.deliveryAddress || "Address unavailable"}
                          </span>
                        </div>

                        <div className="mt-4 flex flex-wrap gap-2">
                          {(order.items || []).slice(0, 3).map((item) => (
                            <span
                              key={item.id}
                              className="rounded-md bg-gray-100 px-3 py-1.5 text-xs text-gray-700"
                            >
                              {item.productName} × {item.quantity}
                            </span>
                          ))}

                          {(order.items?.length || 0) > 3 && (
                            <span className="rounded-md bg-orange-50 px-3 py-1.5 text-xs font-semibold text-orange-600">
                              +{order.items.length - 3} more
                            </span>
                          )}
                        </div>
                      </div>

                      <div className="flex flex-col gap-3 lg:min-w-[190px] lg:items-end">
                        <div>
                          <p className="text-xs text-gray-500">
                            Final Amount
                          </p>

                          <p className="mt-1 text-xl font-bold text-gray-900">
                            {formatCurrency(
                              order.finalAmount ?? order.totalAmount
                            )}
                          </p>
                        </div>

                        <div className="flex flex-wrap gap-2">
                          <button
                            onClick={() => handleViewOrder(order)}
                            className="inline-flex items-center gap-1.5 rounded-lg border border-orange-500 px-3 py-2 text-sm font-semibold text-orange-600 transition hover:bg-orange-50"
                          >
                            <Eye size={16} />
                            Details
                          </button>

                          {order.status === "PENDING" && (
                            <button
                              onClick={() => handleCancelOrder(order.id)}
                              disabled={cancellingId === order.id}
                              className="inline-flex items-center gap-1.5 rounded-lg border border-red-200 px-3 py-2 text-sm font-semibold text-red-600 transition hover:bg-red-50 disabled:opacity-50"
                            >
                              {cancellingId === order.id ? (
                                <Loader2 size={16} className="animate-spin" />
                              ) : (
                                <XCircle size={16} />
                              )}
                              Cancel
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </main>
      </div>

      {/* ORDER DETAILS MODAL */}

      {selectedOrder && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-3 md:p-6">
          <div className="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl bg-white shadow-2xl">
            <div className="sticky top-0 flex items-center justify-between border-b border-gray-200 bg-white px-5 py-4">
              <div>
                <h2 className="text-xl font-bold text-gray-900">
                  Order Details
                </h2>
                <p className="mt-1 text-sm text-gray-500">
                  {selectedOrder.orderNumber}
                </p>
              </div>

              <button
                onClick={() => setSelectedOrder(null)}
                className="rounded-full p-2 text-gray-500 hover:bg-gray-100 hover:text-gray-900"
              >
                <X size={22} />
              </button>
            </div>

            <div className="space-y-6 p-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                {renderStatus(selectedOrder.status)}

                <p className="text-sm text-gray-500">
                  Order ID: #{selectedOrder.id}
                </p>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-xl bg-gray-50 p-4">
                  <div className="flex items-center gap-2 text-sm text-gray-500">
                    <Calendar size={17} />
                    Order Date
                  </div>

                  <p className="mt-2 font-semibold text-gray-900">
                    {formatDate(selectedOrder.orderedAt)}
                  </p>
                </div>

                <div className="rounded-xl bg-gray-50 p-4">
                  <div className="flex items-center gap-2 text-sm text-gray-500">
                    <Truck size={17} />
                    Expected Delivery
                  </div>

                  <p className="mt-2 font-semibold text-gray-900">
                    {selectedOrder.expectedDelivery
                      ? new Date(
                          `${selectedOrder.expectedDelivery}T00:00:00`
                        ).toLocaleDateString("en-IN", {
                          day: "2-digit",
                          month: "short",
                          year: "numeric",
                        })
                      : "Not available"}
                  </p>
                </div>

                <div className="rounded-xl bg-gray-50 p-4 sm:col-span-2">
                  <div className="flex items-center gap-2 text-sm text-gray-500">
                    <MapPin size={17} />
                    Delivery Address
                  </div>

                  <p className="mt-2 font-semibold text-gray-900">
                    {selectedOrder.deliveryAddress || "Not available"}
                  </p>
                </div>
              </div>

              <div>
                <h3 className="mb-3 font-bold text-gray-900">
                  Ordered Products
                </h3>

                <div className="overflow-x-auto rounded-xl border border-gray-200">
                  <table className="w-full min-w-[550px] text-left text-sm">
                    <thead className="bg-gray-50 text-gray-600">
                      <tr>
                        <th className="px-4 py-3">Product</th>
                        <th className="px-4 py-3">Variant</th>
                        <th className="px-4 py-3">Qty</th>
                        <th className="px-4 py-3">Price</th>
                        <th className="px-4 py-3">Subtotal</th>
                      </tr>
                    </thead>

                    <tbody className="divide-y divide-gray-100">
                      {(selectedOrder.items || []).map((item) => (
                        <tr key={item.id}>
                          <td className="px-4 py-3 font-semibold text-gray-900">
                            {item.productName}
                            <p className="mt-1 text-xs font-normal text-gray-500">
                              {item.sku}
                            </p>
                          </td>

                          <td className="px-4 py-3 text-gray-600">
                            {item.color}, {item.size} {item.sizeSystem}
                          </td>

                          <td className="px-4 py-3 text-gray-600">
                            {item.quantity}
                          </td>

                          <td className="px-4 py-3 text-gray-600">
                            {formatCurrency(item.price)}
                          </td>

                          <td className="px-4 py-3 font-semibold text-gray-900">
                            {formatCurrency(item.subtotal)}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="rounded-xl bg-orange-50 p-5">
                <div className="flex justify-between text-sm text-gray-600">
                  <span>Total Amount</span>
                  <span>
                    {formatCurrency(selectedOrder.totalAmount)}
                  </span>
                </div>

                <div className="mt-3 flex justify-between border-t border-orange-200 pt-3 text-lg font-bold text-gray-900">
                  <span>Final Amount</span>
                  <span>
                    {formatCurrency(
                      selectedOrder.finalAmount ??
                        selectedOrder.totalAmount
                    )}
                  </span>
                </div>
              </div>

              {selectedOrder.status === "PENDING" && (
                <button
                  onClick={() => handleCancelOrder(selectedOrder.id)}
                  disabled={cancellingId === selectedOrder.id}
                  className="flex w-full items-center justify-center gap-2 rounded-lg bg-red-500 py-3 font-semibold text-white transition hover:bg-red-600 disabled:opacity-50"
                >
                  <XCircle size={18} />
                  Cancel This Order
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default WholesalerOrderHistory;
