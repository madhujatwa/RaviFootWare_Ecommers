import { NavLink, useNavigate } from "react-router-dom";

import {
  LayoutDashboard,
  Package,
  ShoppingCart,
  Tag,
  User,
  LogOut,
  History,
  RotateCcw,
  CreditCard,
  MapPin,
  Bell,
  CircleHelp,
} from "lucide-react";

const WholesalerSidebar = () => {
  const navigate = useNavigate();

  const menuItems = [
    {
      name: "Dashboard",
      path: "/wholesaler/dashboard",
      icon: LayoutDashboard,
    },
    {
      name: "Products",
      path: "/wholesaler/products",
      icon: Package,
    },
    {
      name: "Bulk Orders",
      path: "/wholesaler/orders",
      icon: ShoppingCart,
    },
    {
      name: "Order History",
      path: "/wholesaler/order-history",
      icon: History,
    },
    {
      name: "Pricing & Offers",
      path: "/wholesaler/pricing",
      icon: Tag,
    },
    {
      name: "Returns",
      path: "/wholesaler/returns",
      icon: RotateCcw,
    },
    {
      name: "Payments",
      path: "/wholesaler/payments",
      icon: CreditCard,
    },
    {
      name: "Store Locator",
      path: "/wholesaler/store-locator",
      icon: MapPin,
    },
    {
      name: "Notifications",
      path: "/wholesaler/notifications",
      icon: Bell,
    },
    {
      name: "Profile",
      path: "/wholesaler/profile",
      icon: User,
    },
    {
      name: "Help & Support",
      path: "/wholesaler/help",
      icon: CircleHelp,
    },
  ];

const handleLogout = () => {
  localStorage.removeItem("accessToken");
  localStorage.removeItem("tokenType");
  localStorage.removeItem("userId");
  localStorage.removeItem("fullName");
  localStorage.removeItem("email");
  localStorage.removeItem("role");

  navigate("/login", { replace: true });
};

  return (
    <aside className="flex min-h-screen w-[260px] flex-col border-r border-gray-200 bg-white">

      {/* Navigation */}

      <nav className="flex-1 space-y-1 p-4">

        {menuItems.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium transition-all ${
                  isActive
                    ? "bg-[#e85d04] text-white"
                    : "text-gray-700 hover:bg-orange-50 hover:text-[#e85d04]"
                }`
              }
            >
              <Icon size={19} />

              <span>
                {item.name}
              </span>
            </NavLink>
          );
        })}

      </nav>

      {/* Wholesale Inquiry */}

      <div className="mx-4 mb-4 rounded-lg border border-orange-100 bg-orange-50 p-4">

        <div className="mb-2 text-xl">
          🏪
        </div>

        <h3 className="text-sm font-bold text-gray-900">
          Wholesale Inquiry?
        </h3>

        <p className="mt-1 text-xs text-gray-600">
          Get special prices for bulk orders
        </p>

        <button
          type="button"
          className="mt-4 w-full rounded-md bg-[#e85d04] px-3 py-2 text-xs font-semibold text-white transition hover:bg-[#c94f00]"
        >
          Apply for Wholesale →
        </button>

      </div>

      {/* Logout */}

      <div className="border-t border-gray-200 p-4">

        <button
          type="button"
          onClick={handleLogout}
          className="flex w-full items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium text-red-600 transition hover:bg-red-50"
        >
          <LogOut size={19} />

          <span>
            Logout
          </span>
        </button>

      </div>

    </aside>
  );
};

export default WholesalerSidebar;