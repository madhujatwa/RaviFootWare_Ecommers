import { useState } from "react";
import { ArrowLeft, Save, Loader2 } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

import AdminHeader from "../../components/admin/AdminHeader";
import AdminSidebar from "../../components/admin/AdminSidebar";

const AddCategory = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    categoryName: "",
    subCategory: "",
    imageUrl: "",
    description: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const token = localStorage.getItem("accessToken");

  // ==============================
  // HANDLE INPUT
  // ==============================
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // ==============================
  // SUBMIT
  // ==============================
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);
      setError("");

      const response = await axios.post(
        "http://localhost:8080/api/categories",
        {
          categoryName: formData.categoryName,
          subCategory: formData.subCategory,
          imageUrl: formData.imageUrl,
          description: formData.description,
        },
        {
          headers: token
            ? {
                Authorization: `Bearer ${token}`,
              }
            : {},
        }
      );

      console.log("Category Created:", response.data);

      alert("Category added successfully!");

      navigate("/admin/categories");
    } catch (err) {
      console.error("Add Category Error:", err);

      setError(
        err.response?.data?.message ||
          "Unable to create category."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#fafafa]">
      {/* HEADER */}
      <AdminHeader />

      <div className="flex">
        {/* SIDEBAR */}
        <AdminSidebar />

        {/* MAIN */}
        <main className="flex-1 p-6 lg:p-8">

          {/* TOP */}
          <div className="mb-6">
            <Link
              to="/admin/categories"
              className="mb-4 inline-flex items-center gap-2 text-sm font-semibold text-gray-500 transition hover:text-[#e85d04]"
            >
              <ArrowLeft size={17} />
              Back to Categories
            </Link>

            <h1 className="text-2xl font-bold text-[#171717]">
              Add Category
            </h1>

            <p className="mt-1 text-sm text-gray-500">
              Create a new product category
            </p>
          </div>

          {/* ERROR */}
          {error && (
            <div className="mb-5 rounded-lg border border-red-200 bg-red-50 p-4 text-sm font-medium text-red-600">
              {error}
            </div>
          )}

          {/* FORM CARD */}
          <div className="max-w-3xl rounded-xl border border-gray-200 bg-white p-6 shadow-sm lg:p-8">

            <form
              onSubmit={handleSubmit}
              className="space-y-6"
            >

              {/* CATEGORY NAME */}
              <div>
                <label className="mb-2 block text-sm font-semibold text-gray-700">
                  Category Name
                </label>

                <input
                  type="text"
                  name="categoryName"
                  value={formData.categoryName}
                  onChange={handleChange}
                  placeholder="e.g. Men, Women, Kids"
                  required
                  className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm outline-none transition focus:border-[#e85d04] focus:ring-1 focus:ring-[#e85d04]"
                />
              </div>

              {/* SUB CATEGORY */}
              <div>
                <label className="mb-2 block text-sm font-semibold text-gray-700">
                  Subcategory
                </label>

                <input
                  type="text"
                  name="subCategory"
                  value={formData.subCategory}
                  onChange={handleChange}
                  placeholder="e.g. Running Shoes"
                  className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm outline-none transition focus:border-[#e85d04] focus:ring-1 focus:ring-[#e85d04]"
                />
              </div>

              {/* IMAGE URL */}
              <div>
                <label className="mb-2 block text-sm font-semibold text-gray-700">
                  Image URL
                </label>

                <input
                  type="url"
                  name="imageUrl"
                  value={formData.imageUrl}
                  onChange={handleChange}
                  placeholder="https://example.com/category-image.jpg"
                  className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm outline-none transition focus:border-[#e85d04] focus:ring-1 focus:ring-[#e85d04]"
                />

                <p className="mt-1 text-xs text-gray-400">
                  For now, provide an image URL. Actual file upload
                  can be added later.
                </p>
              </div>

              {/* DESCRIPTION */}
              <div>
                <label className="mb-2 block text-sm font-semibold text-gray-700">
                  Description
                </label>

                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  placeholder="Enter category description..."
                  rows={5}
                  className="w-full resize-none rounded-lg border border-gray-300 px-4 py-3 text-sm outline-none transition focus:border-[#e85d04] focus:ring-1 focus:ring-[#e85d04]"
                />
              </div>

              {/* BUTTONS */}
              <div className="flex flex-col gap-3 border-t border-gray-100 pt-6 sm:flex-row sm:justify-end">

                <Link
                  to="/admin/categories"
                  className="rounded-lg border border-gray-300 px-6 py-3 text-center text-sm font-semibold text-gray-600 transition hover:bg-gray-50"
                >
                  Cancel
                </Link>

                <button
                  type="submit"
                  disabled={loading}
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#171717] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#e85d04] disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {loading ? (
                    <>
                      <Loader2
                        size={18}
                        className="animate-spin"
                      />
                      Saving...
                    </>
                  ) : (
                    <>
                      <Save size={18} />
                      Save Category
                    </>
                  )}
                </button>

              </div>
            </form>
          </div>
        </main>
      </div>
    </div>
  );
};

export default AddCategory;