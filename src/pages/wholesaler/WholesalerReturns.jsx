
import { useEffect, useMemo, useState } from "react";
import { RotateCcw, Package, Clock, CheckCircle, XCircle, Plus, X, Loader2, AlertCircle } from "lucide-react";
import axiosClient from "../../api/axiosClient";
import returnApi from "../../api/returnApi";

const reasons = [
  "Damaged Product",
  "Wrong Product Received",
  "Size Issue",
  "Quality Issue",
  "Other",
];

const statusColors = {
  REQUESTED: "bg-yellow-500/15 text-yellow-400",
  APPROVED: "bg-blue-500/15 text-blue-400",
  REJECTED: "bg-red-500/15 text-red-400",
  RECEIVED: "bg-purple-500/15 text-purple-400",
  COMPLETED: "bg-green-500/15 text-green-400",
};

export default function WholesalerReturns() {
  const wholesalerId = localStorage.getItem("userId");

  const [orders, setOrders] = useState([]);
  const [returns, setReturns] = useState([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [selectedReturn, setSelectedReturn] = useState(null);
  const [detailsLoading, setDetailsLoading] = useState(false);
  const [reason, setReason] = useState("");
  const [description, setDescription] = useState("");
  const [quantities, setQuantities] = useState({});

  const loadData = async () => {
    if (!wholesalerId) {
      setError("Wholesaler ID nahi mila. Please login again.");
      setLoading(false);
      return;
    }

    try {
      setLoading(true);
      setError("");

      const [ordersRes, returnsRes] = await Promise.all([
        axiosClient.get(`/orders/wholesaler/${wholesalerId}`),
        returnApi.getWholesalerReturns(wholesalerId),
      ]);

      setOrders(Array.isArray(ordersRes.data) ? ordersRes.data : []);
      setReturns(Array.isArray(returnsRes.data) ? returnsRes.data : []);
    } catch (err) {
      console.error("Returns page loading error:", err);
      setError(
        err.response?.data?.message ||
        err.response?.data ||
        "Returns data load nahi ho paya."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const deliveredOrders = useMemo(
    () => orders.filter((order) => order.status === "DELIVERED"),
    [orders]
  );

const alreadyReturnedQuantities = useMemo(() => {
  const quantityMap = {};

  returns.forEach((returnRequest) => {
    if (returnRequest.status === "REJECTED") return;

    (returnRequest.items || []).forEach((item) => {
      const orderItemId = item.orderItemId;

      quantityMap[orderItemId] =
        (quantityMap[orderItemId] || 0) + item.quantity;
    });
  });

  return quantityMap;
}, [returns]);

const getRemainingQuantity = (orderItem) => {
  const alreadyReturned =
    alreadyReturnedQuantities[orderItem.id] || 0;

  return Math.max(0, orderItem.quantity - alreadyReturned);
};

  const stats = [
    {
      label: "Delivered Orders",
      value: deliveredOrders.length,
      icon: Package,
      color: "text-orange-400",
    },
    {
      label: "Total Returns",
      value: returns.length,
      icon: RotateCcw,
      color: "text-blue-400",
    },
    {
      label: "Pending Requests",
      value: returns.filter((r) => r.status === "REQUESTED").length,
      icon: Clock,
      color: "text-yellow-400",
    },
    {
      label: "Completed Returns",
      value: returns.filter((r) => r.status === "COMPLETED").length,
      icon: CheckCircle,
      color: "text-green-400",
    },
  ];

  const openReturnForm = (order) => {
    setSelectedOrder(order);
    setReason("");
    setDescription("");
    setQuantities({});
    setError("");
    setSuccess("");
  };

  const openReturnDetails = async (returnId) => {
    try {
      setDetailsLoading(true);
      setSelectedReturn(null);
      setError("");

      const response = await axiosClient.get(`/returns/${returnId}`);
      setSelectedReturn(response.data);
    } catch (err) {
      console.error("Return details error:", err);
      setError(
        err.response?.data?.message ||
        (typeof err.response?.data === "string"
          ? err.response.data
          : "Return details load nahi ho payi.")
      );
    } finally {
      setDetailsLoading(false);
    }
  };

  const updateQuantity = (itemId, value, maxQuantity) => {
    const quantity = Math.max(
      0,
      Math.min(Number(value) || 0, maxQuantity)
    );

    setQuantities((previous) => ({
      ...previous,
      [itemId]: quantity,
    }));
  };

  const submitReturn = async (e) => {
    e.preventDefault();

    if (!reason) {
      setError("Please return reason select karo.");
      return;
    }

    const items = Object.entries(quantities)
      .filter(([, quantity]) => quantity > 0)
      .map(([orderItemId, quantity]) => ({
        orderItemId: Number(orderItemId),
        quantity,
      }));

    if (items.length === 0) {
      setError("Kam se kam ek product select karo.");
      return;
    }

    try {
      setSubmitting(true);
      setError("");

      const payload = {
        orderId: selectedOrder.id,
        reason,
        description,
        items,
      };

      await returnApi.createReturn(wholesalerId, payload);

      setSuccess("Return request successfully submit ho gayi.");
      setSelectedOrder(null);
      await loadData();
    } catch (err) {
      console.error("Create return error:", err);
      setError(
        err.response?.data?.message ||
        (typeof err.response?.data === "string"
          ? err.response.data
          : "Return request submit nahi hui.")
      );
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#090909] text-white flex items-center justify-center">
        <Loader2 className="animate-spin text-orange-500" size={35} />
        <span className="ml-3">Loading returns...</span>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#090909] text-white p-4 md:p-8">
      <div className="max-w-7xl mx-auto">

        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-bold">
              Product <span className="text-orange-500">Returns</span>
            </h1>
            <p className="text-gray-400 mt-2">
              Manage your delivered orders and return requests.
            </p>
          </div>

          <button
            onClick={loadData}
            className="flex items-center justify-center gap-2 px-4 py-2 rounded-lg border border-gray-700 hover:border-orange-500 transition"
          >
            <RotateCcw size={17} />
            Refresh
          </button>
        </div>

        {error && !selectedOrder && (
          <div className="mb-5 p-4 rounded-lg bg-red-500/10 border border-red-500/30 text-red-400 flex gap-2">
            <AlertCircle size={20} />
            {String(error)}
          </div>
        )}

        {success && (
          <div className="mb-5 p-4 rounded-lg bg-green-500/10 border border-green-500/30 text-green-400">
            {success}
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 mb-9">
          {stats.map((stat) => {
            const Icon = stat.icon;

            return (
              <div
                key={stat.label}
                className="bg-[#151515] border border-gray-800 rounded-xl p-5"
              >
                <div className="flex items-center justify-between">
                  <p className="text-gray-400 text-sm">{stat.label}</p>
                  <Icon className={stat.color} size={23} />
                </div>
                <h2 className="text-3xl font-bold mt-3">{stat.value}</h2>
              </div>
            );
          })}
        </div>

        <section className="mb-10">
          <div className="flex items-center gap-2 mb-5">
            <Package className="text-orange-500" />
            <h2 className="text-xl font-semibold">Eligible Orders</h2>
          </div>

          {deliveredOrders.length === 0 ? (
            <div className="bg-[#151515] border border-gray-800 rounded-xl p-8 text-center">
              <Package size={40} className="mx-auto text-gray-600 mb-3" />
              <p className="text-gray-300">No delivered orders available for return.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              {deliveredOrders.map((order) => (
                <div
                  key={order.id}
                  className="bg-[#151515] border border-gray-800 rounded-xl p-5"
                >
                  <div className="flex justify-between gap-3">
                    <div>
                      <p className="text-xs text-gray-500">ORDER NUMBER</p>
                      <h3 className="font-semibold mt-1">
                        {order.orderNumber}
                      </h3>
                    </div>
                    <span className="h-fit text-xs px-3 py-1 rounded-full bg-green-500/15 text-green-400">
                      DELIVERED
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-3 mt-5 text-sm">
                    <div>
                      <p className="text-gray-500">Total Amount</p>
                      <p className="font-semibold mt-1">
                        ₹{Number(order.finalAmount ?? order.totalAmount ?? 0).toLocaleString("en-IN")}
                      </p>
                    </div>
                    <div>
                      <p className="text-gray-500">Products</p>
                      <p className="font-semibold mt-1">
                        {order.items?.length || 0} items
                      </p>
                    </div>
                  </div>

                  <button
                    onClick={() => openReturnForm(order)}
                    className="w-full mt-5 bg-orange-500 hover:bg-orange-600 text-black font-semibold py-2.5 rounded-lg flex items-center justify-center gap-2 transition"
                  >
                    <Plus size={18} />
                    Request Return
                  </button>
                </div>
              ))}
            </div>
          )}
        </section>

        <section>
          <div className="flex items-center gap-2 mb-5">
            <RotateCcw className="text-orange-500" />
            <h2 className="text-xl font-semibold">Return History</h2>
          </div>

          {returns.length === 0 ? (
            <div className="bg-[#151515] border border-gray-800 rounded-xl p-8 text-center text-gray-400">
              No return requests found.
            </div>
          ) : (
            <div className="overflow-x-auto bg-[#151515] border border-gray-800 rounded-xl">
              <table className="w-full text-left min-w-[800px]">
                <thead className="bg-[#202020] text-gray-400 text-sm">
                  <tr>
                    <th className="p-4">Return ID</th>
                    <th className="p-4">Order</th>
                    <th className="p-4">Reason</th>
                    <th className="p-4">Amount</th>
                    <th className="p-4">Status</th>
                    <th className="p-4">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {returns.map((item) => (
                    <tr key={item.id} className="border-t border-gray-800">
                      <td className="p-4 font-medium">{item.returnNumber}</td>
                      <td className="p-4">{item.orderNumber}</td>
                      <td className="p-4 text-gray-300">{item.reason}</td>
                      <td className="p-4">
                        ₹{Number(item.totalAmount || 0).toLocaleString("en-IN")}
                      </td>
                      <td className="p-4">
                        <span className={`px-3 py-1 rounded-full text-xs font-medium ${statusColors[item.status] || "bg-gray-700 text-gray-300"}`}>
                          {item.status}
                        </span>
                      </td>
                      <td className="p-4">
                        <button
                          type="button"
                          onClick={() => openReturnDetails(item.id)}
                          className="px-3 py-2 rounded-lg border border-orange-500/40 text-orange-400 hover:bg-orange-500 hover:text-black transition text-sm"
                        >
                          View Details
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </div>

      {selectedOrder && (
        <div className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-3">
          <div className="bg-[#171717] border border-gray-700 rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">

            <div className="sticky top-0 bg-[#171717] border-b border-gray-800 p-5 flex justify-between items-center">
              <div>
                <h2 className="text-xl font-bold">Request Product Return</h2>
                <p className="text-gray-400 text-sm mt-1">
                  Order: {selectedOrder.orderNumber}
                </p>
              </div>
              <button
                onClick={() => setSelectedOrder(null)}
                className="text-gray-400 hover:text-white"
              >
                <X size={22} />
              </button>
            </div>

            <form onSubmit={submitReturn} className="p-5 space-y-5">

              {error && (
                <div className="p-3 rounded-lg bg-red-500/10 text-red-400 text-sm">
                  {String(error)}
                </div>
              )}

              <div>
                <label className="block text-sm font-medium mb-3">
                  Select Products and Quantity
                </label>

                <div className="space-y-3">
                  {(selectedOrder.items || []).map((item) => (
                    <div
                      key={item.id}
                      className="bg-[#222] border border-gray-700 rounded-lg p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                    >
                      <div>
                        <p className="font-medium">{item.productName}</p>
                        <p className="text-gray-400 text-sm mt-1">
                          SKU: {item.sku || "-"} | Color: {item.color || "-"} | Size: {item.size ?? "-"}
                        </p>
                        <p className="text-gray-500 text-xs mt-1">
                          Ordered: {item.quantity}
                        </p>
                        <p className="text-green-400 text-xs mt-1">
  Remaining Returnable: {getRemainingQuantity(item)}
</p>
                      </div>

                      <div className="flex items-center gap-3">
                        <label className="text-sm text-gray-400">Return Qty</label>
                       <input
  type="number"
  min="0"
  max={getRemainingQuantity(item)}
  disabled={getRemainingQuantity(item) === 0}
  value={quantities[item.id] ?? 0}
  onChange={(e) =>
    updateQuantity(
      item.id,
      e.target.value,
      getRemainingQuantity(item)
    )
  }
  className="w-20 bg-[#111] border border-gray-600 rounded-lg px-3 py-2 outline-none focus:border-orange-500 disabled:opacity-40"
/>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">
                  Return Reason *
                </label>
                <select
                  required
                  value={reason}
                  onChange={(e) => setReason(e.target.value)}
                  className="w-full bg-[#222] border border-gray-700 rounded-lg p-3 outline-none focus:border-orange-500"
                >
                  <option value="">Select reason</option>
                  {reasons.map((r) => (
                    <option key={r} value={r}>{r}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">
                  Description
                </label>
                <textarea
                  rows="3"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Explain the issue with the product..."
                  className="w-full bg-[#222] border border-gray-700 rounded-lg p-3 outline-none focus:border-orange-500 resize-none"
                />
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="w-full bg-orange-500 hover:bg-orange-600 disabled:opacity-50 text-black font-bold py-3 rounded-lg flex justify-center items-center gap-2"
              >
                {submitting ? (
                  <>
                    <Loader2 className="animate-spin" size={18} />
                    Submitting...
                  </>
                ) : (
                  "Submit Return Request"
                )}
              </button>
            </form>
          </div>
        </div>
      )}

      {detailsLoading && (
        <div className="fixed inset-0 z-[60] bg-black/80 flex items-center justify-center">
          <Loader2 className="animate-spin text-orange-500" size={35} />
          <span className="ml-3 text-white">Loading return details...</span>
        </div>
      )}

      {selectedReturn && (
        <div className="fixed inset-0 z-[60] bg-black/80 flex items-center justify-center p-3">
          <div className="bg-[#171717] border border-gray-700 rounded-2xl w-full max-w-3xl max-h-[90vh] overflow-y-auto">
            <div className="sticky top-0 z-10 bg-[#171717] border-b border-gray-800 p-5 flex justify-between items-center">
              <div>
                <h2 className="text-xl font-bold">
                  Return <span className="text-orange-500">Details</span>
                </h2>
                <p className="text-gray-400 text-sm mt-1">
                  {selectedReturn.returnNumber || `Return #${selectedReturn.id}`}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedReturn(null)}
                className="text-gray-400 hover:text-white"
                aria-label="Close return details"
              >
                <X size={22} />
              </button>
            </div>

            <div className="p-5 space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="bg-[#222] rounded-xl p-4">
                  <p className="text-gray-500 text-xs">ORDER NUMBER</p>
                  <p className="font-semibold mt-2">
                    {selectedReturn.orderNumber || "-"}
                  </p>
                </div>

                <div className="bg-[#222] rounded-xl p-4">
                  <p className="text-gray-500 text-xs">RETURN STATUS</p>
                  <span className={`inline-block mt-2 px-3 py-1 rounded-full text-xs font-semibold ${
                    statusColors[selectedReturn.status] || "bg-gray-700 text-gray-300"
                  }`}>
                    {selectedReturn.status || "UNKNOWN"}
                  </span>
                </div>

                <div className="bg-[#222] rounded-xl p-4">
                  <p className="text-gray-500 text-xs">RETURN REASON</p>
                  <p className="font-medium mt-2">
                    {selectedReturn.reason || "-"}
                  </p>
                </div>

                <div className="bg-[#222] rounded-xl p-4">
                  <p className="text-gray-500 text-xs">REQUESTED DATE</p>
                  <p className="font-medium mt-2">
                    {selectedReturn.requestedAt
                      ? new Date(selectedReturn.requestedAt).toLocaleString("en-IN")
                      : "-"}
                  </p>
                </div>
              </div>

              <div>
                <h3 className="font-semibold text-lg mb-3">Returned Products</h3>
                {!selectedReturn.items?.length ? (
                  <p className="text-gray-400 bg-[#222] p-4 rounded-lg">
                    No product details available.
                  </p>
                ) : (
                  <div className="space-y-3">
                    {selectedReturn.items.map((item) => (
                      <div
                        key={item.id}
                        className="bg-[#222] border border-gray-800 rounded-xl p-4"
                      >
                        <div className="flex flex-col sm:flex-row sm:justify-between gap-3">
                          <div>
                            <p className="font-semibold">
                              {item.productName || "Product"}
                            </p>
                            <p className="text-gray-400 text-sm mt-1">
                              SKU: {item.sku || "-"}
                            </p>
                            <p className="text-gray-400 text-sm">
                              Color: {item.color || "-"} | Size: {item.size ?? "-"}
                            </p>
                          </div>
                          <div className="sm:text-right">
                            <p className="text-gray-400 text-sm">
                              Quantity: {item.quantity ?? 0}
                            </p>
                            <p className="text-gray-400 text-sm">
                              Price: ₹{Number(item.price || 0).toLocaleString("en-IN")}
                            </p>
                            <p className="text-orange-400 font-semibold mt-1">
                              ₹{Number(item.subtotal ?? (Number(item.price || 0) * Number(item.quantity || 0))).toLocaleString("en-IN")}
                            </p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="bg-orange-500/10 border border-orange-500/30 rounded-xl p-4 flex justify-between items-center gap-3">
                <span className="font-semibold">Total Return Amount</span>
                <span className="text-xl font-bold text-orange-400">
                  ₹{Number(selectedReturn.totalAmount || 0).toLocaleString("en-IN")}
                </span>
              </div>

              <div>
                <h3 className="font-semibold mb-2">Description</h3>
                <p className="text-gray-400 bg-[#222] rounded-lg p-4 text-sm whitespace-pre-wrap">
                  {selectedReturn.description || "No description provided."}
                </p>
              </div>

              <div>
                <h3 className="font-semibold mb-2">Admin Note</h3>
                <p className="text-gray-400 bg-[#222] rounded-lg p-4 text-sm whitespace-pre-wrap">
                  {selectedReturn.adminNote || "No admin note available yet."}
                </p>
              </div>

              <div>
                <h3 className="font-semibold text-lg mb-4">Return Status Timeline</h3>
                {selectedReturn.status === "REJECTED" ? (
                  <div className="space-y-4">
                    <div className="flex gap-3 items-start">
                      <CheckCircle className="text-green-500 mt-1" size={20} />
                      <div>
                        <p className="font-medium">Return Requested</p>
                        <p className="text-gray-500 text-xs">
                          {selectedReturn.requestedAt
                            ? new Date(selectedReturn.requestedAt).toLocaleString("en-IN")
                            : "Request submitted"}
                        </p>
                      </div>
                    </div>
                    <div className="flex gap-3 items-start">
                      <XCircle className="text-red-500 mt-1" size={20} />
                      <div>
                        <p className="font-medium text-red-400">Return Rejected</p>
                        <p className="text-gray-500 text-xs">
                          {selectedReturn.reviewedAt
                            ? new Date(selectedReturn.reviewedAt).toLocaleString("en-IN")
                            : "Request reviewed"}
                        </p>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {[
                      {
                        status: "REQUESTED",
                        label: "Return Requested",
                        description: "Your return request has been submitted."
                      },
                      {
                        status: "APPROVED",
                        label: "Return Approved",
                        description: "Admin has approved your request."
                      },
                      {
                        status: "RECEIVED",
                        label: "Product Received",
                        description: "Returned product has been received."
                      },
                      {
                        status: "COMPLETED",
                        label: "Return Completed",
                        description: "Return process has been completed."
                      }
                    ].map((step, index) => {
                      const statusOrder = [
                        "REQUESTED",
                        "APPROVED",
                        "RECEIVED",
                        "COMPLETED"
                      ];
                      const currentIndex = statusOrder.indexOf(selectedReturn.status);
                      const isCompleted = currentIndex >= index;

                      return (
                        <div key={step.status} className="flex gap-3 items-start">
                          <div className={`w-7 h-7 rounded-full flex items-center justify-center ${
                            isCompleted
                              ? "bg-green-500/20 text-green-400"
                              : "bg-gray-800 text-gray-500"
                          }`}>
                            {isCompleted
                              ? <CheckCircle size={17} />
                              : <Clock size={17} />}
                          </div>
                          <div>
                            <p className={`font-medium ${
                              isCompleted ? "text-white" : "text-gray-500"
                            }`}>
                              {step.label}
                            </p>
                            <p className="text-gray-500 text-xs mt-1">
                              {step.description}
                            </p>
                            {step.status === "REQUESTED" && selectedReturn.requestedAt && (
                              <p className="text-gray-500 text-xs mt-1">
                                {new Date(selectedReturn.requestedAt).toLocaleString("en-IN")}
                              </p>
                            )}
                            {step.status !== "REQUESTED" &&
                              step.status === selectedReturn.status &&
                              selectedReturn.reviewedAt && (
                                <p className="text-gray-500 text-xs mt-1">
                                  {new Date(selectedReturn.reviewedAt).toLocaleString("en-IN")}
                                </p>
                              )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>

              <button
                type="button"
                onClick={() => setSelectedReturn(null)}
                className="w-full bg-orange-500 hover:bg-orange-600 text-black font-bold py-3 rounded-lg transition"
              >
                Close Details
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
