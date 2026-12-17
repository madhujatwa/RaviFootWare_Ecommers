import { useState } from "react";
import {
  Search,
  Edit,
  Tag,
  Package,
  Percent,
} from "lucide-react";

import AdminHeader from "../../components/admin/AdminHeader";
import AdminSidebar from "../../components/admin/AdminSidebar";

const AdminPricing = () => {
  const [pricingData, setPricingData] = useState([
    {
      id: 1,
      product: "Classic Sports Shoes",
      category: "Sports",
      retailPrice: 1999,
      wholesalePrice: 1499,
      moq: 10,
      discount: 10,
      status: "Active",
    },
    {
      id: 2,
      product: "Running Shoes",
      category: "Running",
      retailPrice: 2499,
      wholesalePrice: 1899,
      moq: 15,
      discount: 12,
      status: "Active",
    },
    {
      id: 3,
      product: "Casual Sneakers",
      category: "Casual",
      retailPrice: 1799,
      wholesalePrice: 1299,
      moq: 20,
      discount: 15,
      status: "Active",
    },
    {
      id: 4,
      product: "Formal Shoes",
      category: "Formal",
      retailPrice: 2999,
      wholesalePrice: 2199,
      moq: 10,
      discount: 10,
      status: "Inactive",
    },
  ]);

  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("");
  const [editingProduct, setEditingProduct] = useState(null);

  const filteredData = pricingData.filter((item) => {
    const matchesSearch = item.product
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesCategory =
      categoryFilter === "" ||
      item.category === categoryFilter;

    return matchesSearch && matchesCategory;
  });

  const handleEdit = (item) => {
    setEditingProduct({ ...item });
  };

  const handleSave = () => {
    setPricingData((prev) =>
      prev.map((item) =>
        item.id === editingProduct.id
          ? editingProduct
          : item
      )
    );

    setEditingProduct(null);
  };

  return (
    <div className="min-h-screen bg-[#fafafa]">

      <AdminHeader />

      <div className="flex">

        <AdminSidebar />

        <main className="flex-1 p-8">

          {/* Header */}
          <div className="mb-8">

            <h2 className="text-3xl font-bold text-[#171717]">
              Wholesale Pricing
            </h2>

            <p className="mt-1 text-gray-500">
              Manage wholesale prices, MOQ and bulk discounts.
            </p>

          </div>

          {/* Stats */}
          <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-3">

            <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">

              <div className="flex items-center justify-between">

                <div>
                  <p className="text-sm text-gray-500">
                    Products
                  </p>

                  <h3 className="mt-1 text-2xl font-bold text-[#171717]">
                    {pricingData.length}
                  </h3>
                </div>

                <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-orange-50 text-[#e85d04]">
                  <Package size={21} />
                </div>

              </div>

            </div>

            <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">

              <div className="flex items-center justify-between">

                <div>
                  <p className="text-sm text-gray-500">
                    Active Pricing
                  </p>

                  <h3 className="mt-1 text-2xl font-bold text-green-600">
                    {
                      pricingData.filter(
                        (item) => item.status === "Active"
                      ).length
                    }
                  </h3>
                </div>

                <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-green-50 text-green-600">
                  <Tag size={21} />
                </div>

              </div>

            </div>

            <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">

              <div className="flex items-center justify-between">

                <div>
                  <p className="text-sm text-gray-500">
                    Avg. Discount
                  </p>

                  <h3 className="mt-1 text-2xl font-bold text-[#e85d04]">
                    {Math.round(
                      pricingData.reduce(
                        (sum, item) => sum + item.discount,
                        0
                      ) / pricingData.length
                    )}
                    %
                  </h3>
                </div>

                <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-orange-50 text-[#e85d04]">
                  <Percent size={21} />
                </div>

              </div>

            </div>

          </div>

          {/* Filters */}
          <div className="mb-6 rounded-xl border border-gray-200 bg-white p-5 shadow-sm">

            <div className="flex flex-col gap-4 md:flex-row">

              {/* Search */}
              <div className="relative flex-1">

                <Search
                  size={19}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                />

                <input
                  type="text"
                  value={search}
                  onChange={(e) =>
                    setSearch(e.target.value)
                  }
                  placeholder="Search product..."
                  className="w-full rounded-lg border border-gray-300 py-3 pl-10 pr-4 text-sm outline-none transition focus:border-[#e85d04] focus:ring-1 focus:ring-[#e85d04]"
                />

              </div>

              {/* Category */}
              <select
                value={categoryFilter}
                onChange={(e) =>
                  setCategoryFilter(e.target.value)
                }
                className="rounded-lg border border-gray-300 bg-white px-4 py-3 text-sm text-gray-600 outline-none focus:border-[#e85d04]"
              >
                <option value="">All Categories</option>
                <option value="Sports">Sports</option>
                <option value="Running">Running</option>
                <option value="Casual">Casual</option>
                <option value="Formal">Formal</option>
              </select>

            </div>

          </div>

          {/* Pricing Table */}
          <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">

            <div className="border-b border-gray-200 px-6 py-5">

              <h3 className="text-xl font-bold text-[#171717]">
                Product Pricing
              </h3>

              <p className="mt-1 text-sm text-gray-500">
                Showing {filteredData.length} products
              </p>

            </div>

            <div className="overflow-x-auto">

              <table className="w-full text-left">

                <thead className="bg-gray-50 text-sm text-gray-500">

                  <tr>

                    <th className="px-6 py-4 font-medium">
                      Product
                    </th>

                    <th className="px-6 py-4 font-medium">
                      Category
                    </th>

                    <th className="px-6 py-4 font-medium">
                      Retail Price
                    </th>

                    <th className="px-6 py-4 font-medium">
                      Wholesale Price
                    </th>

                    <th className="px-6 py-4 font-medium">
                      MOQ
                    </th>

                    <th className="px-6 py-4 font-medium">
                      Bulk Discount
                    </th>

                    <th className="px-6 py-4 font-medium">
                      Status
                    </th>

                    <th className="px-6 py-4 text-center font-medium">
                      Action
                    </th>

                  </tr>

                </thead>

                <tbody className="divide-y divide-gray-100">

                  {filteredData.map((item) => (

                    <tr
                      key={item.id}
                      className="transition hover:bg-gray-50"
                    >

                      {/* Product */}
                      <td className="px-6 py-4">

                        <div className="flex items-center gap-3">

                          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gray-100">
                            <Package
                              size={19}
                              className="text-gray-500"
                            />
                          </div>

                          <span className="text-sm font-semibold text-gray-800">
                            {item.product}
                          </span>

                        </div>

                      </td>

                      {/* Category */}
                      <td className="px-6 py-4">

                        <span className="rounded-full bg-gray-100 px-3 py-1 text-xs font-medium text-gray-600">
                          {item.category}
                        </span>

                      </td>

                      {/* Retail */}
                      <td className="px-6 py-4 text-sm text-gray-600">
                        ₹{item.retailPrice.toLocaleString("en-IN")}
                      </td>

                      {/* Wholesale */}
                      <td className="px-6 py-4">

                        <span className="text-sm font-bold text-[#e85d04]">
                          ₹
                          {item.wholesalePrice.toLocaleString(
                            "en-IN"
                          )}
                        </span>

                      </td>

                      {/* MOQ */}
                      <td className="px-6 py-4">

                        <span className="text-sm font-semibold text-gray-700">
                          {item.moq} units
                        </span>

                      </td>

                      {/* Discount */}
                      <td className="px-6 py-4">

                        <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-semibold text-green-700">
                          {item.discount}% OFF
                        </span>

                      </td>

                      {/* Status */}
                      <td className="px-6 py-4">

                        <span
                          className={`rounded-full px-3 py-1 text-xs font-semibold ${
                            item.status === "Active"
                              ? "bg-green-100 text-green-700"
                              : "bg-gray-100 text-gray-600"
                          }`}
                        >
                          {item.status}
                        </span>

                      </td>

                      {/* Action */}
                      <td className="px-6 py-4">

                        <div className="flex justify-center">

                          <button
                            onClick={() =>
                              handleEdit(item)
                            }
                            className="flex h-9 w-9 items-center justify-center rounded-lg text-gray-500 transition hover:bg-orange-50 hover:text-[#e85d04]"
                            title="Edit Pricing"
                          >
                            <Edit size={18} />
                          </button>

                        </div>

                      </td>

                    </tr>

                  ))}

                </tbody>

              </table>

            </div>

          </div>

        </main>

      </div>

      {/* Edit Pricing Modal */}
      {editingProduct && (

        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">

          <div className="w-full max-w-lg rounded-2xl bg-white shadow-xl">

            {/* Modal Header */}
            <div className="border-b border-gray-200 px-6 py-5">

              <h3 className="text-xl font-bold text-[#171717]">
                Edit Wholesale Pricing
              </h3>

              <p className="mt-1 text-sm text-gray-500">
                {editingProduct.product}
              </p>

            </div>

            {/* Form */}
            <div className="space-y-5 px-6 py-6">

              {/* Wholesale Price */}
              <div>

                <label className="mb-2 block text-sm font-medium text-gray-700">
                  Wholesale Price
                </label>

                <input
                  type="number"
                  value={editingProduct.wholesalePrice}
                  onChange={(e) =>
                    setEditingProduct({
                      ...editingProduct,
                      wholesalePrice: Number(
                        e.target.value
                      ),
                    })
                  }
                  className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-[#e85d04]"
                />

              </div>

              {/* MOQ */}
              <div>

                <label className="mb-2 block text-sm font-medium text-gray-700">
                  Minimum Order Quantity (MOQ)
                </label>

                <input
                  type="number"
                  value={editingProduct.moq}
                  onChange={(e) =>
                    setEditingProduct({
                      ...editingProduct,
                      moq: Number(e.target.value),
                    })
                  }
                  className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-[#e85d04]"
                />

              </div>

              {/* Discount */}
              <div>

                <label className="mb-2 block text-sm font-medium text-gray-700">
                  Bulk Discount (%)
                </label>

                <input
                  type="number"
                  min="0"
                  max="100"
                  value={editingProduct.discount}
                  onChange={(e) =>
                    setEditingProduct({
                      ...editingProduct,
                      discount: Number(
                        e.target.value
                      ),
                    })
                  }
                  className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-[#e85d04]"
                />

              </div>

              {/* Status */}
              <div>

                <label className="mb-2 block text-sm font-medium text-gray-700">
                  Pricing Status
                </label>

                <select
                  value={editingProduct.status}
                  onChange={(e) =>
                    setEditingProduct({
                      ...editingProduct,
                      status: e.target.value,
                    })
                  }
                  className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 outline-none focus:border-[#e85d04]"
                >
                  <option value="Active">Active</option>
                  <option value="Inactive">Inactive</option>
                </select>

              </div>

            </div>

            {/* Modal Footer */}
            <div className="flex justify-end gap-3 border-t border-gray-200 px-6 py-5">

              <button
                onClick={() => setEditingProduct(null)}
                className="rounded-lg border border-gray-300 px-5 py-2.5 text-sm font-semibold text-gray-600 transition hover:bg-gray-50"
              >
                Cancel
              </button>

              <button
                onClick={handleSave}
                className="rounded-lg bg-[#e85d04] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#d94f00]"
              >
                Save Changes
              </button>

            </div>

          </div>

        </div>

      )}

    </div>
  );
};

export default AdminPricing;5