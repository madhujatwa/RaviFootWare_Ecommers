import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import {
  ArrowLeft,
  Minus,
  Plus,
  ShoppingCart,
  Package,
  Loader2,
  AlertCircle,
} from "lucide-react";

import productApi from "../../api/productApi";

const WholesalerProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [product, setProduct] = useState(null);
  const [variants, setVariants] = useState([]);

  const [selectedVariant, setSelectedVariant] = useState(null);
  const [quantity, setQuantity] = useState(1);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // =========================
  // FETCH PRODUCT + VARIANTS
  // =========================
  useEffect(() => {
    const fetchProductDetails = async () => {
      try {
        setLoading(true);
        setError("");

        const [productData, variantData] = await Promise.all([
          productApi.getProductById(id),
          productApi.getProductVariants(id),
        ]);

        setProduct(productData);

        const variantList = Array.isArray(variantData)
          ? variantData
          : variantData?.data || [];

        setVariants(variantList);

        // Automatically select first available variant
        const firstAvailableVariant = variantList.find(
          (variant) => variant.stockQuantity > 0
        );

        if (firstAvailableVariant) {
          setSelectedVariant(firstAvailableVariant);

          const minQty =
  firstAvailableVariant?.minimumOrderQuantity ||
  productData?.minOrderQty ||
  1;

   setQuantity(minQty);
        }
      } catch (err) {
        console.error("Error fetching product details:", err);

        setError(
          err?.response?.data?.message ||
            "Unable to load product details."
        );
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      fetchProductDetails();
    }
  }, [id]);

  // =========================
  // LOADING
  // =========================
  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="flex flex-col items-center gap-3">
          <Loader2 className="w-10 h-10 animate-spin text-orange-500" />

          <p className="text-gray-600">
            Loading product details...
          </p>
        </div>
      </div>
    );
  }

  // =========================
  // ERROR
  // =========================
  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
        <div className="bg-white rounded-xl shadow-md p-8 max-w-md w-full text-center">
          <AlertCircle className="w-12 h-12 text-red-500 mx-auto mb-4" />

          <h2 className="text-xl font-semibold text-gray-800 mb-2">
            Something went wrong
          </h2>

          <p className="text-gray-600 mb-6">
            {error}
          </p>

          <button
            onClick={() => navigate("/wholesaler/products")}
            className="px-5 py-2.5 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition"
          >
            Back to Products
          </button>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-gray-600">
          Product not found.
        </p>
      </div>
    );
  }

  // =========================
  // PRODUCT DATA
  // =========================
  const productName = product.productName || "Unnamed Product";

  const brand = product.brand || "N/A";

  const category = product.categoryName || "N/A";

  const wholesalePrice = Number(
  selectedVariant?.wholesalePrice ||
    product.wholesalePrice ||
    0
);

const minOrderQty = Number(
  selectedVariant?.minimumOrderQuantity ||
    product.minOrderQty ||
    1
);

  const description =
    product.description || "No description available.";

  const gender = product.gender || "N/A";

  const totalPrice =
    wholesalePrice * quantity;

  // =========================
  // QUANTITY HANDLERS
  // =========================
  const increaseQuantity = () => {
    if (!selectedVariant) return;

    const stock = Number(
      selectedVariant.stockQuantity || 0
    );

    setQuantity((currentQty) => {
      const newQty = currentQty + minOrderQty;

      if (newQty > stock) {
        return currentQty;
      }

      return newQty;
    });
  };

  const decreaseQuantity = () => {
    setQuantity((currentQty) => {
      const newQty = currentQty - minOrderQty;

      if (newQty < minOrderQty) {
        return minOrderQty;
      }

      return newQty;
    });
  };

  // =========================
  // VARIANT SELECT
  // =========================
const handleVariantSelect = (variant) => {
  if (Number(variant.stockQuantity || 0) <= 0) {
    return;
  }

  setSelectedVariant(variant);

  const stock = Number(
    variant.stockQuantity || 0
  );

  const variantMinQty = Number(
    variant.minimumOrderQuantity ||
      product.minOrderQty ||
      1
  );

  // Start with variant MOQ
  if (stock >= variantMinQty) {
    setQuantity(variantMinQty);
  }
};
  // =========================
  // ADD TO BULK CART
  // =========================
