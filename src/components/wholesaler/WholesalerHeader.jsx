import { Link } from "react-router-dom";

const WholesalerHeader = () => {
  const fullName =
    localStorage.getItem("fullName") || "Wholesaler";

  const role =
    localStorage.getItem("role") || "WHOLESALER";

  const firstLetter = fullName.charAt(0).toUpperCase();

  return (
    <header className="h-[73px] border-b border-gray-200 bg-white px-6 flex items-center justify-between">

      {/* Logo */}
      <Link to="/" className="flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#171717]">
          <span className="text-lg">👟</span>
        </div>

        <div className="leading-none">
          <h1 className="text-xl font-extrabold text-[#171717]">
            FOOT
          </h1>

          <p className="mt-1 text-[11px] font-bold tracking-[2px] text-[#e85d04]">
            WARE
          </p>
        </div>
      </Link>

      {/* User */}
      <div className="flex items-center gap-3">

        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#171717] font-bold text-white">
          {firstLetter}
        </div>

        <div>
          <p className="text-sm font-semibold text-gray-800">
            {fullName}
          </p>

          <p className="text-xs font-medium text-[#e85d04]">
            {role}
          </p>
        </div>

      </div>
    </header>
  );
};

export default WholesalerHeader;