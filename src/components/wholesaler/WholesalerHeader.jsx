import { Menu, Bell, UserCircle } from "lucide-react";

const WholesalerHeader = ({ setMobileOpen }) => {

  const fullName =
    localStorage.getItem("fullName") || "Wholesaler";


  return (
    <header className="sticky top-0 z-30 flex h-[78px] items-center justify-between border-b border-gray-200 bg-white px-4 shadow-sm sm:px-6">

      {/* Left */}

      <div className="flex items-center gap-4">

        <button
          onClick={() => setMobileOpen(true)}
          className="rounded-lg p-2 hover:bg-gray-100 lg:hidden"
        >
          <Menu size={23} />
        </button>


        <div>

          <p className="text-xs font-semibold uppercase tracking-wide text-[#e85d04]">
            Wholesale Portal
          </p>

          <h2 className="text-lg font-bold text-[#171717]">
            Business Dashboard
          </h2>

        </div>

      </div>


      {/* Right */}

      <div className="flex items-center gap-4">

        <button className="relative rounded-full p-2 hover:bg-gray-100">

          <Bell size={21} />

          <span
            className="
              absolute right-1 top-1
              h-2 w-2 rounded-full
              bg-[#e85d04]
            "
          />

        </button>


        <div className="hidden h-8 w-px bg-gray-200 sm:block" />


        <div className="flex items-center gap-3">

          <div
            className="
              flex h-10 w-10
              items-center justify-center
              rounded-full
              bg-[#171717]
              text-white
            "
          >
            <UserCircle size={22} />
          </div>


          <div className="hidden sm:block">

            <p className="text-sm font-semibold text-gray-800">
              {fullName}
            </p>

            <p className="text-xs text-[#e85d04]">
              WHOLESALER
            </p>

          </div>

        </div>

      </div>

    </header>
  );
};

export default WholesalerHeader;