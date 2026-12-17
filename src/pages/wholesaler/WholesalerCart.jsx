
import { useEffect, useState } from "react";
import {
  Package,
  Trash2,
  Plus,
  Minus,
  ShoppingCart,
  ArrowRight,
} from "lucide-react";

import WholesalerHeader from "../../components/wholesaler/WholesalerHeader";
import WholesalerSidebar from "../../components/wholesaler/WholesalerSidebar";

const WholesalerCart = () => {
  const [cartItems, setCartItems] = useState([]);

  // Load bulk cart from localStorage
  useEffect(() => {
    loadCart();
  }, []);

  const loadCart = () => {
    try {
      const savedCart = JSON.parse(
        localStorage.getItem("bulkCart") || "[]"
      );

      if (Array.isArray(savedCart)) {
        setCartItems(savedCart);
      } else {
        setCartItems([]);
      }
    } catch (error) {
      console.error("Error loading bulk cart:", error);
      setCartItems([]);
    }
  };

  // Remove complete item
  const handleRemove = (variantId) => {
    const updatedCart = cartItems.filter(
      (item) => Number(item.variantId) !== Number(variantId)
    );

    setCartItems(updatedCart);

    localStorage.setItem(
      "bulkCart",
      JSON.stringify(updatedCart)
    );
  };

  // Increase quantity
  const handleIncrease = (variantId) => {
    const updatedCart = cartItems.map((item) => {
      if (Number(item.variantId) !== Number(variantId)) {
        return item;
      }

      const currentQuantity = Number(item.quantity || 0);
      const stockQuantity = Number(item.stockQuantity || 0);

      if (currentQuantity >= stockQuantity) {
        return item;
      }

      const newQuantity = currentQuantity + 1;

      return {
        ...item,
        quantity: newQuantity,
        totalPrice:
          Number(item.wholesalePrice || 0) * newQuantity,
      };
    });

    setCartItems(updatedCart);

    localStorage.setItem(
      "bulkCart",
      JSON.stringify(updatedCart)
    );
  };

  // Decrease quantity
  const handleDecrease = (variantId) => {
    const updatedCart = cartItems.map((item) => {
      if (Number(item.variantId) !== Number(variantId)) {
        return item;
      }

      const currentQuantity = Number(item.quantity || 0);
      const minimumQuantity = Number(
        item.minimumOrderQuantity || 1
      );

      if (currentQuantity <= minimumQuantity) {
        return item;
      }

      const newQuantity = currentQuantity - 1;

      return {
        ...item,
        quantity: newQuantity,
        totalPrice:
          Number(item.wholesalePrice || 0) * newQuantity,
      };
    });

    setCartItems(updatedCart);

    localStorage.setItem(
      "bulkCart",
      JSON.stringify(updatedCart)
    );
  };

  // Calculate total quantity
  const totalQuantity = cartItems.reduce(
    (total, item) => total + Number(item.quantity || 0),
    0
  );

  // Calculate total amount
  const totalAmount = cartItems.reduce(
    (total, item) =>
      total +
      Number(item.wholesalePrice || 0) *
        Number(item.quantity || 0),
    0
  );

  return (
    <div className="flex min-h-screen bg-gray-50">
      {/* Sidebar */}
      <WholesalerSidebar />

      <div className="flex flex-1 flex-col">
        {/* Header */}
        <WholesalerHeader />

        <main className="flex-1 p-6">
          {/* Page Header */}
          <div className="mb-6 flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">
                Bulk Order
              </h1>

              <p className="mt-1 text-sm text-gray-500">
                Review your selected wholesale products before checkout.
              </p>
            </div>

            <div className="flex items-center gap-2 rounded-lg bg-orange-50 px-4 py-3 text-[#e85d04]">
              <ShoppingCart size={20} />

              <span className="text-sm font-semibold">
                {cartItems.length} Products
              </span>
            </div>
          </div>

          {/* Empty Cart */}
          {cartItems.length === 0 ? (
            <div className="flex min-h-[450px] flex-col items-center justify-center rounded-xl border border-gray-200 bg-white">
              <ShoppingCart
                size={60}
                className="mb-4 text-gray-300"
              />

              <h2 className="text-xl font-semibold text-gray-700">
                Your bulk order is empty
              </h2>

              <p className="mt-2 text-sm text-gray-500">
                Add products from the Products page to create a bulk order.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
              {/* Cart Items */}
              <div className="space-y-4 lg:col-span-2">
                {cartItems.map((item) => (
                  <div
                    key={item.variantId}
                    className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm"
                  >
                    <div className="flex gap-4">
                      {/* Product Image */}
                      <div className="flex h-28 w-28 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-gray-100">
                        {item.imageUrl ? (
                          <img
                            src={item.imageUrl}
                            alt={item.productName}
                            className="h-full w-full object-cover"
                          />
                        ) : (
                          <Package
                            size={40}
                            className="text-gray-300"
                          />
                        )}
                      </div>

                      {/* Product Details */}
                      <div className="flex flex-1 flex-col">
                        <div className="flex items-start justify-between gap-4">
                          <div>
                            {item.brand && (
                              <p className="text-xs font-semibold uppercase tracking-wide text-[#e85d04]">
                                {item.brand}
                              </p>
                            )}

                            <h2 className="mt-1 text-lg font-bold text-gray-900">
                              {item.productName}
                            </h2>

                            {item.categoryName && (
                              <p className="mt-1 text-xs text-gray-500">
                                {item.categoryName}
                              </p>
                            )}
                          </div>

                          {/* Remove */}
                          <button
                            type="button"
                            onClick={() =>
                              handleRemove(item.variantId)
                            }
                            className="rounded-lg p-2 text-red-500 transition hover:bg-red-50"
                            title="Remove"
                          >
                            <Trash2 size={19} />
                          </button>
                        </div>

                        {/* Variant Information */}
                        <div className="mt-3 flex flex-wrap gap-2">
                          {item.color && (
                            <span className="rounded-md bg-gray-100 px-3 py-1 text-xs text-gray-700">
                              Color: {item.color}
                            </span>
                          )}

                          {item.size && (
                            <span className="rounded-md bg-gray-100 px-3 py-1 text-xs text-gray-700">
                              Size: {item.size}
                            </span>
                          )}

                          {item.sizeSystem && (
                            <span className="rounded-md bg-gray-100 px-3 py-1 text-xs text-gray-700">
                              {item.sizeSystem}
                            </span>
                          )}

                          {item.sku && (
                            <span className="rounded-md bg-gray-100 px-3 py-1 text-xs text-gray-700">
                              SKU: {item.sku}
                            </span>
                          )}
                        </div>

                        {/* Price + Quantity */}
                        <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
                          <div>
                            <p className="text-xs text-gray-500">
                              Wholesale Price
                            </p>

                            <p className="text-lg font-bold text-gray-900">
                              ₹
                              {Number(
                                item.wholesalePrice || 0
                              ).toLocaleString("en-IN")}
                            </p>
                          </div>

                          {/* Quantity */}
                          <div>
                            <p className="mb-1 text-xs text-gray-500">
                              Quantity
                            </p>

                            <div className="flex items-center rounded-lg border border-gray-300">
                              <button
                                type="button"
                                onClick={() =>
                                  handleDecrease(item.variantId)
                                }
                                className="p-2 text-gray-600 hover:bg-gray-100"
                              >
                                <Minus size={16} />
                              </button>

                              <span className="min-w-[50px] text-center text-sm font-semibold">
                                {item.quantity}
                              </span>

                              <button
                                type="button"
                                onClick={() =>
                                  handleIncrease(item.variantId)
                                }
                                className="p-2 text-gray-600 hover:bg-gray-100"
                              >
                                <Plus size={16} />
                              </button>
                            </div>

                            <p className="mt-1 text-[11px] text-gray-500">
                              Min: {item.minimumOrderQuantity} |
                              Stock: {item.stockQuantity}
                            </p>
                          </div>

                          {/* Item Total */}
                          <div className="text-right">
                            <p className="text-xs text-gray-500">
                              Total
                            </p>

                            <p className="text-lg font-bold text-[#e85d04]">
                              ₹
                              {(
                                Number(item.wholesalePrice || 0) *
                                Number(item.quantity || 0)
                              ).toLocaleString("en-IN")}
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Order Summary */}
              <div className="h-fit rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
                <h2 className="text-lg font-bold text-gray-900">
                  Bulk Order Summary
                </h2>

                <div className="mt-5 space-y-4">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-500">
                      Products
                    </span>

                    <span className="font-semibold text-gray-900">
                      {cartItems.length}
                    </span>
                  </div>

                  <div className="flex justify-between text-sm">
                    <span className="text-gray-500">
                      Total Quantity
                    </span>

                    <span className="font-semibold text-gray-900">
                      {totalQuantity} pairs
                    </span>
                  </div>

                  <div className="border-t border-gray-200 pt-4">
                    <div className="flex justify-between">
                      <span className="font-semibold text-gray-700">
                        Total Amount
                      </span>

                      <span className="text-xl font-bold text-[#e85d04]">
                        ₹
                        {totalAmount.toLocaleString("en-IN")}
                      </span>
                    </div>
                  </div>
                </div>

                <button
                  type="button"
                  className="mt-6 flex w-full items-center justify-center gap-2 rounded-lg bg-[#e85d04] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#c94f00]"
                  onClick={() => {
                    console.log("Checkout Cart:", cartItems);
                    alert("Checkout will be connected next.");
                  }}
                >
                  Proceed to Checkout
                  <ArrowRight size={18} />
                </button>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

export default WholesalerCart;
