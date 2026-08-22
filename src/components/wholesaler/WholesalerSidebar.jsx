import { NavLink, useNavigate } from "react-router-dom";

import {
  LayoutDashboard,
  Package,
  ShoppingCart,
  Tag,
  User,
  LogOut,
  X,
} from "lucide-react";

const WholesalerSidebar = ({ mobileOpen, setMobileOpen }) => {

  const navigate = useNavigate();

  const menuItems = [
    {
      name: "Dashboard",
      path: "/wholesaler",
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
      name: "Pricing",
      path: "/wholesaler/pricing",
      icon: Tag,
    },
    {
      name: "Profile",
      path: "/wholesaler/profile",
      icon: User,
    },
  ];


  const handleLogout = () => {

    localStorage.removeItem("accessToken");
    localStorage.removeItem("userId");
    localStorage.removeItem("fullName");
    localStorage.removeItem("email");
    localStorage.removeItem("role");

    navigate("/login");
  };


  return (
    <>
      {mobileOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/40 lg:hidden"
          onClick={() => setMobileOpen(false)}
        />
      )}


      <aside
        className={`
          fixed left-0 top-0 z-50 h-screen w-64
          bg-[#171717] text-white
          transition-transform duration-300
          lg:static lg:translate-x-0
          ${
            mobileOpen
              ? "translate-x-0"
              : "-translate-x-full"
          }
        `}
      >

        {/* Logo */}

        <div className="flex h-[78px] items-center justify-between border-b border-gray-700 px-6">

          <div>
            <h1 className="text-2xl font-extrabold tracking-wide">
              RAVI
            </h1>

            <p className="text-xs font-bold tracking-[3px] text-[#e85d04]">
              FOOTWEAR
            </p>
          </div>


          <button
            onClick={() => setMobileOpen(false)}
            className="lg:hidden"
          >
            <X size={22} />
          </button>

        </div>


        {/* Portal */}

        <div className="mx-4 mt-5 rounded-lg bg-[#252525] p-4">

          <p className="text-xs text-gray-400">
            BUSINESS PORTAL
          </p>

          <p className="mt-1 font-semibold text-[#e85d04]">
            Wholesale
          </p>

        </div>


        {/* Menu */}

        <nav className="mt-6 space-y-2 px-4">

          {menuItems.map((item) => {

            const Icon = item.icon;

            return (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === "/wholesaler"}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `
                  flex items-center gap-3
                  rounded-lg px-4 py-3
                  text-sm font-medium
                  transition-all
                  ${
                    isActive
                      ? "bg-[#e85d04] text-white shadow-lg"
                      : "text-gray-300 hover:bg-[#252525] hover:text-white"
                  }
                  `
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


        {/* Logout */}

        <div className="absolute bottom-5 left-4 right-4">

          <button
            onClick={handleLogout}
            className="
              flex w-full items-center gap-3
              rounded-lg px-4 py-3
              text-sm font-medium
              text-gray-300
              transition
              hover:bg-red-600
              hover:text-white
            "
          >

            <LogOut size={19} />

            Logout

          </button>

        </div>

      </aside>
    </>
  );
};

export default WholesalerSidebar;