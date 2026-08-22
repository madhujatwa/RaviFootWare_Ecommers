import {
  Baby,
  ChevronDown,
  Dumbbell,
  Gift,
  Heart,
  Home,
  Menu,
  ShoppingBag,
  Sparkles,
  Users,
  VenusAndMars,
} from "lucide-react";

import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="w-full border-b border-gray-200 bg-white">

      <div className="mx-auto flex max-w-[1200px] items-center px-4 sm:px-6">

        {/* ================= ALL CATEGORIES ================= */}
        <button
          type="button"
          className="flex h-11 w-[195px] items-center gap-3 rounded-t-md bg-[#171717] px-4 text-xs font-bold uppercase tracking-wide text-white"
        >
          <Menu size={18} />

          <span>All Categories</span>

          <ChevronDown
            size={15}
            className="ml-auto"
          />
        </button>


        {/* ================= NAV LINKS ================= */}
        <div className="hidden h-11 flex-1 items-center md:flex">

          <Link
            to="/"
            className="relative flex h-full items-center px-5 text-xs font-semibold uppercase text-[#e85d04]"
          >
            Home

            <span className="absolute bottom-0 left-4 right-4 h-[2px] bg-[#e85d04]" />
          </Link>


          <Link
            to="/products?gender=MEN"
            className="flex h-full items-center px-4 text-xs font-semibold uppercase text-gray-700 transition hover:text-[#e85d04]"
          >
            Men
          </Link>


          <Link
            to="/products?gender=WOMEN"
            className="flex h-full items-center px-4 text-xs font-semibold uppercase text-gray-700 transition hover:text-[#e85d04]"
          >
            Women
          </Link>


          <Link
            to="/products?gender=CHILDREN"
            className="flex h-full items-center px-4 text-xs font-semibold uppercase text-gray-700 transition hover:text-[#e85d04]"
          >
            Children
          </Link>


          <Link
            to="/categories/wedding"
            className="flex h-full items-center px-4 text-xs font-semibold uppercase text-gray-700 transition hover:text-[#e85d04]"
          >
            Wedding Shoes
          </Link>


          <Link
            to="/categories/sports"
            className="flex h-full items-center px-4 text-xs font-semibold uppercase text-gray-700 transition hover:text-[#e85d04]"
          >
            Sports
          </Link>


          <Link
            to="/categories/brands"
            className="flex h-full items-center px-4 text-xs font-semibold uppercase text-gray-700 transition hover:text-[#e85d04]"
          >
            Brands
          </Link>


          <Link
            to="/offers"
            className="flex h-full items-center px-4 text-xs font-semibold uppercase text-[#e85d04] transition hover:text-[#cf4f00]"
          >
            Offers
          </Link>

        </div>


        {/* ================= STORE SWITCH ================= */}
        <div className="ml-auto hidden items-center rounded-md border border-gray-300 p-0.5 lg:flex">

          <button
            type="button"
            className="rounded bg-[#e85d04] px-4 py-2 text-[11px] font-semibold text-white"
          >
            Retail Store
          </button>

          <button
            type="button"
            className="px-4 py-2 text-[11px] font-semibold text-gray-600 transition hover:text-[#e85d04]"
          >
            Wholesale Store
          </button>

        </div>

      </div>


      {/* ================= MOBILE NAV ================= */}
      <div className="flex gap-5 overflow-x-auto border-t border-gray-100 px-4 py-3 md:hidden">

        <Link
          to="/"
          className="whitespace-nowrap text-xs font-semibold text-[#e85d04]"
        >
          Home
        </Link>

        <Link
          to="/products?gender=MEN"
          className="whitespace-nowrap text-xs font-semibold text-gray-700"
        >
          Men
        </Link>

        <Link
          to="/products?gender=WOMEN"
          className="whitespace-nowrap text-xs font-semibold text-gray-700"
        >
          Women
        </Link>

        <Link
          to="/products?gender=CHILDREN"
          className="whitespace-nowrap text-xs font-semibold text-gray-700"
        >
          Children
        </Link>

        <Link
          to="/offers"
          className="whitespace-nowrap text-xs font-semibold text-[#e85d04]"
        >
          Offers
        </Link>

      </div>

    </nav>
  );
};

export default Navbar;