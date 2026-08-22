import {
  ChevronDown,
  Heart,
  Search,
  ShoppingBag,
  UserRound,
  X,
  Loader2,
} from "lucide-react";

import { useEffect, useState } from "react"; 
import { Link, useNavigate } from "react-router-dom";

import useProductStore from "../../store/productStore";


const Header = () => {

  const navigate = useNavigate();
  const [search, setSearch] = useState("");
  const [searchLoading, setSearchLoading] = useState(false);
  const [suggestions, setSuggestions] = useState([]);
  const [suggestionLoading, setSuggestionLoading] = useState(false);
 const { getSuggestions,} = useProductStore();

 useEffect(() => {

  const keyword = search.trim();

  if (!keyword) {
    setSuggestions([]);
    return;
  }

  const timer = setTimeout(async () => {

    try {

      setSuggestionLoading(true);

      const data = await getSuggestions(keyword);

      setSuggestions(data || []);

    } catch (error) {

      console.error(
        "Suggestion error:",
        error
      );

      setSuggestions([]);

    } finally {

      setSuggestionLoading(false);

    }

  }, 300);

  return () => clearTimeout(timer);

}, [search, getSuggestions]);

  // ==========================================
  // SEARCH PRODUCT
  // ==========================================

const handleSearch = () => {
  const keyword = search.trim();

  if (!keyword) return;

  setSuggestions([]);

  navigate(
    `/products?search=${encodeURIComponent(keyword)}`
  );
};


  // ==========================================
  // ENTER KEY
  // ==========================================

  const handleKeyDown = (event) => {

    if (event.key === "Enter") {
      handleSearch();
    }

  };


  // ==========================================
  // CLEAR SEARCH
  // ==========================================

  const handleClearSearch = () => {

    setSearch("");
     setSuggestions([]);

  };


  return (
    <header className="w-full border-b border-gray-200 bg-white">

      <div className="mx-auto flex min-h-[70px] max-w-[1200px] items-center gap-5 px-4 sm:px-6">


        {/* ================= LOGO ================= */}

        <Link
          to="/"
          className="flex min-w-[170px] items-center gap-3"
        >

          <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#171717]">

            <span className="text-xl">
              👟
            </span>

          </div>


          <div className="leading-none">

            <h1 className="text-[22px] font-extrabold tracking-wide text-[#171717]">
              FOOT
            </h1>

            <p className="mt-1 text-[13px] font-bold tracking-[2px] text-[#e85d04]">
              WARE
            </p>

          </div>

        </Link>


        {/* ================= SEARCH ================= */}

        <div className="hidden flex-1 md:block">

          <div className="relative flex h-10 w-full max-w-[580px] overflow-hidden rounded-md border border-gray-300">


            {/* Category */}

            <button
              type="button"
              className="flex w-[135px] items-center justify-between border-r border-gray-200 bg-gray-50 px-3 text-xs font-medium text-gray-700"
            >

              <span>
                All Categories
              </span>

              <ChevronDown size={14} />

            </button>


            {/* Search Input */}

            <input
              type="text"
              value={search}
              onChange={(event) =>
                setSearch(event.target.value)
              }
              onKeyDown={handleKeyDown}
              placeholder="Search for shoes..."
              className="min-w-0 flex-1 px-4 pr-8 text-sm text-gray-700 outline-none placeholder:text-gray-400"
            />
            {suggestions.length > 0 && (
  <div className="absolute left-0 right-[90px] top-11 z-50 overflow-hidden rounded-md border border-gray-200 bg-white shadow-lg">

    {suggestions.map((item, index) => (

      <button
        key={item.id ?? index}
        type="button"
        onClick={() => {

          const value = item.name ?? item;

          setSearch(value);
          setSuggestions([]);

        }}
        className="flex w-full items-center gap-3 border-b border-gray-100 px-4 py-3 text-left text-sm text-gray-700 transition hover:bg-gray-50"
      >

        <Search
          size={15}
          className="text-gray-400"
        />

        <span>
          {item.name ?? item}
        </span>

      </button>

    ))}

  </div>
)}


            {/* Clear */}

            {search && (

              <button
                type="button"
                onClick={handleClearSearch}
                className="absolute right-[95px] top-1/2 -translate-y-1/2 text-gray-400 transition hover:text-gray-700"
                aria-label="Clear search"
              >

                <X size={15} />

              </button>

            )}


            {/* Search Button */}

            <button
              type="button"
              onClick={handleSearch}
              disabled={
                searchLoading ||
                !search.trim()
              }
              className="flex w-[90px] items-center justify-center gap-2 bg-[#e85d04] text-sm font-semibold text-white transition hover:bg-[#cf4f00] disabled:cursor-not-allowed disabled:opacity-60"
            >

              {searchLoading ? (

                <Loader2
                  size={17}
                  className="animate-spin"
                />

              ) : (

                <>
                  <Search size={17} />

                  <span>
                    Search
                  </span>
                </>

              )}

            </button>

          </div>

        </div>


        {/* ================= ACTIONS ================= */}

        <div className="ml-auto flex items-center">


          {/* Account */}

          <Link
            to="/login"
            className="flex items-center gap-2 border-r border-gray-200 px-3 text-gray-700 transition hover:text-[#e85d04]"
          >

            <UserRound
              size={25}
              strokeWidth={1.6}
            />

            <div className="hidden leading-tight lg:block">

              <p className="text-[10px] text-gray-500">
                Login / Register
              </p>

              <p className="text-xs font-semibold">
                My Account
              </p>

            </div>

          </Link>


          {/* Wishlist */}

          <button
            type="button"
            className="relative border-r border-gray-200 px-4 text-gray-700 transition hover:text-[#e85d04]"
            aria-label="Wishlist"
          >

            <Heart
              size={24}
              strokeWidth={1.6}
            />

            <span className="absolute right-2 top-0 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#e85d04] px-1 text-[9px] font-bold text-white">
              0
            </span>

            <span className="mt-1 hidden text-[10px] lg:block">
              My Wishlist
            </span>

          </button>


          {/* Cart */}

          <Link
            to="/cart"
            className="relative px-4 text-gray-700 transition hover:text-[#e85d04]"
            aria-label="Cart"
          >

            <ShoppingBag
              size={25}
              strokeWidth={1.6}
            />

            <span className="absolute right-2 top-0 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#e85d04] px-1 text-[9px] font-bold text-white">
              0
            </span>

            <span className="mt-1 hidden text-[10px] lg:block">
              My Cart
            </span>

          </Link>

        </div>

      </div>


      {/* ================= MOBILE SEARCH ================= */}

      <div className="border-t border-gray-100 px-4 py-3 md:hidden">

        <div className="flex h-10 overflow-hidden rounded-md border border-gray-300">


          <input
            type="text"
            value={search}
            onChange={(event) =>
              setSearch(event.target.value)
            }
            onKeyDown={handleKeyDown}
            placeholder="Search for shoes..."
            className="min-w-0 flex-1 px-3 text-sm outline-none"
          />


          <button
            type="button"
            onClick={handleSearch}
            disabled={
              searchLoading ||
              !search.trim()
            }
            className="flex w-12 items-center justify-center bg-[#e85d04] text-white disabled:opacity-60"
          >

            {searchLoading ? (

              <Loader2
                size={18}
                className="animate-spin"
              />

            ) : (

              <Search size={18} />

            )}

          </button>

        </div>

      </div>

    </header>
  );
};


export default Header;