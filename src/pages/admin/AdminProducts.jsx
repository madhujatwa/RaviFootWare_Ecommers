import { useEffect, useState } from "react";
import {
  Plus,
  Search,
  Edit,
  Trash2,
  Package,
  Loader2,
  RefreshCw,
} from "lucide-react";

import { Link } from "react-router-dom";

import AdminHeader from "../../components/admin/AdminHeader";
import AdminSidebar from "../../components/admin/AdminSidebar";

import {
  getProducts,
  deleteProduct,
} from "../../api/adminApi";

const AdminProducts = () => {
  const [products, setProducts] = useState([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");

  // =====================================================
  // FETCH PRODUCTS
  // =====================================================

  const loadProducts = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await getProducts();

      console.log("PRODUCT API RESPONSE:", response.data);

      const productList = Array.isArray(response.data)
        ? response.data
        : response.data?.data || [];

      setProducts(productList);
    } catch (err) {
      console.error("Failed to fetch products:", err);

      setError(
        err.response?.data?.message ||
          "Failed to load products."
      );
    } finally {
      setLoading(false);
    }
  };

  // =====================================================
  // INITIAL LOAD
  // =====================================================

  useEffect(() => {
    loadProducts();
  }, []);

  // =====================================================
  // DELETE PRODUCT
  // =====================================================

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this product?"
    );

    if (!confirmDelete) {
      return;
    }

    try {
      await deleteProduct(id);

      setProducts((prevProducts) =>
        prevProducts.filter(
          (product) => product.id !== id
        )
      );

      alert("Product deleted successfully.");
    } catch (err) {
      console.error("Delete product error:", err);

      alert(
        err.response?.data?.message ||
          "Failed to delete product."
      );
    }
  };

  // =====================================================
  // UNIQUE CATEGORIES
  // =====================================================

  const categories = [
    ...new Set(
      products
        .map((product) => product.categoryName)
        .filter(Boolean)
    ),
  ];

  // =====================================================
  // GET PRODUCT STOCK
  // =====================================================

  const getProductStock = (product) => {
    return Number(product.stock ?? 0);
  };

  // =====================================================
  // GET PRODUCT STATUS
  // =====================================================

  const getProductStatus = (product) => {
    const stock = getProductStock(product);

    if (stock === 0) {
      return "Out of Stock";
    }

    return product.isActive === true
      ? "Active"
      : "Inactive";
  };

  // =====================================================
  // FILTER PRODUCTS
  // =====================================================

  const filteredProducts = products.filter((product) => {
    const searchValue = search
      .toLowerCase()
      .trim();

    const productName =
      product.productName?.toLowerCase() || "";

    const brand =
      product.brand?.toLowerCase() || "";

    const category =
      product.categoryName?.toLowerCase() || "";

    const matchesSearch =
      !searchValue ||
      productName.includes(searchValue) ||
      brand.includes(searchValue) ||
      category.includes(searchValue);

    const matchesCategory =
      categoryFilter === "All" ||
      product.categoryName === categoryFilter;

    const status =
      getProductStatus(product);

    const matchesStatus =
      statusFilter === "All" ||
      status === statusFilter;

    return (
      matchesSearch &&
      matchesCategory &&
      matchesStatus
    );
  });

  // =====================================================
  // STATUS STYLE
  // =====================================================

  const getStatusStyle = (status) => {
    switch (status) {
      case "Active":
        return "bg-green-100 text-green-700";

      case "Inactive":
        return "bg-gray-100 text-gray-700";

      case "Out of Stock":
        return "bg-red-100 text-red-700";

      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  // =====================================================
  // RENDER
  // =====================================================

  return (
    <div className="min-h-screen bg-gray-100">

      <AdminHeader />

      <div className="flex">

        <AdminSidebar />

        <main className="flex-1 p-4 md:p-6 lg:p-8">

          {/* ================================================= */}
          {/* HEADER */}
          {/* ================================================= */}

          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between mb-6">

            <div>
              <h1 className="text-2xl md:text-3xl font-bold text-gray-900">
                Products
              </h1>

              <p className="text-gray-500 mt-1">
                Manage all products in your store
              </p>
            </div>

            <div className="flex gap-2">

              {/* REFRESH */}

              <button
                onClick={loadProducts}
                disabled={loading}
                className="flex items-center justify-center gap-2 border border-gray-300 bg-white px-4 py-2.5 rounded-lg hover:bg-gray-50 transition"
              >
                <RefreshCw
                  size={18}
                  className={
                    loading
                      ? "animate-spin"
                      : ""
                  }
                />

                Refresh
              </button>

              {/* ADD PRODUCT */}

              <Link
                to="/admin/products/add"
                className="flex items-center justify-center gap-2 bg-black text-white px-5 py-2.5 rounded-lg hover:bg-orange-500 transition"
              >
                <Plus size={18} />

                Add Product
              </Link>

            </div>
          </div>

          {/* ================================================= */}
          {/* ERROR */}
          {/* ================================================= */}

          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 rounded-lg p-4 mb-6">

              <p className="font-medium">
                {error}
              </p>

              <button
                onClick={loadProducts}
                className="mt-2 text-sm underline"
              >
                Try Again
              </button>

            </div>
          )}

          {/* ================================================= */}
          {/* FILTERS */}
          {/* ================================================= */}

          <div className="bg-white rounded-xl shadow-sm p-4 mb-6">

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">

              {/* SEARCH */}

              <div className="relative">

                <Search
                  size={18}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                />

                <input
                  type="text"
                  placeholder="Search product or brand..."
                  value={search}
                  onChange={(e) =>
                    setSearch(e.target.value)
                  }
                  className="w-full border border-gray-300 rounded-lg pl-10 pr-4 py-2.5 outline-none focus:ring-2 focus:ring-orange-500"
                />

              </div>

              {/* CATEGORY */}

              <select
                value={categoryFilter}
                onChange={(e) =>
                  setCategoryFilter(e.target.value)
                }
                className="border border-gray-300 rounded-lg px-4 py-2.5 outline-none focus:ring-2 focus:ring-orange-500"
              >

                <option value="All">
                  All Categories
                </option>

                {categories.map((category) => (
                  <option
                    key={category}
                    value={category}
                  >
                    {category}
                  </option>
                ))}

              </select>

              {/* STATUS */}

              <select
                value={statusFilter}
                onChange={(e) =>
                  setStatusFilter(e.target.value)
                }
                className="border border-gray-300 rounded-lg px-4 py-2.5 outline-none focus:ring-2 focus:ring-orange-500"
              >

                <option value="All">
                  All Status
                </option>

                <option value="Active">
                  Active
                </option>

                <option value="Inactive">
                  Inactive
                </option>

                <option value="Out of Stock">
                  Out of Stock
                </option>

              </select>

            </div>
          </div>

          {/* ================================================= */}
          {/* LOADING */}
          {/* ================================================= */}

          {loading ? (

            <div className="bg-white rounded-xl shadow-sm min-h-[400px] flex flex-col items-center justify-center">

              <Loader2
                size={40}
                className="animate-spin text-orange-500"
              />

              <p className="text-gray-500 mt-3">
                Loading products...
              </p>

            </div>

          ) : (

            <>

              {/* ================================================= */}
              {/* PRODUCT COUNT */}
              {/* ================================================= */}

              <div className="mb-4 text-sm text-gray-500">

                Showing{" "}

                <span className="font-semibold text-gray-900">
                  {filteredProducts.length}
                </span>

                {" "}of{" "}

                <span className="font-semibold text-gray-900">
                  {products.length}
                </span>

                {" "}products

              </div>

              {/* ================================================= */}
              {/* EMPTY STATE */}
              {/* ================================================= */}

              {filteredProducts.length === 0 ? (

                <div className="bg-white rounded-xl shadow-sm min-h-[350px] flex flex-col items-center justify-center">

                  <Package
                    size={50}
                    className="text-gray-300"
                  />

                  <h3 className="text-lg font-semibold mt-4">
                    No products found
                  </h3>

                  <p className="text-gray-500 mt-1">
                    Try changing your search or filters.
                  </p>

                </div>

              ) : (

                /* ================================================= */
                /* PRODUCT TABLE */
                /* ================================================= */

                <div className="bg-white rounded-xl shadow-sm overflow-hidden">

                  <div className="overflow-x-auto">

                    <table className="w-full min-w-[950px]">

                      <thead className="bg-gray-50">

                        <tr>

                          <th className="text-left px-5 py-4 text-sm font-semibold text-gray-700">
                            Product
                          </th>

                          <th className="text-left px-5 py-4 text-sm font-semibold text-gray-700">
                            Category
                          </th>

                          <th className="text-left px-5 py-4 text-sm font-semibold text-gray-700">
                            Wholesale Price
                          </th>

                          <th className="text-left px-5 py-4 text-sm font-semibold text-gray-700">
                            Stock
                          </th>

                          <th className="text-left px-5 py-4 text-sm font-semibold text-gray-700">
                            Status
                          </th>

                          <th className="text-right px-5 py-4 text-sm font-semibold text-gray-700">
                            Actions
                          </th>

                        </tr>

                      </thead>

                      <tbody>

                        {filteredProducts.map(
                          (product) => {

                            const stock =
                              getProductStock(product);

                            const status =
                              getProductStatus(product);

                            return (

                              <tr
                                key={product.id}
                                className="border-t hover:bg-gray-50 transition"
                              >

                                {/* ================================================= */}
                                {/* PRODUCT */}
                                {/* ================================================= */}

                                <td className="px-5 py-4">

                                  <div className="flex items-center gap-3">

                                    {/* IMAGE */}

                                    <div className="w-12 h-12 rounded-lg bg-gray-100 flex items-center justify-center overflow-hidden flex-shrink-0">

                                      {product.imageUrl ? (

                                        <img
                                          src={product.imageUrl}
                                          alt={
                                            product.productName ||
                                            "Product"
                                          }
                                          className="w-full h-full object-cover"
                                          onError={(e) => {
                                            e.currentTarget.style.display =
                                              "none";
                                          }}
                                        />

                                      ) : (

                                        <Package
                                          size={22}
                                          className="text-gray-400"
                                        />

                                      )}

                                    </div>

                                    {/* NAME */}

                                    <div>

                                      <p className="font-semibold text-gray-900">
                                        {product.productName ||
                                          "Unnamed Product"}
                                      </p>

                                      {product.brand && (
                                        <p className="text-xs text-gray-500 mt-1">
                                          Brand:{" "}
                                          {product.brand}
                                        </p>
                                      )}

                                      {product.minOrderQty && (
                                        <p className="text-xs text-gray-400 mt-1">
                                          MOQ:{" "}
                                          {product.minOrderQty}
                                        </p>
                                      )}

                                    </div>

                                  </div>

                                </td>

                                {/* ================================================= */}
                                {/* CATEGORY */}
                                {/* ================================================= */}

                                <td className="px-5 py-4 text-gray-600">

                                  {product.categoryName ||
                                    "N/A"}

                                </td>

                                {/* ================================================= */}
                                {/* PRICE */}
                                {/* ================================================= */}

                                <td className="px-5 py-4">

                                  <span className="font-semibold text-gray-900">

                                    ₹
                                    {Number(
                                      product.wholesalePrice || 0
                                    ).toLocaleString(
                                      "en-IN"
                                    )}

                                  </span>

                                </td>

                                {/* ================================================= */}
                                {/* STOCK */}
                                {/* ================================================= */}

                                <td className="px-5 py-4">

                                  <span
                                    className={
                                      stock === 0
                                        ? "text-red-600 font-medium"
                                        : "text-gray-700 font-medium"
                                    }
                                  >
                                    {stock}
                                  </span>

                                </td>

                                {/* ================================================= */}
                                {/* STATUS */}
                                {/* ================================================= */}

                                <td className="px-5 py-4">

                                  <span
                                    className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusStyle(
                                      status
                                    )}`}
                                  >
                                    {status}
                                  </span>

                                </td>

                                {/* ================================================= */}
                                {/* ACTIONS */}
                                {/* ================================================= */}

                                <td className="px-5 py-4">

                                  <div className="flex justify-end gap-2">

                                    {/* EDIT */}

                                    <Link
                                      to={`/admin/products/edit/${product.id}`}
                                      className="p-2 rounded-lg text-blue-600 hover:bg-blue-50 transition"
                                      title="Edit Product"
                                    >
                                      <Edit size={18} />
                                    </Link>

                                    {/* DELETE */}

                                    <button
                                      onClick={() =>
                                        handleDelete(
                                          product.id
                                        )
                                      }
                                      className="p-2 rounded-lg text-red-600 hover:bg-red-50 transition"
                                      title="Delete Product"
                                    >
                                      <Trash2
                                        size={18}
                                      />
                                    </button>

                                  </div>

                                </td>

                              </tr>

                            );
                          }
                        )}

                      </tbody>

                    </table>

                  </div>

                </div>

              )}

            </>

          )}

        </main>

      </div>

    </div>
  );
};

export default AdminProducts;