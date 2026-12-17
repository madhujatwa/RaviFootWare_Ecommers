import { useState } from "react";
import {
  Plus,
  Search,
  Edit,
  Trash2,
  FolderOpen,
  X,
} from "lucide-react";

import AdminHeader from "../../components/admin/AdminHeader";
import AdminSidebar from "../../components/admin/AdminSidebar";

const AdminCategories = () => {
  const [showModal, setShowModal] = useState(false);
  const [editingCategory, setEditingCategory] = useState(null);

  const [categoryName, setCategoryName] = useState("");

  const [categories, setCategories] = useState([
    {
      id: 1,
      name: "Sports",
      products: 25,
      status: "Active",
    },
    {
      id: 2,
      name: "Running",
      products: 18,
      status: "Active",
    },
    {
      id: 3,
      name: "Casual",
      products: 32,
      status: "Active",
    },
    {
      id: 4,
      name: "Formal",
      products: 15,
      status: "Active",
    },
    {
      id: 5,
      name: "Sneakers",
      products: 20,
      status: "Active",
    },
  ]);

  const openAddModal = () => {
    setEditingCategory(null);
    setCategoryName("");
    setShowModal(true);
  };

  const openEditModal = (category) => {
    setEditingCategory(category);
    setCategoryName(category.name);
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setEditingCategory(null);
    setCategoryName("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!categoryName.trim()) {
      return;
    }

    if (editingCategory) {
      // Update category
      setCategories((prev) =>
        prev.map((category) =>
          category.id === editingCategory.id
            ? {
                ...category,
                name: categoryName,
              }
            : category
        )
      );
    } else {
      // Add category
      const newCategory = {
        id: Date.now(),
        name: categoryName,
        products: 0,
        status: "Active",
      };

      setCategories((prev) => [...prev, newCategory]);
    }

    closeModal();
  };

  const handleDelete = (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this category?"
    );

    if (confirmed) {
      setCategories((prev) =>
        prev.filter((category) => category.id !== id)
      );
    }
  };

  return (
    <div className="min-h-screen bg-[#fafafa]">

      {/* Header */}
      <AdminHeader />

      <div className="flex">

        {/* Sidebar */}
        <AdminSidebar />

        {/* Main Content */}
        <main className="flex-1 p-8">

          {/* Page Header */}
          <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-center">

            <div>
              <h2 className="text-3xl font-bold text-[#171717]">
                Categories
              </h2>

              <p className="mt-1 text-gray-500">
                Manage product categories for your store.
              </p>
            </div>

            <button
              onClick={openAddModal}
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#171717] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#e85d04]"
            >
              <Plus size={19} />
              Add Category
            </button>

          </div>

          {/* Search */}
          <div className="mb-6 rounded-xl border border-gray-200 bg-white p-5 shadow-sm">

            <div className="relative max-w-md">

              <Search
                size={19}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
              />

              <input
                type="text"
                placeholder="Search categories..."
                className="w-full rounded-lg border border-gray-300 py-3 pl-10 pr-4 text-sm outline-none transition focus:border-[#e85d04] focus:ring-1 focus:ring-[#e85d04]"
              />

            </div>

          </div>

          {/* Category Table */}
          <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">

            <div className="border-b border-gray-200 px-6 py-5">

              <h3 className="text-xl font-bold text-[#171717]">
                All Categories
              </h3>

              <p className="mt-1 text-sm text-gray-500">
                Total {categories.length} categories
              </p>

            </div>

            <div className="overflow-x-auto">

              <table className="w-full text-left">

                <thead className="bg-gray-50 text-sm text-gray-500">

                  <tr>

                    <th className="px-6 py-4 font-medium">
                      Category
                    </th>

                    <th className="px-6 py-4 font-medium">
                      Products
                    </th>

                    <th className="px-6 py-4 font-medium">
                      Status
                    </th>

                    <th className="px-6 py-4 text-center font-medium">
                      Actions
                    </th>

                  </tr>

                </thead>

                <tbody className="divide-y divide-gray-100">

                  {categories.map((category) => (

                    <tr
                      key={category.id}
                      className="transition hover:bg-gray-50"
                    >

                      {/* Category */}
                      <td className="px-6 py-4">

                        <div className="flex items-center gap-3">

                          <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-orange-50 text-[#e85d04]">
                            <FolderOpen size={20} />
                          </div>

                          <div>
                            <p className="text-sm font-semibold text-[#171717]">
                              {category.name}
                            </p>

                            <p className="text-xs text-gray-400">
                              ID: {category.id}
                            </p>
                          </div>

                        </div>

                      </td>

                      {/* Products */}
                      <td className="px-6 py-4 text-sm text-gray-600">
                        {category.products}
                      </td>

                      {/* Status */}
                      <td className="px-6 py-4">

                        <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-semibold text-green-700">
                          {category.status}
                        </span>

                      </td>

                      {/* Actions */}
                      <td className="px-6 py-4">

                        <div className="flex items-center justify-center gap-2">

                          <button
                            onClick={() =>
                              openEditModal(category)
                            }
                            className="flex h-9 w-9 items-center justify-center rounded-lg text-gray-500 transition hover:bg-orange-50 hover:text-[#e85d04]"
                            title="Edit Category"
                          >
                            <Edit size={17} />
                          </button>

                          <button
                            onClick={() =>
                              handleDelete(category.id)
                            }
                            className="flex h-9 w-9 items-center justify-center rounded-lg text-gray-500 transition hover:bg-red-50 hover:text-red-600"
                            title="Delete Category"
                          >
                            <Trash2 size={17} />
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

      {/* Add / Edit Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-4">

          <div className="w-full max-w-md rounded-xl bg-white shadow-xl">

            {/* Modal Header */}
            <div className="flex items-center justify-between border-b border-gray-200 px-6 py-5">

              <div>
                <h3 className="text-xl font-bold text-[#171717]">
                  {editingCategory
                    ? "Edit Category"
                    : "Add Category"}
                </h3>

                <p className="mt-1 text-sm text-gray-500">
                  {editingCategory
                    ? "Update category information."
                    : "Create a new product category."}
                </p>
              </div>

              <button
                onClick={closeModal}
                className="flex h-9 w-9 items-center justify-center rounded-lg text-gray-500 transition hover:bg-gray-100"
              >
                <X size={19} />
              </button>

            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="p-6">

              <label className="mb-2 block text-sm font-medium text-gray-700">
                Category Name
              </label>

              <input
                type="text"
                value={categoryName}
                onChange={(e) =>
                  setCategoryName(e.target.value)
                }
                placeholder="Enter category name"
                required
                className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm outline-none transition focus:border-[#e85d04] focus:ring-1 focus:ring-[#e85d04]"
              />

              {/* Buttons */}
              <div className="mt-6 flex justify-end gap-3">

                <button
                  type="button"
                  onClick={closeModal}
                  className="rounded-lg border border-gray-300 bg-white px-5 py-3 text-sm font-semibold text-gray-600 transition hover:bg-gray-50"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="rounded-lg bg-[#171717] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#e85d04]"
                >
                  {editingCategory
                    ? "Update Category"
                    : "Add Category"}
                </button>

              </div>

            </form>

          </div>

        </div>
      )}

    </div>
  );
};

export default AdminCategories;