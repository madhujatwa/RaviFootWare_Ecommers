import { useEffect, useState } from "react";

import {
  Package,
  ShoppingCart,
  Users,
  Store,
  IndianRupee,
  Clock,
} from "lucide-react";

import {
  getProducts,
  getWholesalers,
  getUsers,
} from "../../api/adminApi";

import AdminHeader from "../../components/admin/AdminHeader";
import AdminSidebar from "../../components/admin/AdminSidebar";

const AdminDashboard = () => {

  // =====================================================
  // DASHBOARD STATES
  // =====================================================

  const [totalProducts, setTotalProducts] = useState(0);
  const [totalWholesalers, setTotalWholesalers] = useState(0);
  const [totalUsers, setTotalUsers] = useState(0);
  const [loading, setLoading] = useState(true);

  // =====================================================
  // FETCH DASHBOARD DATA
  // =====================================================

  useEffect(() => {
    fetchDashboardData();
  }, []);

const fetchDashboardData = async () => {
  try {
    setLoading(true);

    // PRODUCTS
    try {
      const productsResponse = await getProducts();

      const products = Array.isArray(productsResponse.data)
        ? productsResponse.data
        : productsResponse.data?.data || [];

      setTotalProducts(products.length);
    } catch (error) {
      console.error("Product API Error:", error);
      setTotalProducts(0);
    }

    // USERS + WHOLESALERS
// USERS + WHOLESALERS
try {
  const usersResponse = await getUsers();

  console.log("========== USERS DEBUG ==========");
  console.log("STATUS:", usersResponse.status);
  console.log("USERS RESPONSE:", usersResponse.data);

  const users = Array.isArray(usersResponse.data)
    ? usersResponse.data
    : usersResponse.data?.data || [];

  console.log("USERS ARRAY:", users);
  console.log("TOTAL USERS:", users.length);

  const wholesalers = users.filter(
    (user) => user.role === "WHOLESALER"
  );

  console.log("WHOLESALERS:", wholesalers);
  console.log("WHOLESALER COUNT:", wholesalers.length);

  // Total users = all users
  setTotalUsers(users.length);

  // Total wholesalers = only WHOLESALER
  setTotalWholesalers(wholesalers.length);

} catch (error) {
  console.error("Users API Error:", error);
  console.error("STATUS:", error.response?.status);
  console.error("DATA:", error.response?.data);

  setTotalUsers(0);
  setTotalWholesalers(0);
}

  } finally {
    setLoading(false);
  }
};

  // =====================================================
  // STATS
  // =====================================================

  const stats = [
    {
      title: "Total Products",
      value: loading ? "..." : totalProducts,
      icon: Package,
    },

    {
      title: "Total Orders",
      value: "—",
      icon: ShoppingCart,
    },

    {
      title: "Total Users",
      value: loading ? "..." : totalUsers,
      icon: Users,
    },

    {
      title: "Wholesalers",
      value: loading ? "..." : totalWholesalers,
      icon: Store,
    },

    {
      title: "Total Revenue",
      value: "—",
      icon: IndianRupee,
    },

    {
      title: "Pending Orders",
      value: "—",
      icon: Clock,
    },
  ];

  // =====================================================
  // STATUS CLASS
  // =====================================================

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

      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  // =====================================================
  // UI
  // =====================================================

  return (

    <div className="min-h-screen bg-[#fafafa]">

      {/* Header */}
      <AdminHeader />

      <div className="flex">

        {/* Sidebar */}
        <AdminSidebar />

        {/* Main Content */}
        <main className="flex-1 p-8">

          {/* Page Heading */}
          <div className="mb-8">

            <h2 className="text-3xl font-bold text-[#171717]">
              Admin Dashboard
            </h2>

            <p className="mt-1 text-gray-500">
              Manage your FootWare store from here.
            </p>

          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">

            {stats.map((stat) => {

              const Icon = stat.icon;

              return (

                <div
                  key={stat.title}
                  className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
                >

                  <div className="mb-4 flex items-center justify-between">

                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-orange-50 text-[#e85d04]">

                      <Icon size={20} />

                    </div>

                  </div>

                  <p className="text-sm text-gray-500">
                    {stat.title}
                  </p>

                  <h3 className="mt-1 text-2xl font-bold text-[#171717]">
                    {stat.value}
                  </h3>

                </div>

              );

            })}

          </div>

          {/* Recent Orders */}
          <div className="mt-8 rounded-xl border border-gray-200 bg-white shadow-sm">

            <div className="flex items-center justify-between border-b border-gray-200 px-6 py-5">

              <div>

                <h3 className="text-xl font-bold text-[#171717]">
                  Recent Orders
                </h3>

                <p className="mt-1 text-sm text-gray-500">
                  Latest orders placed on FootWare.
                </p>

              </div>

              <button className="text-sm font-semibold text-[#e85d04] hover:underline">
                View All
              </button>

            </div>

            {/* Table */}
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
                      Amount
                    </th>

                    <th className="px-6 py-4 font-medium">
                      Status
                    </th>

                  </tr>

                </thead>

                <tbody className="divide-y divide-gray-100">

                  <tr>

                    <td
                      colSpan="4"
                      className="px-6 py-10 text-center text-sm text-gray-500"
                    >
                      Order data will be connected next.
                    </td>

                  </tr>

                </tbody>

              </table>

            </div>

          </div>

        </main>

      </div>

    </div>

  );
};

export default AdminDashboard;