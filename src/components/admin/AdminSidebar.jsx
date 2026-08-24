function AdminSidebar({ activeMenu, setActiveMenu }) {
  const menus = [
    {
      id: "dashboard",
      name: "Dashboard",
      icon: "📊",
    },
    {
      id: "products",
      name: "Products",
      icon: "📦",
    },
    {
      id: "inventory",
      name: "Inventory",
      icon: "🏷️",
    },
    {
      id: "wholesalers",
      name: "Wholesalers",
      icon: "👥",
    },
    {
      id: "orders",
      name: "Bulk Orders",
      icon: "🛒",
    },
    {
      id: "invoices",
      name: "Invoices",
      icon: "🧾",
    },
    {
      id: "payments",
      name: "Payments / Ledger",
      icon: "💰",
    },
    {
      id: "returns",
      name: "Returns",
      icon: "↩️",
    },
    {
      id: "reports",
      name: "Reports",
      icon: "📈",
    },
  ];

  return (
    <aside className="fixed left-0 top-0 z-30 hidden h-screen w-64 border-r bg-white p-4 lg:block">

      {/* Logo */}
      <div className="mb-8 px-3">
        <h2 className="text-2xl font-black">
          RAVI{" "}
          <span className="text-orange-600">
            FOOTWEAR
          </span>
        </h2>

        <p className="mt-1 text-xs text-gray-400">
          B2B Admin Portal
        </p>
      </div>

      {/* Menu */}
      <p className="px-3 pb-2 text-xs font-bold uppercase tracking-widest text-gray-400">
        Main Menu
      </p>

      <nav className="space-y-1">

        {menus.map((menu) => (
          <button
            key={menu.id}
            onClick={() => setActiveMenu(menu.id)}
            className={`flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left text-sm font-semibold transition ${
              activeMenu === menu.id
                ? "bg-orange-600 text-white"
                : "text-gray-600 hover:bg-orange-50 hover:text-orange-600"
            }`}
          >
            <span className="text-lg">
              {menu.icon}
            </span>

            <span>
              {menu.name}
            </span>
          </button>
        ))}

      </nav>

      {/* Business Flow */}
      <div className="mt-8 rounded-2xl bg-orange-50 p-4">

        <p className="font-bold text-gray-800">
          Business Flow
        </p>

        <p className="mt-2 text-xs leading-5 text-gray-500">
          Product → Wholesaler → Bulk Order → Invoice → Payment
        </p>

      </div>

    </aside>
  );
}

export default AdminSidebar;