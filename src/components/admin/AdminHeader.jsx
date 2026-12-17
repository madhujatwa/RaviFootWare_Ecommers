import { Link } from "react-router-dom";

const AdminHeader = () => {
  const role = localStorage.getItem("role");

  return (
    <header className="flex h-[73px] items-center justify-between border-b border-gray-200 bg-white px-6">

      {/* Logo */}
      <Link to="/" className="flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#171717]">
          <span className="text-lg">👟</span>
        </div>

        <div className="leading-none">
          <h1 className="text-xl font-extrabold tracking-wide text-[#171717]">
            FOOT
          </h1>

          <p className="mt-1 text-[11px] font-bold tracking-[2px] text-[#e85d04]">
            WARE
          </p>
        </div>
      </Link>

      {/* Admin Info */}
      <div className="flex items-center gap-3">

        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#171717] text-sm font-bold text-white">
          A
        </div>

        <div>
          <p className="text-sm font-semibold text-gray-800">
            Admin
          </p>

          <p className="text-xs font-medium text-[#e85d04]">
            {role || "ADMIN"}
          </p>
        </div>

      </div>

    </header>
  );
};

export default AdminHeader;