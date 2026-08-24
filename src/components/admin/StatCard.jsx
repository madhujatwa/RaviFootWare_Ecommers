function StatCard({ title, value, note, icon }) {
  return (
    <div className="rounded-2xl border bg-white p-5 shadow-sm">

      {/* Top Section */}
      <div className="flex items-center justify-between">

        {/* Icon */}
        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-orange-50 text-xl">
          {icon}
        </div>

        {/* Growth */}
        <span className="text-xs font-bold text-green-600">
          +12%
        </span>

      </div>

      {/* Title */}
      <p className="mt-5 text-sm text-gray-500">
        {title}
      </p>

      {/* Value */}
      <p className="mt-1 text-2xl font-black text-gray-900">
        {value}
      </p>

      {/* Note */}
      <p className="mt-1 text-xs text-gray-400">
        {note}
      </p>

    </div>
  );
}

export default StatCard;