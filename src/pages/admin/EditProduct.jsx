import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, Save, Upload } from "lucide-react";

import AdminHeader from "../../components/admin/AdminHeader";
import AdminSidebar from "../../components/admin/AdminSidebar";

const EditProduct = () => {
  const navigate = useNavigate();
  const { id } = useParams();

  // Abhi dummy product data
  // Baad mein API se product ID ke according data aayega
  const [formData, setFormData] = useState({
    name: "Classic Sports Shoes",
    description:
      "Comfortable and stylish sports shoes for everyday use.",
    category: "Sports",
    brand: "FootWare",
    price: "1999",
    wholesalePrice: "1499",
    moq: "10",
    stock: "45",
    sku: "FW-001",
    status: "Active",
  });

  const [image, setImage] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleImageChange = (e) => {
    setImage(e.target.files[0]);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    console.log("Product ID:", id);
    console.log("Updated Product:", formData);
    console.log("Updated Image:", image);

    // API integration baad mein karenge

    navigate("/admin/products");
  };

  return (
    <div className="min-h-screen bg-[#fafafa]">

      <AdminHeader />

      <div className="flex">

        <AdminSidebar />

        <main className="flex-1 p-8">

          {/* Header */}
          <div className="mb-8 flex items-center gap-4">

            <button
              onClick={() => navigate("/admin/products")}
              className="flex h-10 w-10 items-center justify-center rounded-lg border border-gray-200 bg-white text-gray-600 transition hover:bg-orange-50 hover:text-[#e85d04]"
            >
              <ArrowLeft size={19} />
            </button>

            <div>
              <h2 className="text-3xl font-bold text-[#171717]">
                Edit Product
              </h2>

              <p className="mt-1 text-gray-500">
                Update product information and inventory.
              </p>
            </div>

          </div>

          <form onSubmit={handleSubmit}>

            <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">

              {/* Product Information */}
              <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm lg:col-span-2">

                <h3 className="mb-6 text-xl font-bold text-[#171717]">
                  Product Information
                </h3>

                <div className="grid grid-cols-1 gap-5 md:grid-cols-2">

                  {/* Product Name */}
                  <div className="md:col-span-2">

                    <label className="mb-2 block text-sm font-medium text-gray-700">
                      Product Name
                    </label>

                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm outline-none focus:border-[#e85d04] focus:ring-1 focus:ring-[#e85d04]"
                    />

                  </div>

                  {/* Brand */}
                  <div>

                    <label className="mb-2 block text-sm font-medium text-gray-700">
                      Brand
                    </label>

                    <input
                      type="text"
                      name="brand"
                      value={formData.brand}
                      onChange={handleChange}
                      className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm outline-none focus:border-[#e85d04]"
                    />

                  </div>

                  {/* Category */}
                  <div>

                    <label className="mb-2 block text-sm font-medium text-gray-700">
                      Category
                    </label>

                    <select
                      name="category"
                      value={formData.category}
                      onChange={handleChange}
                      required
                      className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-sm outline-none focus:border-[#e85d04]"
                    >
                      <option value="Sports">Sports</option>
                      <option value="Running">Running</option>
                      <option value="Casual">Casual</option>
                      <option value="Formal">Formal</option>
                      <option value="Sneakers">Sneakers</option>
                      <option value="Sandals">Sandals</option>
                    </select>

                  </div>

                  {/* SKU */}
                  <div>

                    <label className="mb-2 block text-sm font-medium text-gray-700">
                      SKU
                    </label>

                    <input
                      type="text"
                      name="sku"
                      value={formData.sku}
                      onChange={handleChange}
                      className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm outline-none focus:border-[#e85d04]"
                    />

                  </div>

                  {/* Status */}
                  <div>

                    <label className="mb-2 block text-sm font-medium text-gray-700">
                      Status
                    </label>

                    <select
                      name="status"
                      value={formData.status}
                      onChange={handleChange}
                      className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-sm outline-none focus:border-[#e85d04]"
                    >
                      <option value="Active">Active</option>
                      <option value="Inactive">Inactive</option>
                    </select>

                  </div>

                  {/* Description */}
                  <div className="md:col-span-2">

                    <label className="mb-2 block text-sm font-medium text-gray-700">
                      Description
                    </label>

                    <textarea
                      name="description"
                      value={formData.description}
                      onChange={handleChange}
                      rows="5"
                      className="w-full resize-none rounded-lg border border-gray-300 px-4 py-3 text-sm outline-none focus:border-[#e85d04] focus:ring-1 focus:ring-[#e85d04]"
                    />

                  </div>

                </div>

              </div>

              {/* Image */}
              <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">

                <h3 className="mb-6 text-xl font-bold text-[#171717]">
                  Product Image
                </h3>

                <div className="mb-4 flex h-40 items-center justify-center rounded-xl bg-gray-100">

                  <span className="text-5xl">👟</span>

                </div>

                <label className="flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-gray-300 p-6 text-center transition hover:border-[#e85d04] hover:bg-orange-50">

                  <Upload
                    size={28}
                    className="mb-2 text-[#e85d04]"
                  />

                  <p className="text-sm font-semibold text-gray-700">
                    Change Image
                  </p>

                  <p className="mt-1 text-xs text-gray-400">
                    PNG, JPG or WEBP
                  </p>

                  <input
                    type="file"
                    accept="image/png,image/jpeg,image/webp"
                    onChange={handleImageChange}
                    className="hidden"
                  />

                </label>

                {image && (
                  <p className="mt-3 text-sm text-gray-600">
                    Selected:{" "}
                    <span className="font-medium text-[#e85d04]">
                      {image.name}
                    </span>
                  </p>
                )}

              </div>

              {/* Pricing */}
              <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm lg:col-span-2">

                <h3 className="mb-6 text-xl font-bold text-[#171717]">
                  Pricing & Wholesale
                </h3>

                <div className="grid grid-cols-1 gap-5 md:grid-cols-3">

                  {/* Retail Price */}
                  <div>

                    <label className="mb-2 block text-sm font-medium text-gray-700">
                      Retail Price
                    </label>

                    <input
                      type="number"
                      name="price"
                      value={formData.price}
                      onChange={handleChange}
                      min="0"
                      required
                      className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm outline-none focus:border-[#e85d04]"
                    />

                  </div>

                  {/* Wholesale Price */}
                  <div>

                    <label className="mb-2 block text-sm font-medium text-gray-700">
                      Wholesale Price
                    </label>

                    <input
                      type="number"
                      name="wholesalePrice"
                      value={formData.wholesalePrice}
                      onChange={handleChange}
                      min="0"
                      className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm outline-none focus:border-[#e85d04]"
                    />

                  </div>

                  {/* MOQ */}
                  <div>

                    <label className="mb-2 block text-sm font-medium text-gray-700">
                      MOQ
                    </label>

                    <input
                      type="number"
                      name="moq"
                      value={formData.moq}
                      onChange={handleChange}
                      min="1"
                      className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm outline-none focus:border-[#e85d04]"
                    />

                  </div>

                </div>

              </div>

              {/* Inventory */}
              <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">

                <h3 className="mb-6 text-xl font-bold text-[#171717]">
                  Inventory
                </h3>

                <label className="mb-2 block text-sm font-medium text-gray-700">
                  Stock Quantity
                </label>

                <input
                  type="number"
                  name="stock"
                  value={formData.stock}
                  onChange={handleChange}
                  min="0"
                  required
                  className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm outline-none focus:border-[#e85d04]"
                />

              </div>

            </div>

            {/* Buttons */}
            <div className="mt-6 flex justify-end gap-3">

              <button
                type="button"
                onClick={() => navigate("/admin/products")}
                className="rounded-lg border border-gray-300 bg-white px-6 py-3 text-sm font-semibold text-gray-600 transition hover:bg-gray-50"
              >
                Cancel
              </button>

              <button
                type="submit"
                className="inline-flex items-center gap-2 rounded-lg bg-[#171717] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#e85d04]"
              >
                <Save size={18} />
                Update Product
              </button>

            </div>

          </form>

        </main>

      </div>

    </div>
  );
};

export default EditProduct;