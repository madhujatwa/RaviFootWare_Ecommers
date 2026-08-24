import {
  LayoutDashboard,
  Package,
  ShoppingCart,
  Users,
  Tag,
  UserRound,
  LogOut,
} from "lucide-react";

import { useNavigate } from "react-router-dom";

const WholesalerDashboard = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");

    navigate("/login", { replace: true });
  };

  return (
    <div className="min-h-screen bg-gray-100">

      {/* ================= HEADER ================= */}

      <header className="flex items-center justify-between bg-white px-6 py-4 shadow-sm">

        <div>
          <h1 className="text-2xl font-extrabold text-gray-900">
            Foot<span className="text-[#e85d04]">Ware</span>
          </h1>

          <p className="text-xs text-gray-500">
            Wholesaler Panel
          </p>
        </div>

        <button
          onClick={handleLogout}
          className="flex items-center gap-2 rounded-md bg-gray-900 px-4 py-2 text-sm font-semibold text-white transition hover:bg-[#e85d04]"
        >
          <LogOut size={17} />
          Logout
        </button>

      </header>


      {/* ================= CONTENT ================= */}

      <main className="mx-auto max-w-[1200px] px-6 py-8">

        <div className="mb-8">

          <p className="text-xs font-semibold uppercase tracking-[2px] text-[#e85d04]">
            Wholesaler
          </p>

          <h2 className="mt-1 text-3xl font-extrabold text-gray-900">
            Dashboard
          </h2>

          <p className="mt-2 text-sm text-gray-500">
            Manage your products, bulk orders and customers.
          </p>

        </div>


        {/* ================= CARDS ================= */}

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">

          <DashboardCard
            icon={<Package size={24} />}
            title="Products"
            value="0"
          />

          <DashboardCard
            icon={<ShoppingCart size={24} />}
            title="Bulk Orders"
            value="0"
          />

          <DashboardCard
            icon={<Users size={24} />}
            title="Customers"
            value="0"
          />

          <DashboardCard
            icon={<Tag size={24} />}
            title="Special Pricing"
            value="0"
          />

        </div>


        {/* ================= MODULES ================= */}

        <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">

          <ModuleCard
            icon={<Package size={22} />}
            title="Products"
            description="Browse and manage available footwear products."
          />

          <ModuleCard
            icon={<ShoppingCart size={22} />}
            title="Bulk Orders"
            description="Create and manage your wholesale orders."
          />

          <ModuleCard
            icon={<Users size={22} />}
            title="Customers"
            description="View your customer information."
          />

          <ModuleCard
            icon={<Tag size={22} />}
            title="Pricing"
            description="Check wholesale and bulk pricing."
          />

          <ModuleCard
            icon={<UserRound size={22} />}
            title="Profile"
            description="Manage your wholesaler profile."
          />

        </div>

      </main>

    </div>
  );
};


// ================= DASHBOARD CARD =================

const DashboardCard = ({
  icon,
  title,
  value,
}) => {
  return (
    <div className="rounded-lg border border-gray-200 bg-white p-5 shadow-sm">

      <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-lg bg-orange-50 text-[#e85d04]">
        {icon}
      </div>

      <p className="text-sm text-gray-500">
        {title}
      </p>

      <p className="mt-1 text-2xl font-bold text-gray-900">
        {value}
      </p>

    </div>
  );
};


// ================= MODULE CARD =================

const ModuleCard = ({
  icon,
  title,
  description,
}) => {
  return (
    <div className="cursor-pointer rounded-lg border border-gray-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md">

      <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-[#171717] text-white">
        {icon}
      </div>

      <h3 className="font-bold text-gray-900">
        {title}
      </h3>

      <p className="mt-2 text-sm leading-6 text-gray-500">
        {description}
      </p>

    </div>
  );
};

export default WholesalerDashboard;