import { useEffect, useState } from "react";

import {
  Package,
  ShoppingBag,
  Clock,
  IndianRupee,
  ArrowRight,
  Bell,
  Tag,
  RotateCcw,
  Loader2,
} from "lucide-react";

import { Link } from "react-router-dom";
import axios from "axios";

import WholesalerHeader from "../../components/wholesaler/WholesalerHeader";
import WholesalerSidebar from "../../components/wholesaler/WholesalerSidebar";

const WholesalerDashboard = () => {
  const [dashboard, setDashboard] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // ==============================
  // LOGGED-IN USER DATA
  // ==============================

  const userName =
    localStorage.getItem("fullName") || "Wholesaler";

  const userId = localStorage.getItem("userId");
  const accessToken = localStorage.getItem("accessToken");

  // ==============================
  // TODAY'S DATE
  // ==============================

  const today = new Date();

  const formattedDate = today.toLocaleDateString("en-IN", {
    weekday: "long",
    day: "2-digit",
    month: "short",
    year: "numeric",
  });

  // ==============================
  // FETCH DASHBOARD DATA
  // ==============================

  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        setLoading(true);
        setError("");

        if (!accessToken) {
          setError("Authentication token not found.");
          return;
        }

        if (!userId) {
          setError("User ID not found.");
          return;
        }

        const response = await axios.get(
          `http://localhost:8080/api/wholesalers/${userId}/dashboard`,
          {
            headers: {
              Authorization: `Bearer ${accessToken}`,
            },
          }
        );

        console.log(
          "Wholesaler Dashboard Response:",
          response.data
        );

        setDashboard(response.data);
      } catch (err) {
        console.error("Dashboard Error:", err);

        setError(
          err.response?.data?.message ||
            "Unable to load dashboard data."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchDashboard();
  }, [accessToken, userId]);

  // ==============================
  // DASHBOARD STATS
  // ==============================

  const stats = [
    {
      title: "Total Products",
      value: dashboard?.totalProducts ?? 0,
      subtitle: "Active products",
      icon: Package,
    },
    {
      title: "Total Orders",
      value: dashboard?.totalOrders ?? 0,
      subtitle: "All orders placed",
      icon: ShoppingBag,
    },
    {
      title: "Pending Orders",
      value: dashboard?.pendingOrders ?? 0,
      subtitle: "Awaiting confirmation",
      icon: Clock,
    },
    {
      title: "Total Spend",
      value: `₹${Number(
        dashboard?.totalSpend ?? 0
      ).toLocaleString("en-IN")}`,
      subtitle: "All time",
      icon: IndianRupee,
    },
  ];

  // ==============================
  // REAL DATA FROM BACKEND
  // ==============================

  const orders = dashboard?.recentOrders ?? [];

  const topProducts = dashboard?.topProducts ?? [];

  const notifications = dashboard?.notifications ?? [];

  // ==============================
  // ORDER STATUS STYLE
  // ==============================

  const getStatusClass = (status) => {
    switch (status?.toUpperCase()) {
      case "PENDING":
        return "bg-orange-50 text-orange-600";

      case "SHIPPED":
      case "DELIVERED":
        return "bg-green-50 text-green-600";

      case "CONFIRMED":
        return "bg-yellow-50 text-yellow-700";

      case "CANCELLED":
        return "bg-red-50 text-red-600";

      default:
        return "bg-gray-100 text-gray-600";
    }
  };

  // ==============================
  // LOADING
  // ==============================

  if (loading) {
    return (
      <div className="min-h-screen bg-[#fafafa]">
        <WholesalerHeader />

        <div className="flex">
          <WholesalerSidebar />

          <main className="flex flex-1 items-center justify-center p-10">
            <div className="flex items-center gap-3 text-[#e85d04]">
              <Loader2
                size={28}
                className="animate-spin"
              />

              <span className="font-semibold">
                Loading dashboard...
              </span>
            </div>
          </main>
        </div>
      </div>
    );
  }

  // ==============================
  // ERROR
  // ==============================

  if (error) {
    return (
      <div className="min-h-screen bg-[#fafafa]">
        <WholesalerHeader />

        <div className="flex">
          <WholesalerSidebar />

          <main className="flex flex-1 items-center justify-center p-10">
            <div className="rounded-xl border border-red-200 bg-white p-8 text-center shadow-sm">
              <p className="font-semibold text-red-600">
                {error}
              </p>

              <button
                type="button"
                onClick={() => window.location.reload()}
                className="mt-4 rounded-lg bg-[#e85d04] px-5 py-2 text-sm font-semibold text-white hover:bg-[#c94f00]"
              >
                Try Again
              </button>
            </div>
          </main>
        </div>
      </div>
    );
  }

  // ==============================
  // MAIN DASHBOARD
  // ==============================

  return (
    <div className="min-h-screen bg-[#fafafa]">
      {/* HEADER */}
      <WholesalerHeader />

      <div className="flex">
        {/* SIDEBAR */}
        <WholesalerSidebar />

        {/* MAIN CONTENT */}
        <main className="min-w-0 flex-1 p-6 lg:p-8">

          {/* PAGE HEADER */}
          <div className="mb-7 flex flex-col justify-between gap-4 lg:flex-row lg:items-center">

            <div>
              <h1 className="text-3xl font-extrabold text-[#171717]">
                Welcome back, {userName}! 👋
              </h1>

              <p className="mt-2 text-sm text-gray-500">
                Here's what's happening with your business today.
              </p>
            </div>

            {/* REAL TODAY DATE */}
            <div className="flex items-center gap-3 rounded-lg border border-gray-200 bg-white px-5 py-3 shadow-sm">
              <span className="text-lg">📅</span>

              <span className="text-sm font-semibold text-gray-700">
                {formattedDate}
              </span>
            </div>
          </div>

          {/* STATS */}
          <div className="mb-7 grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {stats.map((stat) => {
              const Icon = stat.icon;

              return (
                <div
                  key={stat.title}
                  className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm"
                >
                  <div className="flex items-center gap-4">

                    <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-orange-50">
                      <Icon
                        size={28}
                        className="text-[#e85d04]"
                      />
                    </div>

                    <div>
                      <p className="text-sm font-medium text-gray-500">
                        {stat.title}
                      </p>

                      <h2 className="mt-1 text-2xl font-extrabold text-[#171717]">
                        {stat.value}
                      </h2>

                      <p className="mt-1 text-xs text-gray-400">
                        {stat.subtitle}
                      </p>
                    </div>

                  </div>
                </div>
              );
            })}
          </div>

          {/* RECENT ORDERS + TOP PRODUCTS */}
          <div className="grid grid-cols-1 gap-6 xl:grid-cols-[1fr_380px]">

            {/* RECENT ORDERS */}
            <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">

              <div className="flex items-center justify-between border-b border-gray-100 px-6 py-5">
                <h2 className="text-xl font-bold text-[#171717]">
                  Recent Bulk Orders
                </h2>

                <Link
                  to="/wholesaler/orders"
                  className="flex items-center gap-1 text-sm font-semibold text-[#e85d04]"
                >
                  View All Orders
                  <ArrowRight size={16} />
                </Link>
              </div>

              {orders.length === 0 ? (
                <div className="py-12 text-center">
                  <ShoppingBag
                    size={35}
                    className="mx-auto text-gray-300"
                  />

                  <p className="mt-3 text-sm text-gray-500">
                    No orders found.
                  </p>
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[750px]">

                    <thead>
                      <tr className="border-b border-gray-100 text-left">

                        <th className="px-6 py-4 text-xs font-bold text-gray-500">
                          Order ID
                        </th>

                        <th className="px-4 py-4 text-xs font-bold text-gray-500">
                          Date
                        </th>

                        <th className="px-4 py-4 text-xs font-bold text-gray-500">
                          Products
                        </th>

                        <th className="px-4 py-4 text-xs font-bold text-gray-500">
                          Quantity
                        </th>

                        <th className="px-4 py-4 text-xs font-bold text-gray-500">
                          Amount
                        </th>

                        <th className="px-4 py-4 text-xs font-bold text-gray-500">
                          Status
                        </th>

                      </tr>
                    </thead>

                    <tbody>
                      {orders.map((order) => (
                        <tr
                          key={order.id}
                          className="border-b border-gray-100 last:border-0"
                        >

                          <td className="px-6 py-5 text-sm font-bold text-[#171717]">
                            {order.id}
                          </td>

                          <td className="px-4 py-5 text-sm text-gray-600">
                            {order.date}
                          </td>

                          <td className="px-4 py-5 text-sm text-gray-700">
                            {order.products}
                          </td>

                          <td className="px-4 py-5 text-sm text-gray-700">
                            {order.quantity}
                          </td>

                          <td className="px-4 py-5 text-sm font-semibold text-gray-800">
                            ₹{Number(
                              order.amount ?? 0
                            ).toLocaleString("en-IN")}
                          </td>

                          <td className="px-4 py-5">
                            <span
                              className={`rounded-full px-3 py-1 text-xs font-semibold ${getStatusClass(
                                order.status
                              )}`}
                            >
                              {order.status}
                            </span>
                          </td>

                        </tr>
                      ))}
                    </tbody>

                  </table>
                </div>
              )}
            </div>

            {/* TOP PRODUCTS */}
            <div className="rounded-xl border border-gray-200 bg-white shadow-sm">

              <div className="flex items-center justify-between border-b border-gray-100 px-6 py-5">

                <h2 className="text-xl font-bold text-[#171717]">
                  Top Products
                </h2>

                <Link
                  to="/wholesaler/products"
                  className="flex items-center gap-1 text-sm font-semibold text-[#e85d04]"
                >
                  View All
                  <ArrowRight size={16} />
                </Link>

              </div>

              <div className="space-y-5 p-6">

                {topProducts.length === 0 ? (
                  <p className="py-6 text-center text-sm text-gray-500">
                    No products found.
                  </p>
                ) : (
                  topProducts.map((product) => (
                    <div
                      key={product.id || product.name}
                      className="flex items-center gap-4"
                    >

                      <div className="flex h-16 w-16 items-center justify-center rounded-lg bg-gray-50 text-2xl">
                        👟
                      </div>

                      <div>

                        <h3 className="font-semibold text-gray-800">
                          {product.name}
                        </h3>

                        <p className="mt-1 text-sm text-gray-600">
                          ₹{Number(
                            product.price ?? 0
                          ).toLocaleString("en-IN")}
                        </p>

                        <p className="mt-1 text-xs font-semibold text-[#e85d04]">
                          {product.sold ?? 0} pairs sold
                        </p>

                      </div>

                    </div>
                  ))
                )}

              </div>
            </div>

          </div>

          {/* QUICK ACTIONS + NOTIFICATIONS */}
          <div className="mt-6 grid grid-cols-1 gap-6 xl:grid-cols-[1fr_380px]">

            {/* QUICK ACTIONS */}
            <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">

              <h2 className="mb-5 text-xl font-bold text-[#171717]">
                Quick Actions
              </h2>

              <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">

                <Link
                  to="/wholesaler/products"
                  className="rounded-lg border border-gray-100 bg-gray-50 p-4 transition hover:border-orange-200 hover:bg-orange-50"
                >
                  <Package
                    size={25}
                    className="text-[#e85d04]"
                  />

                  <p className="mt-3 text-sm font-bold text-gray-800">
                    Browse Products
                  </p>

                  <p className="mt-1 text-xs text-gray-500">
                    View products
                  </p>
                </Link>

                <Link
                  to="/wholesaler/orders"
                  className="rounded-lg border border-gray-100 bg-gray-50 p-4 transition hover:border-orange-200 hover:bg-orange-50"
                >
                  <ShoppingBag
                    size={25}
                    className="text-[#e85d04]"
                  />

                  <p className="mt-3 text-sm font-bold text-gray-800">
                    Place Bulk Order
                  </p>

                  <p className="mt-1 text-xs text-gray-500">
                    Create new order
                  </p>
                </Link>

                <Link
                  to="/wholesaler/pricing"
                  className="rounded-lg border border-gray-100 bg-gray-50 p-4 transition hover:border-orange-200 hover:bg-orange-50"
                >
                  <Tag
                    size={25}
                    className="text-[#e85d04]"
                  />

                  <p className="mt-3 text-sm font-bold text-gray-800">
                    Pricing & Offers
                  </p>

                  <p className="mt-1 text-xs text-gray-500">
                    Check latest offers
                  </p>
                </Link>

                <Link
                  to="/wholesaler/order-history"
                  className="rounded-lg border border-gray-100 bg-gray-50 p-4 transition hover:border-orange-200 hover:bg-orange-50"
                >
                  <RotateCcw
                    size={25}
                    className="text-[#e85d04]"
                  />

                  <p className="mt-3 text-sm font-bold text-gray-800">
                    Order History
                  </p>

                  <p className="mt-1 text-xs text-gray-500">
                    View all orders
                  </p>
                </Link>

              </div>
            </div>

            {/* NOTIFICATIONS */}
            <div className="rounded-xl border border-gray-200 bg-white shadow-sm">

              <div className="flex items-center justify-between border-b border-gray-100 px-6 py-5">

                <h2 className="text-xl font-bold text-[#171717]">
                  Recent Notifications
                </h2>

                <Bell
                  size={19}
                  className="text-[#e85d04]"
                />

              </div>

              {notifications.length === 0 ? (
                <div className="py-10 text-center">
                  <Bell
                    size={30}
                    className="mx-auto text-gray-300"
                  />

                  <p className="mt-3 text-sm text-gray-500">
                    No notifications.
                  </p>
                </div>
              ) : (
                <div className="divide-y divide-gray-100">

                  {notifications.map((notification, index) => (
                    <div
                      key={notification.id || index}
                      className="flex gap-3 px-6 py-5"
                    >

                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-orange-50">
                        <Bell
                          size={17}
                          className="text-[#e85d04]"
                        />
                      </div>

                      <div>
                        <p className="text-sm font-medium text-gray-700">
                          {notification.message ||
                            notification}
                        </p>

                        <p className="mt-1 text-xs text-gray-400">
                          {notification.time || ""}
                        </p>
                      </div>

                    </div>
                  ))}

                </div>
              )}

            </div>

          </div>

        </main>
      </div>
    </div>
  );
};

export default WholesalerDashboard;