const handleAddToCart = () => {
  if (!selectedVariant) {
    alert("Please select a variant.");
    return;
  }

  const stock = Number(selectedVariant.stockQuantity || 0);

  const variantMinQty = Number(
    selectedVariant.minimumOrderQuantity ||
      product.minOrderQty ||
      1
  );

  const variantPrice = Number(
    selectedVariant.wholesalePrice ||
      product.wholesalePrice ||
      0
  );

  if (stock <= 0) {
    alert("This variant is out of stock.");
    return;
  }

  if (quantity < variantMinQty) {
    alert(`Minimum order quantity is ${variantMinQty}.`);
    return;
  }

  if (quantity > stock) {
    alert(`Only ${stock} units are available in stock.`);
    return;
  }

  const cartItem = {
    productId: product.id,
    productName: product.productName,
    brand: product.brand,

    variantId: selectedVariant.id,
    color: selectedVariant.color,
    size: selectedVariant.size,
    sizeSystem: selectedVariant.sizeSystem,
    sku: selectedVariant.sku,

    wholesalePrice: variantPrice,
    price: variantPrice,

    quantity: quantity,
    minimumOrderQuantity: variantMinQty,
    stockQuantity: stock,

    totalPrice: variantPrice * quantity,
  };

  // Add product to bulk cart
  addToCart(cartItem);

  alert(`${product.productName} added to bulk cart!`);

  // Open Bulk Orders page
  navigate("/wholesaler/orders");
};
  return (
    <div className="min-h-screen bg-gray-50">

      {/* =========================
          HEADER
      ========================= */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">

          <Link
            to="/wholesaler/products"
            className="inline-flex items-center gap-2 text-gray-600 hover:text-orange-500 transition"
          >
            <ArrowLeft className="w-5 h-5" />

            Back to Products
          </Link>

        </div>
      </div>

      {/* =========================
          MAIN
      ========================= */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">

        <div className="bg-white rounded-2xl shadow-sm overflow-hidden">

          <div className="grid grid-cols-1 lg:grid-cols-2">

            {/* =========================
                PRODUCT IMAGE
            ========================= */}
            <div className="bg-gray-100 min-h-[450px] flex items-center justify-center">

              {product.imageUrl ? (
                <img
                  src={product.imageUrl}
                  alt={productName}
                  className="w-full h-full max-h-[550px] object-contain p-8"
                />
              ) : (
                <div className="flex flex-col items-center justify-center text-gray-400">

                  <Package className="w-24 h-24 mb-4" />

                  <p>
                    Product image not available
                  </p>

                </div>
              )}

            </div>

            {/* =========================
                PRODUCT INFORMATION
            ========================= */}
            <div className="p-6 lg:p-10">

              {/* Brand */}
              <p className="text-sm font-medium text-orange-500 uppercase tracking-wide">
                {brand}
              </p>

              {/* Product Name */}
              <h1 className="text-3xl font-bold text-gray-900 mt-2">
                {productName}
              </h1>

              {/* Category + Gender */}
              <div className="flex flex-wrap gap-3 mt-4">

                <span className="px-3 py-1 bg-gray-100 rounded-full text-sm text-gray-700">
                  Category: {category}
                </span>

                <span className="px-3 py-1 bg-gray-100 rounded-full text-sm text-gray-700">
                  Gender: {gender}
                </span>

              </div>

              {/* Price */}
              <div className="mt-7">

                <p className="text-sm text-gray-500">
                  Wholesale Price
                </p>

                <p className="text-3xl font-bold text-orange-600">
                  ₹{wholesalePrice.toFixed(2)}
                </p>

                <p className="text-sm text-gray-500 mt-1">
                  per unit
                </p>

              </div>

              {/* MOQ */}
              <div className="mt-5 p-4 bg-orange-50 border border-orange-100 rounded-xl">

                <div className="flex items-center justify-between">

                  <span className="text-gray-700 font-medium">
                    Minimum Order Quantity
                  </span>

                  <span className="text-orange-600 font-bold text-lg">
                    {minOrderQty}
                  </span>

                </div>

              </div>

              {/* Description */}
              <div className="mt-6">

                <h2 className="font-semibold text-gray-900 mb-2">
                  Description
                </h2>

                <p className="text-gray-600 leading-relaxed">
                  {description}
                </p>

              </div>

            </div>
          </div>

          {/* =========================
              VARIANTS SECTION
          ========================= */}
          <div className="border-t p-6 lg:p-10">

            <div className="flex items-center justify-between mb-6">

              <div>
                <h2 className="text-2xl font-bold text-gray-900">
                  Select Variant
                </h2>

                <p className="text-gray-500 mt-1">
                  Choose color and size for your bulk order.
                </p>
              </div>

              <div className="flex items-center gap-2 text-gray-500">
                <Package className="w-5 h-5" />

                <span className="text-sm">
                  {variants.length} variants
                </span>
              </div>

            </div>

            {variants.length === 0 ? (
              <div className="text-center py-10 bg-gray-50 rounded-xl">

                <Package className="w-12 h-12 text-gray-400 mx-auto mb-3" />

                <p className="text-gray-600">
                  No variants available for this product.
                </p>

              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">

                {variants.map((variant) => {

                  const stock = Number(
                    variant.stockQuantity || 0
                  );

                  const isSelected =
                    selectedVariant?.id === variant.id;

                  const isOutOfStock =
                    stock <= 0;

                  return (
                    <button
                      key={variant.id}
                      type="button"
                      disabled={isOutOfStock}
                      onClick={() =>
                        handleVariantSelect(variant)
                      }
                      className={`
                        text-left border rounded-xl p-4 transition
                        ${
                          isSelected
                            ? "border-orange-500 bg-orange-50 ring-2 ring-orange-200"
                            : "border-gray-200 bg-white hover:border-orange-300"
                        }
                        ${
                          isOutOfStock
                            ? "opacity-50 cursor-not-allowed"
                            : "cursor-pointer"
                        }
                      `}
                    >

                      <div className="flex items-center justify-between">

                        <span className="font-semibold text-gray-900">
                          {variant.color || "N/A"}
                        </span>

                        {isSelected && (
                          <span className="text-xs font-semibold text-orange-600">
                            Selected
                          </span>
                        )}

                      </div>

                      <div className="mt-3 space-y-2 text-sm">

                        <div className="flex justify-between">

                          <span className="text-gray-500">
                            Size
                          </span>

                          <span className="font-medium text-gray-800">
                            {variant.size || "N/A"}
                            {variant.sizeSystem
                              ? ` (${variant.sizeSystem})`
                              : ""}
                          </span>

                        </div>

                        <div className="flex justify-between">

                          <span className="text-gray-500">
                            SKU
                          </span>

                          <span className="font-medium text-gray-800">
                            {variant.sku || "N/A"}
                          </span>

                        </div>

                        <div className="flex justify-between">

                          <span className="text-gray-500">
                            Stock
                          </span>

                          <span
                            className={
                              stock > 0
                                ? "font-semibold text-green-600"
                                : "font-semibold text-red-500"
                            }
                          >
                            {stock > 0
                              ? `${stock} available`
                              : "Out of Stock"}
                          </span>

                        </div>

                      </div>

                    </button>
                  );
                })}

              </div>
            )}

          </div>

          {/* =========================
              ORDER SECTION
          ========================= */}
          {selectedVariant && (
            <div className="border-t p-6 lg:p-10">

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">

                {/* Quantity */}
                <div>

                  <h2 className="text-xl font-bold text-gray-900 mb-4">
                    Order Quantity
                  </h2>

                  <div className="flex items-center gap-4">

                    <button
                      type="button"
                      onClick={decreaseQuantity}
                      disabled={quantity <= minOrderQty}
                      className="w-11 h-11 rounded-lg border border-gray-300 flex items-center justify-center hover:bg-gray-100 disabled:opacity-40 disabled:cursor-not-allowed"
                    >
                      <Minus className="w-5 h-5" />
                    </button>

                    <div className="w-24 h-11 border border-gray-300 rounded-lg flex items-center justify-center font-bold text-lg">
                      {quantity}
                    </div>

                    <button
                      type="button"
                      onClick={increaseQuantity}
                      disabled={
                        quantity + minOrderQty >
                        Number(
                          selectedVariant.stockQuantity || 0
                        )
                      }
                      className="w-11 h-11 rounded-lg border border-gray-300 flex items-center justify-center hover:bg-gray-100 disabled:opacity-40 disabled:cursor-not-allowed"
                    >
                      <Plus className="w-5 h-5" />
                    </button>

                  </div>

                  <div className="mt-4 text-sm text-gray-500">

                    <p>
                      MOQ:{" "}
                      <span className="font-semibold text-gray-700">
                        {minOrderQty}
                      </span>
                    </p>

                    <p>
                      Available stock:{" "}
                      <span className="font-semibold text-gray-700">
                        {selectedVariant.stockQuantity}
                      </span>
                    </p>

                  </div>

                </div>

                {/* Order Summary */}
                <div className="bg-gray-50 rounded-xl p-6">

                  <h2 className="text-xl font-bold text-gray-900 mb-5">
                    Order Summary
                  </h2>

                  <div className="space-y-3">

                    <div className="flex justify-between text-gray-600">
                      <span>Product</span>

                      <span className="font-medium text-gray-900">
                        {productName}
                      </span>
                    </div>

                    <div className="flex justify-between text-gray-600">
                      <span>Variant</span>

                      <span className="font-medium text-gray-900">
                        {selectedVariant.color} /{" "}
                        {selectedVariant.size}
                      </span>
                    </div>

                    <div className="flex justify-between text-gray-600">
                      <span>Price / Unit</span>

                      <span className="font-medium text-gray-900">
                        ₹{wholesalePrice.toFixed(2)}
                      </span>
                    </div>

                    <div className="flex justify-between text-gray-600">
                      <span>Quantity</span>

                      <span className="font-medium text-gray-900">
                        {quantity}
                      </span>
                    </div>

                    <div className="border-t pt-4 mt-4 flex justify-between">

                      <span className="text-lg font-bold text-gray-900">
                        Total
                      </span>

                      <span className="text-2xl font-bold text-orange-600">
                        ₹{totalPrice.toFixed(2)}
                      </span>

                    </div>

                  </div>

                  <button
                    type="button"
                    onClick={handleAddToCart}
                    className="w-full mt-6 flex items-center justify-center gap-2 bg-orange-500 hover:bg-orange-600 text-white font-semibold py-3.5 rounded-xl transition"
                  >
                    <ShoppingCart className="w-5 h-5" />

                    Add to Bulk Cart
                  </button>

                </div>

              </div>

            </div>
          )}

        </div>

      </main>
    </div>
  );
};

export default WholesalerProductDetails;