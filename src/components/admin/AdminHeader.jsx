function AdminHeader() {
  return (
    <header className="sticky top-0 z-20 flex h-16 items-center justify-between border-b bg-white px-4 md:px-6">

      {/* Left Side */}
      <div>
        <p className="text-sm font-bold text-gray-800">
          Admin Dashboard
        </p>

        <p className="text-xs text-gray-400">
          Distributor / Owner
        </p>
      </div>

      {/* Right Side */}
      <div className="flex items-center gap-4">

        {/* Notification */}
        <button
          type="button"
          className="relative rounded-xl p-2 text-lg hover:bg-gray-100"
        >
          🔔

          <span className="absolute right-1 top-1 h-2 w-2 rounded-full bg-orange-600"></span>
        </button>

        {/* Profile */}
        <div className="flex items-center gap-3 border-l pl-4">

          {/* Avatar */}
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-orange-100 font-bold text-orange-600">
            R
          </div>

          {/* User Info */}
          <div className="hidden sm:block">

            <p className="text-sm font-semibold text-gray-800">
              Ravi Footwear
            </p>

            <p className="text-xs text-gray-400">
              Administrator
            </p>

          </div>

        </div>

      </div>

    </header>
  );
}

export default AdminHeader;