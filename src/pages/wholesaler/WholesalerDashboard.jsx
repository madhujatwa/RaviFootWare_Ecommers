const WholesalerDashboard = () => {
  return (
    <div className="min-h-screen bg-gray-100">

      {/* Header */}
      <header className="bg-white shadow-sm px-6 py-4 flex justify-between items-center">
        <h1 className="text-2xl font-bold text-gray-800">
          FootWare
        </h1>

        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-blue-600 text-white flex items-center justify-center">
            W
          </div>

          <div>
            <p className="font-semibold text-gray-800">
              Wholesaler
            </p>
            <p className="text-sm text-gray-500">
              Wholesale Account
            </p>
          </div>
        </div>
      </header>

      <div className="flex">

        {/* Sidebar */}
        <aside className="w-64 min-h-[calc(100vh-73px)] bg-white shadow-sm p-5">

          <nav className="space-y-2">

            <button className="w-full text-left px-4 py-3 rounded-lg bg-blue-600 text-white">
              Dashboard
            </button>

            <button className="w-full text-left px-4 py-3 rounded-lg hover:bg-gray-100">
              Products
            </button>

            <button className="w-full text-left px-4 py-3 rounded-lg hover:bg-gray-100">
              Bulk Orders
            </button>

            <button className="w-full text-left px-4 py-3 rounded-lg hover:bg-gray-100">
              Customers
            </button>

            <button className="w-full text-left px-4 py-3 rounded-lg hover:bg-gray-100">
              Pricing
            </button>

            <button className="w-full text-left px-4 py-3 rounded-lg hover:bg-gray-100">
              Profile
            </button>

          </nav>

          <button className="w-full text-left px-4 py-3 mt-10 rounded-lg text-red-600 hover:bg-red-50">
            Logout
          </button>

        </aside>

        {/* Main Content */}
        <main className="flex-1 p-8">

          <div className="mb-8">
            <h2 className="text-3xl font-bold text-gray-800">
              Welcome, Wholesaler 👋
            </h2>

            <p className="text-gray-500 mt-1">
              Manage your wholesale business from here.
            </p>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">

            <div className="bg-white p-6 rounded-xl shadow-sm">
              <p className="text-gray-500">
                Total Products
              </p>

              <h3 className="text-3xl font-bold mt-2">
                120
              </h3>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-sm">
              <p className="text-gray-500">
                Total Orders
              </p>

              <h3 className="text-3xl font-bold mt-2">
                24
              </h3>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-sm">
              <p className="text-gray-500">
                Pending Orders
              </p>

              <h3 className="text-3xl font-bold mt-2">
                8
              </h3>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-sm">
              <p className="text-gray-500">
                Revenue
              </p>

              <h3 className="text-3xl font-bold mt-2">
                ₹45,200
              </h3>
            </div>

          </div>

          {/* Recent Orders */}
          <div className="bg-white rounded-xl shadow-sm mt-8 p-6">

            <div className="flex justify-between items-center mb-5">

              <h3 className="text-xl font-semibold">
                Recent Orders
              </h3>

              <button className="text-blue-600 hover:underline">
                View All
              </button>

            </div>

            <div className="overflow-x-auto">

              <table className="w-full">

                <thead>
                  <tr className="border-b text-left text-gray-500">
                    <th className="py-3">Order ID</th>
                    <th className="py-3">Customer</th>
                    <th className="py-3">Quantity</th>
                    <th className="py-3">Amount</th>
                    <th className="py-3">Status</th>
                  </tr>
                </thead>

                <tbody>

                  <tr className="border-b">
                    <td className="py-4">#FW001</td>
                    <td>ABC Footwear</td>
                    <td>50 pairs</td>
                    <td>₹14,250</td>
                    <td>
                      <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm">
                        Completed
                      </span>
                    </td>
                  </tr>

                  <tr className="border-b">
                    <td className="py-4">#FW002</td>
                    <td>XYZ Shoes</td>
                    <td>30 pairs</td>
                    <td>₹8,550</td>
                    <td>
                      <span className="px-3 py-1 bg-yellow-100 text-yellow-700 rounded-full text-sm">
                        Pending
                      </span>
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

export default WholesalerDashboard;