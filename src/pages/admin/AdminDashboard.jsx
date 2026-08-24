import { useState } from "react";

import AdminSidebar from "../../components/admin/AdminSidebar";
import AdminHeader from "../../components/admin/AdminHeader";

import StatCard from "../../components/admin/StatCard";
import RecentOrders from "../../components/admin/RecentOrders";
import WholesalerSummary from "../../components/admin/WholesalerSummary";
import QuickActions from "../../components/admin/QuickActions";

function AdminDashboard() {

  const [activeMenu, setActiveMenu] = useState("dashboard");

  const stats = [
    {
      title: "Total Products",
      value: "250",
      note: "Active products",
      icon: "📦",
    },
    {
      title: "Active Wholesalers",
      value: "48",
      note: "Approved wholesalers",
      icon: "👥",
    },
    {
      title: "Bulk Orders",
      value: "128",
      note: "Total orders",
      icon: "🛒",
    },
    {
      title: "Pending Payment",
      value: "₹95,000",
      note: "Amount to collect",
      icon: "💰",
    },
  ];

  return (
    <div className="min-h-screen bg-[#faf9f7]">

      {/* Sidebar */}
      <AdminSidebar
        activeMenu={activeMenu}
        setActiveMenu={setActiveMenu}
      />

      {/* Main Area */}
      <div className="lg:ml-64">

        {/* Header */}
        <AdminHeader />

        <main className="p-4 md:p-6 lg:p-8">

          {/* Welcome */}
          <div className="mb-7">

            <p className="text-xs font-bold uppercase tracking-[2px] text-orange-600">
              Admin / Distributor
            </p>

            <h1 className="mt-1 text-3xl font-black text-gray-900">
              Welcome back, Ravi Footwear 👋
            </h1>

            <p className="mt-2 text-gray-500">
              Manage your products, wholesalers, bulk orders,
              invoices and payments from one place.
            </p>

          </div>

          {/* Statistics */}
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">

            {stats.map((item) => (
              <StatCard
                key={item.title}
                {...item}
              />
            ))}

          </div>

          {/* Orders + Wholesalers */}
          <div className="mt-6 grid gap-6 xl:grid-cols-[1.7fr_1fr]">

            <RecentOrders />

            <WholesalerSummary />

          </div>

          {/* Quick Actions */}
          <div className="mt-6">

            <QuickActions
              setActiveMenu={setActiveMenu}
            />

          </div>

        </main>

      </div>

    </div>
  );
}

export default AdminDashboard;