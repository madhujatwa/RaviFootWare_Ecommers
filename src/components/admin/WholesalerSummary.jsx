function WholesalerSummary() {
  const wholesalers = [
    {
      name: "Ravi Traders",
      orders: "24 orders",
      purchase: "₹4,85,000",
    },
    {
      name: "Sharma Footwear",
      orders: "18 orders",
      purchase: "₹3,20,000",
    },
    {
      name: "ABC Traders",
      orders: "12 orders",
      purchase: "₹2,75,000",
    },
    {
      name: "Metro Shoes",
      orders: "9 orders",
      purchase: "₹1,54,000",
    },
  ];

  return (
    <section className="rounded-2xl border bg-white p-5 shadow-sm">

      {/* Header */}
      <div>
        <h2 className="font-bold text-gray-900">
          Top Wholesalers
        </h2>

        <p className="mt-1 text-xs text-gray-500">
          Wholesaler purchase history
        </p>
      </div>

      {/* Wholesaler List */}
      <div className="mt-5 space-y-4">

        {wholesalers.map((wholesaler) => (
          <div
            key={wholesaler.name}
            className="flex items-center justify-between"
          >

            {/* Wholesaler Info */}
            <div className="flex items-center gap-3">

              {/* Avatar */}
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-orange-50 font-bold text-orange-600">
                {wholesaler.name.charAt(0)}
              </div>

              {/* Name + Orders */}
              <div>

                <p className="text-sm font-semibold text-gray-800">
                  {wholesaler.name}
                </p>

                <p className="text-xs text-gray-400">
                  {wholesaler.orders}
                </p>

              </div>

            </div>

            {/* Purchase Amount */}
            <p className="text-sm font-bold text-gray-800">
              {wholesaler.purchase}
            </p>

          </div>
        ))}

      </div>

      {/* Footer */}
      <button
        type="button"
        className="mt-5 w-full rounded-xl border py-2 text-sm font-semibold text-orange-600 hover:bg-orange-50"
      >
        View All Wholesalers
      </button>

    </section>
  );
}

export default WholesalerSummary;