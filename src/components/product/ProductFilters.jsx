import {
  Search,
  SlidersHorizontal,
} from "lucide-react";

const ProductFilters = ({
  search,
  setSearch,

  gender,
  setGender,

  brand,
  setBrand,

  minPrice,
  setMinPrice,

  maxPrice,
  setMaxPrice,

  size,
  setSize,

  sizeSystem,
  setSizeSystem,

  inStock,
  setInStock,

  onSearch,
  onReset,
}) => {

  return (
    <aside className="rounded-lg border border-gray-200 bg-white p-5">

      {/* ================= HEADER ================= */}

      <div className="mb-5 flex items-center justify-between">

        <div className="flex items-center gap-2">

          <SlidersHorizontal size={18} />

          <h2 className="font-bold text-gray-900">
            Filters
          </h2>

        </div>

        <button
          type="button"
          onClick={onReset}
          className="text-xs font-semibold text-[#e85d04] transition hover:text-[#c94f00]"
        >
          Clear All
        </button>

      </div>


      {/* ================= SEARCH ================= */}

      <div className="border-b border-gray-100 pb-5">

        <label className="mb-2 block text-xs font-semibold text-gray-700">
          Search Product
        </label>

        <div className="relative">

          <Search
            size={17}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
          />

          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            onKeyDown={(e) => {

              if (e.key === "Enter") {
                onSearch();
              }

            }}
            placeholder="Search shoes..."
            className="w-full rounded-md border border-gray-300 py-2.5 pl-9 pr-3 text-sm outline-none transition focus:border-[#e85d04] focus:ring-1 focus:ring-[#e85d04]"
          />

        </div>

      </div>


      {/* ================= GENDER ================= */}

      <div className="border-b border-gray-100 py-5">

        <label className="mb-3 block text-xs font-semibold text-gray-700">
          Gender
        </label>

        <div className="space-y-2">

          {["MEN", "WOMEN", "CHILDREN"].map((item) => (

            <label
              key={item}
              className="flex cursor-pointer items-center gap-2"
            >

              <input
                type="radio"
                name="gender"
                checked={gender === item}
                onChange={() => setGender(item)}
                className="accent-[#e85d04]"
              />

              <span className="text-sm text-gray-600">
                {item.charAt(0) +
                  item.slice(1).toLowerCase()}
              </span>

            </label>

          ))}

        </div>

      </div>


      {/* ================= BRAND ================= */}

      <div className="border-b border-gray-100 py-5">

        <label className="mb-2 block text-xs font-semibold text-gray-700">
          Brand
        </label>

        <input
          type="text"
          value={brand}
          onChange={(e) => setBrand(e.target.value)}
          placeholder="Enter brand"
          className="w-full rounded-md border border-gray-300 px-3 py-2.5 text-sm outline-none transition focus:border-[#e85d04] focus:ring-1 focus:ring-[#e85d04]"
        />

      </div>


      {/* ================= PRICE ================= */}

      <div className="border-b border-gray-100 py-5">

        <label className="mb-3 block text-xs font-semibold text-gray-700">
          Price Range
        </label>

        <div className="grid grid-cols-2 gap-2">

          <input
            type="number"
            min="0"
            value={minPrice}
            onChange={(e) => setMinPrice(e.target.value)}
            placeholder="Min"
            className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm outline-none focus:border-[#e85d04]"
          />

          <input
            type="number"
            min="0"
            value={maxPrice}
            onChange={(e) => setMaxPrice(e.target.value)}
            placeholder="Max"
            className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm outline-none focus:border-[#e85d04]"
          />

        </div>

      </div>


      {/* ================= SIZE ================= */}

      <div className="border-b border-gray-100 py-5">

        <label className="mb-2 block text-xs font-semibold text-gray-700">
          Size
        </label>

        <div className="grid grid-cols-2 gap-2">

          <input
            type="text"
            value={size}
            onChange={(e) => setSize(e.target.value)}
            placeholder="e.g. 8"
            className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm outline-none focus:border-[#e85d04]"
          />

          <select
            value={sizeSystem}
            onChange={(e) => setSizeSystem(e.target.value)}
            className="w-full rounded-md border border-gray-300 bg-white px-2 py-2 text-sm outline-none focus:border-[#e85d04]"
          >

            <option value="">
              System
            </option>

            <option value="UK">
              UK
            </option>

            <option value="US">
              US
            </option>

            <option value="EU">
              EU
            </option>

            <option value="IND">
              IND
            </option>

          </select>

        </div>

      </div>


      {/* ================= STOCK ================= */}

      <div className="py-5">

        <label className="flex cursor-pointer items-center gap-2">

          <input
            type="checkbox"
            checked={inStock}
            onChange={(e) =>
              setInStock(e.target.checked)
            }
            className="h-4 w-4 accent-[#e85d04]"
          />

          <span className="text-sm text-gray-600">
            In Stock Only
          </span>

        </label>

      </div>


      {/* ================= APPLY ================= */}

      <button
        type="button"
        onClick={onSearch}
        className="w-full rounded-md bg-[#171717] py-3 text-sm font-semibold text-white transition hover:bg-[#e85d04]"
      >
        Apply Filters
      </button>

    </aside>
  );
};

export default ProductFilters;