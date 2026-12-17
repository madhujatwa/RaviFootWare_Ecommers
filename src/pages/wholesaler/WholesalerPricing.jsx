
import React, { useEffect, useMemo, useState } from "react";
import axiosClient from "../../api/axiosClient";
import {
  Search,
  RefreshCw,
  Package,
  IndianRupee,
  Tag,
  Boxes,
  AlertCircle,
  SlidersHorizontal,
  TrendingDown,
} from "lucide-react";

const WholesalerPricing = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("ALL");

  const getWholesalerId = () => {
    const user = JSON.parse(localStorage.getItem("user") || "{}");

    return (
      localStorage.getItem("userId") ||
      localStorage.getItem("id") ||
      user.id ||
      user.userId
    );
  };

  const fetchProducts = async () => {
    try {
      setLoading(true);
      setError("");

      const wholesalerId = getWholesalerId();

      if (!wholesalerId) {
        throw new Error("Wholesaler ID not found. Please login again.");
      }

      const response = await axiosClient.get(
        `/wholesaler/products/available/${wholesalerId}`
      );

      const data = response.data;

      setProducts(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error("PRICING PRODUCTS ERROR:", err);

      setError(
        err.response?.data?.message ||
          err.message ||
          "Unable to load pricing details."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const categories = useMemo(() => {
    const values = products
      .map((product) => product.categoryName)
      .filter(Boolean);

    return ["ALL", ...new Set(values)];
  }, [products]);

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const searchText = search.toLowerCase();

      const matchesSearch =
        (product.name || product.productName || "")
          .toLowerCase()
          .includes(searchText) ||
        (product.brand || "").toLowerCase().includes(searchText) ||
        (product.categoryName || "").toLowerCase().includes(searchText);

      const matchesCategory =
        category === "ALL" || product.categoryName === category;

      return matchesSearch && matchesCategory;
    });
  }, [products, search, category]);

  const formatPrice = (price) => {
    if (price === null || price === undefined || price === "") {
      return "Not configured";
    }

    return `₹${Number(price).toLocaleString("en-IN")}`;
  };

  const configuredPrices = products.filter(
    (product) =>
      product.distributorPrice !== null &&
      product.distributorPrice !== undefined
  );

  const averagePrice = configuredPrices.length
    ? configuredPrices.reduce(
        (total, product) => total + Number(product.distributorPrice),
        0
      ) / configuredPrices.length
    : 0;

  return (
    <div className="min-h-screen bg-[#090909] p-4 text-white sm:p-6 lg:p-8">

      {/* HEADER */}
      <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-center">
        <div>
          <p className="mb-2 text-sm font-medium text-orange-500">
            WHOLESALER PANEL / PRICING
          </p>

          <h1 className="text-2xl font-bold sm:text-3xl">
            Product <span className="text-orange-500">Pricing</span>
          </h1>

          <p className="mt-2 text-sm text-gray-400">
            Check distributor prices and available wholesale pricing details.
          </p>
        </div>

        <button
          onClick={fetchProducts}
          disabled={loading}
          className="flex items-center justify-center gap-2 rounded-xl border border-orange-500/40 bg-orange-500/10 px-5 py-3 text-sm font-semibold text-orange-400 transition hover:bg-orange-500 hover:text-black disabled:opacity-50"
        >
          <RefreshCw
            size={17}
            className={loading ? "animate-spin" : ""}
          />
          Refresh
        </button>
      </div>

      {/* SUMMARY CARDS */}
      <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">

        <div className="rounded-2xl border border-white/10 bg-[#141414] p-5">
          <div className="mb-4 flex items-center justify-between">
            <span className="text-sm text-gray-400">Available Products</span>
            <Package className="text-orange-500" size={22} />
          </div>

          <h2 className="text-3xl font-bold">
            {loading ? "..." : products.length}
          </h2>

          <p className="mt-2 text-xs text-gray-500">
            Products available for wholesale
          </p>
        </div>

        <div className="rounded-2xl border border-white/10 bg-[#141414] p-5">
          <div className="mb-4 flex items-center justify-between">
            <span className="text-sm text-gray-400">
              Configured Prices
            </span>
            <Tag className="text-orange-500" size={22} />
          </div>

          <h2 className="text-3xl font-bold">
            {loading ? "..." : configuredPrices.length}
          </h2>

          <p className="mt-2 text-xs text-gray-500">
            Products with distributor price
          </p>
        </div>

        <div className="rounded-2xl border border-white/10 bg-[#141414] p-5">
          <div className="mb-4 flex items-center justify-between">
            <span className="text-sm text-gray-400">
              Average Distributor Price
            </span>
            <IndianRupee className="text-orange-500" size={22} />
          </div>

          <h2 className="text-3xl font-bold">
            {loading ? "..." : formatPrice(averagePrice.toFixed(2))}
          </h2>

          <p className="mt-2 text-xs text-gray-500">
            Average across configured products
          </p>
        </div>
      </div>

      {/* FILTERS */}
      <div className="mb-6 rounded-2xl border border-white/10 bg-[#141414] p-4">
        <div className="flex flex-col gap-4 md:flex-row">

          <div className="relative flex-1">
            <Search
              size={19}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500"
            />

            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search product, brand or category..."
              className="w-full rounded-xl border border-white/10 bg-[#0b0b0b] py-3 pl-12 pr-4 text-sm text-white outline-none transition focus:border-orange-500"
            />
          </div>

          <div className="relative md:w-64">
            <SlidersHorizontal
              size={17}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-orange-500"
            />

            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full appearance-none rounded-xl border border-white/10 bg-[#0b0b0b] py-3 pl-11 pr-4 text-sm text-white outline-none focus:border-orange-500"
            >
              {categories.map((item) => (
                <option key={item} value={item}>
                  {item === "ALL" ? "All Categories" : item}
                </option>
              ))}
            </select>
          </div>

        </div>
      </div>

      {/* ERROR */}
      {error && (
        <div className="mb-6 flex items-start gap-3 rounded-xl border border-red-500/30 bg-red-500/10 p-4 text-red-400">
          <AlertCircle size={20} className="mt-0.5 shrink-0" />
          <div>
            <p className="font-semibold">Unable to load pricing</p>
            <p className="mt-1 text-sm">{error}</p>
          </div>
        </div>
      )}

      {/* TABLE */}
      <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#141414]">

        <div className="flex flex-col justify-between gap-2 border-b border-white/10 p-5 sm:flex-row sm:items-center">
          <div>
            <h2 className="text-lg font-bold">Product Pricing List</h2>
            <p className="mt-1 text-xs text-gray-500">
              Showing {filteredProducts.length} products
            </p>
          </div>

          <div className="flex items-center gap-2 text-xs text-gray-400">
            <Boxes size={16} className="text-orange-500" />
            Wholesale Catalog
          </div>
        </div>

        {loading ? (
          <div className="flex flex-col items-center justify-center py-20">
            <RefreshCw
              size={30}
              className="animate-spin text-orange-500"
            />
            <p className="mt-4 text-sm text-gray-400">
              Loading pricing details...
            </p>
          </div>
        ) : filteredProducts.length === 0 ? (
          <div className="py-20 text-center">
            <Package
              size={42}
              className="mx-auto text-gray-600"
            />
            <h3 className="mt-4 font-semibold text-gray-300">
              No products found
            </h3>
            <p className="mt-2 text-sm text-gray-500">
              Try changing your search or category filter.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[950px] text-left">

              <thead className="bg-[#1b1b1b] text-xs uppercase text-gray-400">
                <tr>
                  <th className="px-5 py-4">Product</th>
                  <th className="px-5 py-4">Category</th>
                  <th className="px-5 py-4">Brand</th>
                  <th className="px-5 py-4">Distributor Price</th>
                  <th className="px-5 py-4">Wholesale Price</th>
                  <th className="px-5 py-4">MOQ</th>
                  <th className="px-5 py-4">Bulk Discount</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-white/5">
                {filteredProducts.map((product, index) => (
                  <tr
                    key={product.id || index}
                    className="transition hover:bg-white/[0.03]"
                  >
                    <td className="px-5 py-5">
                      <div className="font-semibold text-white">
                        {product.name ||
                          product.productName ||
                          "Unnamed Product"}
                      </div>
                      <div className="mt-1 text-xs text-gray-500">
                        ID: {product.id || "N/A"}
                      </div>
                    </td>

                    <td className="px-5 py-5">
                      <span className="rounded-lg bg-white/5 px-3 py-1.5 text-xs text-gray-300">
                        {product.categoryName || "N/A"}
                      </span>
                    </td>

                    <td className="px-5 py-5 text-sm text-gray-300">
                      {product.brand || "N/A"}
                    </td>

                    <td className="px-5 py-5">
                      <span className="font-bold text-orange-400">
                        {formatPrice(product.distributorPrice)}
                      </span>
                    </td>

                    <td className="px-5 py-5">
                      <span className="text-sm text-gray-300">
                        {formatPrice(product.wholesalePrice)}
                      </span>
                    </td>

                    <td className="px-5 py-5 text-sm text-gray-300">
                      {product.moq ?? product.minimumOrderQuantity ?? "N/A"}
                    </td>

                    <td className="px-5 py-5">
                      {product.bulkDiscount !== null &&
                      product.bulkDiscount !== undefined ? (
                        <span className="flex items-center gap-1 text-sm text-green-400">
                          <TrendingDown size={15} />
                          {product.bulkDiscount}%
                        </span>
                      ) : (
                        <span className="text-sm text-gray-500">
                          Not configured
                        </span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>

            </table>
          </div>
        )}
      </div>

      {/* INFORMATION */}
      <div className="mt-6 rounded-xl border border-orange-500/20 bg-orange-500/5 p-4">
        <div className="flex gap-3">
          <AlertCircle
            size={20}
            className="mt-0.5 shrink-0 text-orange-500"
          />

          <div>
            <h3 className="text-sm font-semibold text-orange-400">
              Pricing Information
            </h3>
            <p className="mt-1 text-xs leading-6 text-gray-400">
              Distributor prices are loaded from your available product
              catalog. Wholesale price, MOQ and bulk discount are displayed
              only when the backend provides those fields. Missing values
              are not estimated.
            </p>
          </div>
        </div>
      </div>

    </div>
  );
};

export default WholesalerPricing;
