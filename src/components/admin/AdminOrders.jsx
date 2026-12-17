import { useState } from "react";
import { Search, Eye, Package } from "lucide-react";
import { Link } from "react-router-dom";

import AdminHeader from "../../components/admin/AdminHeader";
import AdminSidebar from "../../components/admin/AdminSidebar";

const AdminOrders = () => {
  const [statusFilter, setStatusFilter] = useState("");

  const orders = [
    {
      id: "#FW1001",
      customer: "Rahul Sharma",
      type: "Customer",
      date: "02 Sep 2026",
      items: 2,
      amount: "₹2,499",
      status: "Delivered",
    },
    {
      id: "#FW1002",
      customer: "Amit Patel",
      type: "Customer",
      date: "02 Sep 2026",
      items: 3,
      amount: "₹4,999",
      status: "Processing",
    },
    {
      id: "#FW1003",
      customer: "Neha Singh",
      type: "Customer",
      date: "01 Sep 2026",
      items: 1,
      amount: "₹1,999",
      status: "Pending",
    },
    {
      id: "#FW1004",
      customer: "Vikas Jain",
      type: "Wholesaler",
      date: "01 Sep 2026",
      items: 25,
      amount: "₹28,500",
      status: "Shipped",
    },
    {
      id: "#FW1005",
      customer: "Rohit Gupta",
      type: "Wholesaler",
      date: "31 Aug 2026",
      items: 50,
      amount: "₹52,000",
      status: "Pending",
    },
    {
      id: "#FW1006",
      customer: "Priya Verma",
      type: "Customer",
      date: "30 Aug 2026",
      items: 2,
      amount: "₹3,499",
      status: "Cancelled",
    },
  ];

  const filteredOrders = statusFilter
    ? orders.filter((order) => order.status === statusFilter)
    : orders;

  const getStatusClass = (status) => {
    switch (status) {
      case "Delivered":
        return "bg-green-100 text-green-700";

      case "Processing":
        return "bg-blue-100 text-blue-700";

      case "Pending":
        return "bg-orange-100 text-orange-700";

      case "Shipped":
        return "bg-purple-100 text-purple-700";

      case "Cancelled":
        return "bg-red-100 text-red-700";

      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  return (
    <div className="min-h-screen bg-[#fafafa]">

      <AdminHeader />

      <div className="flex">

        <AdminSidebar />

        <main className="flex-1 p-8">

          {/* Page Header */}
          <div className="mb-8">

            <h2 className="text-3xl font-bold text-[#171717]">
              Orders
            </h2>

            <p className="mt-1 text-gray-500">
              Manage customer and wholesale orders.
            </p>

          </div>

          {/* Filters */}
          <div className="mb-6 rounded-xl border border-gray-200 bg-white p-5 shadow-sm">

            <div className="flex flex-col gap-4 md:flex-row">

              {/* Search */}
              <div className="relative flex-1">

                <Search
                  size={19}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                />

                <input
                  type="text"
                  placeholder="Search order ID or customer..."
                  className="w-full rounded-lg border border-gray-300 py-3 pl-10 pr-4 text-sm outline-none transition focus:border-[#e85d04] focus:ring-1 focus:ring-[#e85d04]"
                />

              </div>

              {/* Status */}
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="rounded-lg border border-gray-300 bg-white px-4 py-3 text-sm text-gray-600 outline-none focus:border-[#e85d04]"
              >
                <option value="">All Status</option>
                <option value="Pending">Pending</option>
                <option value="Processing">Processing</option>
                <option value="Shipped">Shipped</option>
                <option value="Delivered">Delivered</option>
                <option value="Cancelled">Cancelled</option>
              </select>

            </div>

          </div>

          {/* Orders Table */}
          <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">

            <div className="border-b border-gray-200 px-6 py-5">

              <div className="flex items-center gap-3">

                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-orange-50 text-[#e85d04]">
                  <Package size={20} />
                </div>

                <div>
                  <h3 className="text-xl font-bold text-[#171717]">
                    All Orders
                  </h3>

                  <p className="text-sm text-gray-500">
                    Total {filteredOrders.length} orders
                  </p>
                </div>

              </div>

            </div>

            <div className="overflow-x-auto">

              <table className="w-full text-left">

                <thead className="bg-gray-50 text-sm text-gray-500">

                  <tr>

                    <th className="px-6 py-4 font-medium">
                      Order ID
                    </th>

                    <th className="px-6 py-4 font-medium">
                      Customer
                    </th>

                    <th className="px-6 py-4 font-medium">
                      Type
                    </th>

                    <th className="px-6 py-4 font-medium">
                      Date
                    </th>

                    <th className="px-6 py-4 font-medium">
                      Items
                    </th>

                    <th className="px-6 py-4 font-medium">
                      Amount
                    </th>

                    <th className="px-6 py-4 font-medium">
                      Status
                    </th>

                    <th className="px-6 py-4 text-center font-medium">
                      Action
                    </th>

                  </tr>

                </thead>

                <tbody className="divide-y divide-gray-100">

                  {filteredOrders.map((order) => (

                    <tr
                      key={order.id}
                      className="transition hover:bg-gray-50"
                    >

                      {/* Order ID */}
                      <td className="px-6 py-4">

                        <span className="text-sm font-semibold text-[#171717]">
                          {order.id}
                        </span>

                      </td>

                      {/* Customer */}
                      <td className="px-6 py-4">

                        <p className="text-sm font-semibold text-gray-800">
                          {order.customer}
                        </p>

                      </td>

                      {/* Type */}
                      <td className="px-6 py-4">

                        <span
                          className={`rounded-full px-3 py-1 text-xs font-semibold ${
                            order.type === "Wholesaler"
                              ? "bg-orange-100 text-[#e85d04]"
                              : "bg-gray-100 text-gray-600"
                          }`}
                        >
                          {order.type}
                        </span>

                      </td>

                      {/* Date */}
                      <td className="px-6 py-4 text-sm text-gray-600">
                        {order.date}
                      </td>

                      {/* Items */}
                      <td className="px-6 py-4 text-sm text-gray-600">
                        {order.items}
                      </td>

                      {/* Amount */}
                      <td className="px-6 py-4 text-sm font-semibold text-gray-800">
                        {order.amount}
                      </td>

                      {/* Status */}
                      <td className="px-6 py-4">

                        <span
                          className={`rounded-full px-3 py-1 text-xs font-semibold ${getStatusClass(
                            order.status
                          )}`}
                        >
                          {order.status}
                        </span>

                      </td>

                      {/* Action */}
                      <td className="px-6 py-4">

                        <div className="flex justify-center">

                          <Link
                            to={`/admin/orders/${order.id.replace("#", "")}`}
                            className="flex h-9 w-9 items-center justify-center rounded-lg text-gray-500 transition hover:bg-orange-50 hover:text-[#e85d04]"
                            title="View Order"
                          >
                            <Eye size={18} />
                          </Link>

                        </div>

                      </td>

                    </tr>

                  ))}

                </tbody>

              </table>

            </div>

          </div>

        </main>

      </div>

    </div>
  );
};

export default AdminOrders;