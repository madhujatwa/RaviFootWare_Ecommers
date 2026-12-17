import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  Save,
  Upload,
  Loader2,
  Plus,
  Trash2,
} from "lucide-react";

import AdminHeader from "../../components/admin/AdminHeader";
import AdminSidebar from "../../components/admin/AdminSidebar";

import {
  createProduct,
  getCategories,
  createProductVariant,
  uploadProductImage,
} from "../../api/adminApi";

const AddProduct = () => {
  const navigate = useNavigate();

  // =========================
  // Product Form State
  // =========================
  const [formData, setFormData] = useState({
    productName: "",
    description: "",
    categoryId: "",
    brand: "",
    gender: "",
    wholesalePrice: "",
    distributorPrice: "",
    minOrderQty: "",
    isActive: true,
  });

  // =========================
  // Variant State
  // =========================
  const [variants, setVariants] = useState([
    {
      color: "",
      size: "",
      sizeSystem: "UK",
      stockQuantity: "",
      sku: "",
      wholesalePrice: "",
      minimumOrderQuantity: "",
    },
  ]);

  // =========================
  // Other States
  // =========================
  const [categories, setCategories] = useState([]);
  const [image, setImage] = useState(null);
  const [loading, setLoading] = useState(false);
  const [categoryLoading, setCategoryLoading] = useState(true);

  // =========================
  // Load Categories
  // =========================
  useEffect(() => {
    const loadCategories = async () => {
      try {
        setCategoryLoading(true);

        const response = await getCategories();

        console.log("Categories:", response.data);

        setCategories(response.data || []);
      } catch (error) {
        console.error("CATEGORY LOAD ERROR:", error);

        alert("Failed to load categories.");
      } finally {
        setCategoryLoading(false);
      }
    };

    loadCategories();
  }, []);

  // =========================
  // Handle Product Input
  // =========================
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // =========================
  // Handle Image Change
  // =========================
  const handleImageChange = (e) => {
    const file = e.target.files[0];

    if (file) {
      setImage(file);
    }
  };

  // =========================
  // Handle Variant Change
  // =========================
  const handleVariantChange = (index, e) => {
    const { name, value } = e.target;

    setVariants((prev) =>
      prev.map((variant, i) =>
        i === index
          ? {
              ...variant,
              [name]: value,
            }
          : variant
      )
    );
  };

  // =========================
  // Add New Variant
  // =========================
  const addVariant = () => {
    setVariants((prev) => [
      ...prev,
      {
        color: "",
        size: "",
        sizeSystem: "UK",
        stockQuantity: "",
        sku: "",
        wholesalePrice: "",
        minimumOrderQuantity: "",
      },
    ]);
  };

  // =========================
  // Remove Variant
  // =========================
  const removeVariant = (index) => {
    if (variants.length === 1) {
      alert("At least one variant is required.");
      return;
    }

    setVariants((prev) =>
      prev.filter((_, i) => i !== index)
    );
  };

  // =========================
  // Validate Variants
  // =========================
  const validateVariants = () => {
    for (let i = 0; i < variants.length; i++) {
      const variant = variants[i];

      if (!variant.color.trim()) {
        alert(`Please enter color for Variant ${i + 1}.`);
        return false;
      }

      if (!variant.size.trim()) {
        alert(`Please enter size for Variant ${i + 1}.`);
        return false;
      }

      if (!variant.sizeSystem) {
        alert(`Please select size system for Variant ${i + 1}.`);
        return false;
      }

      if (
        variant.stockQuantity === "" ||
        Number(variant.stockQuantity) < 0
      ) {
        alert(`Please enter valid stock for Variant ${i + 1}.`);
        return false;
      }

      if (!variant.sku.trim()) {
        alert(`Please enter SKU for Variant ${i + 1}.`);
        return false;
      }

      if (
        variant.wholesalePrice === "" ||
        Number(variant.wholesalePrice) < 0
      ) {
        alert(
          `Please enter valid wholesale price for Variant ${
            i + 1
          }.`
        );
        return false;
      }

      if (
        variant.minimumOrderQuantity === "" ||
        Number(variant.minimumOrderQuantity) < 1
      ) {
        alert(
          `Please enter valid minimum order quantity for Variant ${
            i + 1
          }.`
        );
        return false;
      }
    }

    return true;
  };

  // =========================
  // Submit Product + Variants
  // =========================
 const handleSubmit = async (e) => {

  e.preventDefault();

  console.log("🔥🔥 HANDLE SUBMIT STARTED 🔥🔥");

  // =========================
  // Product Validation
  // =========================

  console.log("FORM DATA:", formData);

  if (!formData.productName.trim()) {
    console.log("❌ Product name validation failed");
    alert("Please enter product name.");
    return;
  }

  if (!formData.brand.trim()) {
    console.log("❌ Brand validation failed");
    alert("Please enter brand.");
    return;
  }

  if (!formData.description.trim()) {
    console.log("❌ Description validation failed");
    alert("Please enter description.");
    return;
  }

  if (!formData.gender) {
    console.log("❌ Gender validation failed");
    alert("Please select gender.");
    return;
  }

  if (!formData.categoryId) {
    console.log("❌ Category validation failed");
    alert("Please select category.");
    return;
  }

  if (
    formData.wholesalePrice === "" ||
    Number(formData.wholesalePrice) <= 0
  ) {
    console.log("❌ Wholesale price validation failed");
    alert("Please enter valid wholesale price.");
    return;
  }

  if (
    formData.distributorPrice === "" ||
    Number(formData.distributorPrice) <= 0
  ) {
    console.log("❌ Distributor price validation failed");
    alert("Please enter valid distributor price.");
    return;
  }

  if (
    formData.minOrderQty === "" ||
    Number(formData.minOrderQty) < 1
  ) {
    console.log("❌ Min order quantity validation failed");
    alert("Please enter valid minimum order quantity.");
    return;
  }

  console.log("✅ PRODUCT VALIDATION PASSED");

  // =========================
  // Variant Validation
  // =========================

  console.log("VARIANTS:", variants);

  const variantsValid = validateVariants();

  console.log("VARIANT VALIDATION RESULT:", variantsValid);

  if (!variantsValid) {
    console.log("❌ VARIANT VALIDATION FAILED");
    return;
  }

  console.log("✅ VARIANT VALIDATION PASSED");

  try {

    setLoading(true);

    // =========================
    // Step 1: Create Product
    // =========================

    const productData = {
      productName: formData.productName.trim(),
      brand: formData.brand.trim(),
      description: formData.description.trim(),
      gender: formData.gender,
      categoryId: Number(formData.categoryId),
      wholesalePrice: Number(formData.wholesalePrice),
      distributorPrice: Number(formData.distributorPrice),
      minOrderQty: Number(formData.minOrderQty),
      isActive: formData.isActive,
    };

    console.log("🔥🔥 ABOUT TO CALL CREATE PRODUCT 🔥🔥");
    console.log("PRODUCT DATA:", productData);

    const productResponse = await createProduct(productData);

    console.log("🔥🔥 PRODUCT API CALLED 🔥🔥");
    console.log("FULL RESPONSE:", productResponse);
    console.log("STATUS:", productResponse?.status);
    console.log("DATA:", productResponse?.data);

    const createdProduct =
      productResponse?.data ?? productResponse;

    const productId =
      createdProduct?.id ??
      createdProduct?.productId ??
      createdProduct?.data?.id;

    console.log("🔥 FINAL PRODUCT ID:", productId);

    if (!productId) {
      throw new Error(
        "Product created but product ID was not returned."
      );
    }
    // =========================
// Step 2: Upload Product Image
// =========================

if (image) {
  console.log("🔥 UPLOADING PRODUCT IMAGE...");
  console.log("PRODUCT ID:", productId);
  console.log("IMAGE:", image);

  const imageResponse = await uploadProductImage(
    productId,
    image,
    true
  );

  console.log("🔥 IMAGE UPLOAD SUCCESS");
  console.log("IMAGE RESPONSE:", imageResponse?.data);
} else {
  console.log("⚠️ No product image selected");
} 

    // =========================
    // Step 2: Create Variants
    // =========================

    for (const variant of variants) {

      const variantData = {
        productId: productId,
        color: variant.color.trim(),
        size: variant.size.trim(),
        sizeSystem: variant.sizeSystem,
        stockQuantity: Number(variant.stockQuantity),
        sku: variant.sku.trim(),
        wholesalePrice: Number(variant.wholesalePrice),
        minimumOrderQuantity: Number(
          variant.minimumOrderQuantity
        ),
      };

      console.log("CREATING VARIANT:", variantData);

      await createProductVariant(variantData);
    }

    alert("Product and variants added successfully!");

    navigate("/admin/products");

  } catch (error) {

    console.error(
      "ADD PRODUCT / VARIANT ERROR:",
      error
    );

    console.error(
      "Backend Response:",
      error.response?.data
    );

    const backendMessage =
      error.response?.data?.message ||
      error.response?.data?.error ||
      error.message;

    alert(
      backendMessage ||
      "Failed to add product. Please try again."
    );

  } finally {

    setLoading(false);

  }
};

  return (
    <div className="min-h-screen bg-[#fafafa]">

      {/* ========================= */}
      {/* Header */}
      {/* ========================= */}
      <AdminHeader />

      <div className="flex">

        {/* ========================= */}
        {/* Sidebar */}
        {/* ========================= */}
        <AdminSidebar />

        {/* ========================= */}
        {/* Main Content */}
        {/* ========================= */}
        <main className="flex-1 p-8">

          {/* ========================= */}
          {/* Page Header */}
          {/* ========================= */}
          <div className="mb-8 flex items-center gap-4">

            <button
              type="button"
              onClick={() =>
                navigate("/admin/products")
              }
              className="flex h-10 w-10 items-center justify-center rounded-lg border border-gray-200 bg-white text-gray-600 transition hover:bg-orange-50 hover:text-[#e85d04]"
            >
              <ArrowLeft size={19} />
            </button>

            <div>
              <h2 className="text-3xl font-bold text-[#171717]">
                Add Product
              </h2>

              <p className="mt-1 text-gray-500">
                Add a new footwear product to your
                store.
              </p>
            </div>

          </div>

          {/* ========================= */}
          {/* Form */}
          {/* ========================= */}
          <form onSubmit={handleSubmit}>

            <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">

              {/* ================================= */}
              {/* Product Information */}
              {/* ================================= */}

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
                      name="productName"
                      value={formData.productName}
                      onChange={handleChange}
                      placeholder="Enter product name"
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
                      placeholder="Enter brand"
                      required
                      className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm outline-none focus:border-[#e85d04] focus:ring-1 focus:ring-[#e85d04]"
                    />

                  </div>

                  {/* Gender */}
                  <div>

                    <label className="mb-2 block text-sm font-medium text-gray-700">
                      Gender
                    </label>

                    <select
                      name="gender"
                      value={formData.gender}
                      onChange={handleChange}
                      required
                      className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-sm outline-none focus:border-[#e85d04] focus:ring-1 focus:ring-[#e85d04]"
                    >
                      <option value="">
                        Select Gender
                      </option>

                      <option value="MEN">
                        Men
                      </option>

                      <option value="WOMEN">
                        Women
                      </option>

                      <option value="KIDS">
                        Kids
                      </option>

                      <option value="UNISEX">
                        Unisex
                      </option>
                    </select>

                  </div>

                  {/* Category */}
                 
<div>
  <label className="mb-2 block text-sm font-medium text-gray-700">
    Category
  </label>

  <select
    name="categoryId"
    value={formData.categoryId}
    onChange={handleChange}
    required
    className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-sm outline-none focus:border-[#e85d04] focus:ring-1 focus:ring-[#e85d04]"
  >
    <option value="">Select Category</option>

    <option value="1">Men</option>
    <option value="2">Women</option>
    <option value="3">Children</option>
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
                      placeholder="Enter product description"
                      rows="5"
                      required
                      className="w-full resize-none rounded-lg border border-gray-300 px-4 py-3 text-sm outline-none focus:border-[#e85d04] focus:ring-1 focus:ring-[#e85d04]"
                    />

                  </div>

                </div>

              </div>

              {/* ================================= */}
              {/* Product Image */}
              {/* ================================= */}

              <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">

                <h3 className="mb-6 text-xl font-bold text-[#171717]">
                  Product Image
                </h3>

                <label className="flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-gray-300 p-8 text-center transition hover:border-[#e85d04] hover:bg-orange-50">

                  <Upload
                    size={30}
                    className="mb-3 text-[#e85d04]"
                  />

                  <p className="text-sm font-semibold text-gray-700">
                    Upload Product Image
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
                  <div className="mt-4 rounded-lg bg-orange-50 p-3">

                    <p className="text-sm text-gray-600">
                      Selected:
                    </p>

                    <p className="mt-1 break-all text-sm font-medium text-[#e85d04]">
                      {image.name}
                    </p>

                  </div>
                )}

              </div>

              {/* ================================= */}
              {/* Pricing */}
              {/* ================================= */}

              <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm lg:col-span-2">

                <h3 className="mb-6 text-xl font-bold text-[#171717]">
                  Pricing & Wholesale
                </h3>

                <div className="grid grid-cols-1 gap-5 md:grid-cols-2">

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
                      placeholder="₹ 0"
                      required
                      min="0.01"
                      step="0.01"
                      className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm outline-none focus:border-[#e85d04] focus:ring-1 focus:ring-[#e85d04]"
                    />

                  </div>

                  {/* Distributor Price */}
                  <div>

                    <label className="mb-2 block text-sm font-medium text-gray-700">
                      Distributor Price
                    </label>

                    <input
                      type="number"
                      name="distributorPrice"
                      value={formData.distributorPrice}
                      onChange={handleChange}
                      placeholder="₹ 0"
                      required
                      min="0.01"
                      step="0.01"
                      className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm outline-none focus:border-[#e85d04] focus:ring-1 focus:ring-[#e85d04]"
                    />

                  </div>

                  {/* Minimum Order Quantity */}
                  <div>

                    <label className="mb-2 block text-sm font-medium text-gray-700">
                      Minimum Order Quantity
                    </label>

                    <input
                      type="number"
                      name="minOrderQty"
                      value={formData.minOrderQty}
                      onChange={handleChange}
                      placeholder="Minimum quantity"
                      required
                      min="1"
                      className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm outline-none focus:border-[#e85d04] focus:ring-1 focus:ring-[#e85d04]"
                    />

                  </div>

                </div>

              </div>

              {/* ================================= */}
              {/* Product Status */}
              {/* ================================= */}

              <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">

                <h3 className="mb-6 text-xl font-bold text-[#171717]">
                  Product Status
                </h3>

                <label className="flex cursor-pointer items-center justify-between rounded-lg border border-gray-200 p-4">

                  <div>
                    <p className="font-semibold text-gray-700">
                      Active Product
                    </p>

                    <p className="mt-1 text-xs text-gray-400">
                      Product will be visible in the
                      store
                    </p>
                  </div>

                  <input
                    type="checkbox"
                    checked={formData.isActive}
                    onChange={(e) =>
                      setFormData((prev) => ({
                        ...prev,
                        isActive: e.target.checked,
                      }))
                    }
                    className="h-5 w-5 accent-[#e85d04]"
                  />

                </label>

              </div>

            </div>

            {/* ================================= */}
            {/* Variant Management */}
            {/* ================================= */}

            <div className="mt-6 rounded-xl border border-gray-200 bg-white p-6 shadow-sm">

              <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">

                <div>
                  <h3 className="text-xl font-bold text-[#171717]">
                    Product Variants
                  </h3>

                  <p className="mt-1 text-sm text-gray-500">
                    Add size, color, stock and SKU for
                    this product.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={addVariant}
                  disabled={loading}
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#e85d04] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#c94f00] disabled:cursor-not-allowed disabled:opacity-50"
                >
                  <Plus size={18} />
                  Add Variant
                </button>

              </div>

              <div className="space-y-5">

                {variants.map((variant, index) => (
                  <div
                    key={index}
                    className="rounded-xl border border-gray-200 bg-gray-50 p-5"
                  >

                    {/* Variant Header */}
                    <div className="mb-5 flex items-center justify-between">

                      <h4 className="font-bold text-[#171717]">
                        Variant {index + 1}
                      </h4>

                      {variants.length > 1 && (
                        <button
                          type="button"
                          onClick={() =>
                            removeVariant(index)
                          }
                          disabled={loading}
                          className="inline-flex items-center gap-1 rounded-lg px-3 py-2 text-sm font-medium text-red-500 transition hover:bg-red-50 disabled:opacity-50"
                        >
                          <Trash2 size={16} />
                          Remove
                        </button>
                      )}

                    </div>

                    <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">

                      {/* Color */}
                      <div>

                        <label className="mb-2 block text-sm font-medium text-gray-700">
                          Color
                        </label>

                        <input
                          type="text"
                          name="color"
                          value={variant.color}
                          onChange={(e) =>
                            handleVariantChange(
                              index,
                              e
                            )
                          }
                          placeholder="Black"
                          required
                          className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-sm outline-none focus:border-[#e85d04] focus:ring-1 focus:ring-[#e85d04]"
                        />

                      </div>

                      {/* Size */}
                      <div>

                        <label className="mb-2 block text-sm font-medium text-gray-700">
                          Size
                        </label>

                        <input
                          type="text"
                          name="size"
                          value={variant.size}
                          onChange={(e) =>
                            handleVariantChange(
                              index,
                              e
                            )
                          }
                          placeholder="8"
                          required
                          className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-sm outline-none focus:border-[#e85d04] focus:ring-1 focus:ring-[#e85d04]"
                        />

                      </div>

                      {/* Size System */}
                      <div>

                        <label className="mb-2 block text-sm font-medium text-gray-700">
                          Size System
                        </label>

                        <select
                          name="sizeSystem"
                          value={variant.sizeSystem}
                          onChange={(e) =>
                            handleVariantChange(
                              index,
                              e
                            )
                          }
                          required
                          className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-sm outline-none focus:border-[#e85d04] focus:ring-1 focus:ring-[#e85d04]"
                        >
                          <option value="UK">
                            UK
                          </option>

                          <option value="US">
                            US
                          </option>

                          <option value="EU">
                            EU
                          </option>

                          <option value="CM">
                            CM
                          </option>
                        </select>

                      </div>

                      {/* Stock */}
                      <div>

                        <label className="mb-2 block text-sm font-medium text-gray-700">
                          Stock Quantity
                        </label>

                        <input
                          type="number"
                          name="stockQuantity"
                          value={
                            variant.stockQuantity
                          }
                          onChange={(e) =>
                            handleVariantChange(
                              index,
                              e
                            )
                          }
                          placeholder="100"
                          min="0"
                          required
                          className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-sm outline-none focus:border-[#e85d04] focus:ring-1 focus:ring-[#e85d04]"
                        />

                      </div>

                      {/* SKU */}
                      <div className="md:col-span-2">

                        <label className="mb-2 block text-sm font-medium text-gray-700">
                          SKU
                        </label>

                        <input
                          type="text"
                          name="sku"
                          value={variant.sku}
                          onChange={(e) =>
                            handleVariantChange(
                              index,
                              e
                            )
                          }
                          placeholder="FW-BLK-8"
                          required
                          className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-sm outline-none focus:border-[#e85d04] focus:ring-1 focus:ring-[#e85d04]"
                        />

                      </div>

                      {/* Variant Wholesale Price */}
                      <div>

                        <label className="mb-2 block text-sm font-medium text-gray-700">
                          Wholesale Price
                        </label>

                        <input
                          type="number"
                          name="wholesalePrice"
                          value={
                            variant.wholesalePrice
                          }
                          onChange={(e) =>
                            handleVariantChange(
                              index,
                              e
                            )
                          }
                          placeholder="₹ 500"
                          min="0"
                          step="0.01"
                          required
                          className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-sm outline-none focus:border-[#e85d04] focus:ring-1 focus:ring-[#e85d04]"
                        />

                      </div>

                      {/* Variant MOQ */}
                      <div>

                        <label className="mb-2 block text-sm font-medium text-gray-700">
                          Minimum Order Qty
                        </label>

                        <input
                          type="number"
                          name="minimumOrderQuantity"
                          value={
                            variant.minimumOrderQuantity
                          }
                          onChange={(e) =>
                            handleVariantChange(
                              index,
                              e
                            )
                          }
                          placeholder="10"
                          min="1"
                          required
                          className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-sm outline-none focus:border-[#e85d04] focus:ring-1 focus:ring-[#e85d04]"
                        />

                      </div>

                    </div>

                  </div>
                ))}

              </div>

            </div>

            {/* ================================= */}
            {/* Action Buttons */}
            {/* ================================= */}

            <div className="mt-6 flex justify-end gap-3">

              <button
                type="button"
                onClick={() =>
                  navigate("/admin/products")
                }
                disabled={loading}
                className="rounded-lg border border-gray-300 bg-white px-6 py-3 text-sm font-semibold text-gray-600 transition hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-50"
              >
                Cancel
              </button>

              <button
                type="submit"
                disabled={
                  loading || categoryLoading
                }
                className="inline-flex items-center gap-2 rounded-lg bg-[#171717] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#e85d04] disabled:cursor-not-allowed disabled:opacity-50"
              >

                {loading ? (
                  <>
                    <Loader2
                      size={18}
                      className="animate-spin"
                    />

                    Saving Product & Variants...
                  </>
                ) : (
                  <>
                    <Save size={18} />

                    Save Product
                  </>
                )}

              </button>

            </div>

          </form>

        </main>

      </div>

    </div>
  );
};

export default AddProduct;