function QuickActions({ setActiveMenu }) {
  const actions = [
    {
      title: "Manage Products",
      description: "Add, edit and manage products",
      menu: "products",
      icon: "📦",
    },
    {
      title: "Manage Wholesalers",
      description: "Wholesaler accounts and history",
      menu: "wholesalers",
      icon: "👥",
    },
    {
      title: "Bulk Orders",
      description: "Check and manage bulk orders",
      menu: "orders",
      icon: "🛒",
    },
    {
      title: "Invoices",
      description: "View and download invoices",
      menu: "invoices",
      icon: "🧾",
    },
  ];

  return (
    <section className="rounded-2xl border bg-white p-5 shadow-sm">

      {/* Header */}
      <div>
        <h2 className="font-bold text-gray-900">
          Quick Actions
        </h2>

        <p className="mt-1 text-xs text-gray-500">
          Frequently used admin modules
        </p>
      </div>

      {/* Actions */}
      <div className="mt-4 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">

        {actions.map((action) => (
          <button
            key={action.menu}
            type="button"
            onClick={() => setActiveMenu(action.menu)}
            className="rounded-xl border bg-orange-50/50 p-4 text-left transition hover:border-orange-600 hover:bg-orange-50"
          >

            {/* Icon */}
            <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-white text-xl shadow-sm">
              {action.icon}
            </div>

            {/* Title */}
            <p className="font-bold text-gray-800">
              {action.title}
            </p>

            {/* Description */}
            <p className="mt-1 text-xs leading-5 text-gray-500">
              {action.description}
            </p>

          </button>
        ))}

      </div>

    </section>
  );
}

export default QuickActions;cla