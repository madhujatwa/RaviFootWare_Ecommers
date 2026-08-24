function RecentOrders() {
  const orders = [
    {
      id: "#ORD-1025",
      wholesaler: "Ravi Traders",
      quantity: "100 pairs",
      amount: "₹85,000",
      status: "Delivered",
    },
    {
      id: "#ORD-1024",
      wholesaler: "Sharma Footwear",
      quantity: "50 pairs",
      amount: "₹42,000",
      status: "Shipped",
    },
    {
      id: "#ORD-1023",
      wholesaler: "ABC Traders",
      quantity: "200 pairs",
      amount: "₹1,60,000",
      status: "Pending",
    },
    {
      id: "#ORD-1022",
      wholesaler: "Metro Shoes",
      quantity: "80 pairs",
      amount: "₹64,000",
      status: "Confirmed",
    },
  ];

  return (
    <section className="overflow-hidden rounded-2xl border bg-white shadow-sm">

      {/* Header */}
      <div className="flex items-center justify-between border-b p-5">

        <div>
          <h2 className="font-bold text-gray-900">
            Recent Bulk Orders
          </h2>

          <p className="mt-1 text-xs text-gray-500">
            Wholesalers ke latest orders
          </p>
        </div>

        <button
          type="button"
          className="text-sm font-bold text-orange-600 hover:text-orange-700"
        >
          View All →
        </button>

      </div>

      {/* Table */}
      <div className="overflow-x-auto">

        <table className="w-full text-left text-sm">

          {/* Table Head */}
          <thead className="bg-gray-50 text-xs text-gray-500">

            <tr>
              <th className="p-4">
                Order
              </th>

              <th className="p-4">
                Wholesaler
              </th>

              <th className="p-4">
                Quantity
              </th>

              <th className="p-4">
                Amount
              </th>

              <th className="p-4">
                Status
              </th>
            </tr>

          </thead>

          {/* Table Body */}
          <tbody>

            {orders.map((order) => (
              <tr
                key={order.id}
                className="border-t hover:bg-gray-50"
              >

                <td className="p-4 font-semibold text-gray-800">
                  {order.id}
                </td>

                <td className="p-4 text-gray-600">
                  {order.wholesaler}
                </td>

                <td className="p-4 text-gray-600">
                  {order.quantity}
                </td>

                <td className="p-4 font-semibold text-gray-800">
                  {order.amount}
                </td>

                <td className="p-4">

                  <span
                    className={`rounded-full px-3 py-1 text-xs font-bold ${
                      order.status === "Delivered"
                        ? "bg-green-50 text-green-700"
                        : order.status === "Shipped"
                        ? "bg-blue-50 text-blue-700"
                        : order.status === "Confirmed"
                        ? "bg-purple-50 text-purple-700"
                        : "bg-orange-50 text-orange-700"
                    }`}
                  >
                    {order.status}
                  </span>

                </td>

              </tr>
            ))}

          </tbody>

        </table>

      </div>

    </section>
  );
}

export default RecentOrders;