import { useState } from "react";

import {
  ShoppingCart,
  Plus,
  Minus,
  Trash2,
  Loader2,
  CheckCircle,
  AlertCircle,
  Package,
} from "lucide-react";

import WholesalerHeader from "../../components/wholesaler/WholesalerHeader";
import WholesalerSidebar from "../../components/wholesaler/WholesalerSidebar";

import wholesalerOrderApi from "../../api/wholesalerOrderApi";

import useCartStore from "../../store/cartStore";

const WholesalerOrders = () => {
  const wholesalerId = localStorage.getItem("userId");

  // =====================================================
  // BULK CART - ZUSTAND
  // =====================================================

  const {
    cartItems: cart,
    updateQuantity,
    removeFromCart,
    clearCart,
  } = useCartStore();

  const [placingOrder, setPlacingOrder] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [deliveryAddress, setDeliveryAddress] = useState("");

  // =====================================================
  // INCREASE QUANTITY
  // =====================================================

  const increaseQuantity = (variantId) => {
    const item = cart.find(
      (item) =>
        Number(item.variantId) === Number(variantId)
    );

    if (!item) return;

    const currentQuantity = Number(item.quantity || 0);
    const newQuantity = currentQuantity + 1;

    const stock = Number(item.stockQuantity || 0);

    if (stock > 0 && newQuantity > stock) {
      setError(
        `Only ${stock} units are available for ${item.productName}.`
      );
      return;
    }

    setError("");

    updateQuantity(
      variantId,
      newQuantity
    );
  };

  // =====================================================
  // DECREASE QUANTITY
  // =====================================================

  const decreaseQuantity = (variantId) => {
    const item = cart.find(
      (item) =>
        Number(item.variantId) === Number(variantId)
    );

    if (!item) return;

    const currentQuantity = Number(
      item.quantity || 0
    );

    const minimumQuantity = Number(
      item.minimumOrderQuantity || 1
    );

    const newQuantity =
      currentQuantity - 1;

    if (newQuantity < minimumQuantity) {
      setError(
        `Minimum order quantity for ${item.productName} is ${minimumQuantity}.`
      );
      return;
    }

    setError("");

    updateQuantity(
      variantId,
      newQuantity
    );
  };

  // =====================================================
  // REMOVE FROM BULK CART
  // =====================================================

  const handleRemove = (variantId) => {
    removeFromCart(variantId);
    setError("");
  };

  // =====================================================
  // TOTAL AMOUNT
  // =====================================================

  const totalAmount = cart.reduce(
    (total, item) => {
      const price = Number(
        item.wholesalePrice ||
          item.price ||
          0
      );

      const quantity = Number(
        item.quantity || 0
      );

      return total + price * quantity;
    },
    0
  );

  // =====================================================
  // PLACE BULK ORDER
  // =====================================================

  const handlePlaceOrder = async () => {
    try {
      setError("");
      setSuccess("");

      // Check wholesaler
      if (!wholesalerId) {
        setError(
          "Wholesaler ID not found. Please login again."
        );
        return;
      }

      // Check cart
      if (cart.length === 0) {
        setError(
          "Please add at least one product to the bulk cart."
        );
        return;
      }

      // Check address
      if (!deliveryAddress.trim()) {
        setError(
          "Please enter delivery address."
        );
        return;
      }

      // =================================================
      // VALIDATE CART ITEMS
      // =================================================

      for (const item of cart) {
        const quantity = Number(
          item.quantity || 0
        );

        const minimumQuantity = Number(
          item.minimumOrderQuantity || 1
        );

        const stock = Number(
          item.stockQuantity || 0
        );

        // Minimum quantity
        if (
          quantity < minimumQuantity
        ) {
          setError(
            `${item.productName} minimum order quantity is ${minimumQuantity}.`
          );
          return;
        }

        // Stock
        if (
          stock > 0 &&
          quantity > stock
        ) {
          setError(
            `Only ${stock} units are available for ${item.productName}.`
          );
          return;
        }

        // Variant
        if (!item.variantId) {
          setError(
            `Variant not found for ${item.productName}.`
          );
          return;
        }
      }

      // =================================================
      // CREATE ORDER REQUEST
      // =================================================

      const orderData = {
        deliveryAddress:
          deliveryAddress.trim(),

        items: cart.map((item) => ({
          variantId: Number(
            item.variantId
          ),

          quantity: Number(
            item.quantity
          ),
        })),
      };

      console.log(
        "Placing Bulk Order:",
        orderData
      );

      setPlacingOrder(true);

      const response =
        await wholesalerOrderApi.placeOrder(
          wholesalerId,
          orderData
        );

      console.log(
        "Bulk Order Created:",
        response
      );

      // =================================================
      // SUCCESS
      // =================================================

      setSuccess(
        response?.orderNumber
          ? `Order ${response.orderNumber} placed successfully.`
          : "Bulk order placed successfully."
      );

      // Clear Zustand + localStorage cart
      clearCart();

      setDeliveryAddress("");
    } catch (err) {
      console.error(
        "Error placing bulk order:",
        err
      );

      setError(
        err.response?.data?.message ||
          err.response?.data ||
          "Failed to place bulk order."
      );
    } finally {
      setPlacingOrder(false);
    }
  };

  // =====================================================
  // UI
  // =====================================================

  return (
    <div className="flex min-h-screen bg-gray-50">
      {/* SIDEBAR */}

      <WholesalerSidebar />

      {/* MAIN CONTENT */}

      <div className="flex flex-1 flex-col">
        <WholesalerHeader />

        <main className="flex-1 p-6">
          {/* PAGE HEADER */}

          <div className="mb-6">
            <h1 className="text-2xl font-bold text-gray-900">
              Bulk Orders
            </h1>

            <p className="mt-1 text-sm text-gray-500">
              Review your bulk cart and place your order.
            </p>
          </div>

          {/* SUCCESS */}

          {success && (
            <div className="mb-5 flex items-center gap-2 rounded-lg border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-700">
              <CheckCircle size={18} />

              <span>{success}</span>
            </div>
          )}

          {/* ERROR */}

          {error && (
            <div className="mb-5 flex items-center gap-2 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
              <AlertCircle size={18} />

              <span>{error}</span>
            </div>
          )}

          {/* =================================================
              EMPTY CART
          ================================================= */}

          {cart.length === 0 ? (
            <div className="flex min-h-[450px] flex-col items-center justify-center rounded-xl border border-gray-200 bg-white">
              <ShoppingCart
                size={60}
                className="mb-4 text-gray-300"
              />

              <h2 className="text-xl font-semibold text-gray-700">
                Your Bulk Cart is Empty
              </h2>

              <p className="mt-2 text-sm text-gray-500">
                Go to Products and add products to your bulk cart.
              </p>
            </div>
          ) : (
            /* =================================================
               CART + CHECKOUT
            ================================================= */

            <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
              {/* =================================================
                  CART ITEMS
              ================================================= */}

              <div className="xl:col-span-2">
                <div className="mb-4 flex items-center justify-between">
                  <div>
                    <h2 className="text-lg font-bold text-gray-900">
                      Selected Products
                    </h2>

                    <p className="mt-1 text-sm text-gray-500">
                      {cart.length} product
                      {cart.length !== 1
                        ? "s"
                        : ""}{" "}
                      in your bulk cart
                    </p>
                  </div>

                  <div className="flex items-center gap-2 rounded-lg bg-orange-50 px-3 py-2 text-sm font-semibold text-[#e85d04]">
                    <Package size={18} />

                    {cart.length}
                  </div>
                </div>

                <div className="space-y-4">
                  {cart.map((item) => {
                    const price = Number(
                      item.wholesalePrice ||
                        item.price ||
                        0
                    );

                    const quantity = Number(
                      item.quantity || 0
                    );

                    const minimumQuantity =
                      Number(
                        item.minimumOrderQuantity ||
                          1
                      );

                    const itemTotal =
                      price * quantity;

                    return (
                      <div
                        key={item.variantId}
                        className="rounded-xl border border-gray-200 bg-white p-5"
                      >
                        {/* PRODUCT INFO */}

                        <div className="flex items-start justify-between">
                          <div className="flex gap-4">
                            <div className="flex h-16 w-16 items-center justify-center rounded-lg bg-orange-50">
                              <Package
                                size={30}
                                className="text-[#e85d04]"
                              />
                            </div>

                            <div>
                              <h3 className="text-base font-bold text-gray-900">
                                {item.productName}
                              </h3>

                              {item.brand && (
                                <p className="mt-1 text-xs font-semibold uppercase text-[#e85d04]">
                                  {item.brand}
                                </p>
                              )}

                              <p className="mt-1 text-sm text-gray-500">
                                {item.color || "N/A"}{" "}
                                /{" "}
                                {item.size || "N/A"}{" "}
                                {item.sizeSystem || ""}
                              </p>

                              {item.sku && (
                                <p className="mt-1 text-xs text-gray-400">
                                  SKU: {item.sku}
                                </p>
                              )}

                              <p className="mt-1 text-sm text-gray-600">
                                ₹
                                {price.toLocaleString(
                                  "en-IN"
                                )}{" "}
                                / piece
                              </p>
                            </div>
                          </div>

                          {/* REMOVE */}

                          <button
                            type="button"
                            onClick={() =>
                              handleRemove(
                                item.variantId
                              )
                            }
                            className="rounded-lg p-2 text-gray-400 transition hover:bg-red-50 hover:text-red-500"
                            title="Remove"
                          >
                            <Trash2
                              size={18}
                            />
                          </button>
                        </div>

                        {/* QUANTITY + TOTAL */}

                        <div className="mt-5 flex items-center justify-between border-t border-gray-100 pt-4">
                          {/* QUANTITY */}

                          <div>
                            <p className="mb-2 text-xs text-gray-500">
                              Quantity
                            </p>

                            <div className="flex items-center rounded-lg border border-gray-200">
                              <button
                                type="button"
                                onClick={() =>
                                  decreaseQuantity(
                                    item.variantId
                                  )
                                }
                                disabled={
                                  quantity <=
                                  minimumQuantity
                                }
                                className="p-2 text-gray-600 transition hover:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-40"
                              >
                                <Minus
                                  size={16}
                                />
                              </button>

                              <span className="min-w-[55px] text-center text-sm font-semibold">
                                {quantity}
                              </span>

                              <button
                                type="button"
                                onClick={() =>
                                  increaseQuantity(
                                    item.variantId
                                  )
                                }
                                disabled={
                                  item.stockQuantity !=
                                    null &&
                                  Number(
                                    item.stockQuantity
                                  ) > 0 &&
                                  quantity >=
                                    Number(
                                      item.stockQuantity
                                    )
                                }
                                className="p-2 text-gray-600 transition hover:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-40"
                              >
                                <Plus
                                  size={16}
                                />
                              </button>
                            </div>

                            <p className="mt-1 text-[11px] text-gray-400">
                              Min:{" "}
                              {minimumQuantity}
                              {item.stockQuantity !=
                                null && (
                                <>
                                  {" "}
                                  | Stock:{" "}
                                  {
                                    item.stockQuantity
                                  }
                                </>
                              )}
                            </p>
                          </div>

                          {/* ITEM TOTAL */}

                          <div className="text-right">
                            <p className="text-xs text-gray-500">
                              Item Total
                            </p>

                            <p className="mt-1 text-lg font-bold text-gray-900">
                              ₹
                              {itemTotal.toLocaleString(
                                "en-IN"
                              )}
                            </p>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* =================================================
                  ORDER SUMMARY
              ================================================= */}

              <div>
                <div className="sticky top-6 rounded-xl border border-gray-200 bg-white">
                  {/* HEADER */}

                  <div className="flex items-center gap-2 border-b border-gray-200 p-5">
                    <ShoppingCart
                      size={21}
                      className="text-[#e85d04]"
                    />

                    <h2 className="text-lg font-bold text-gray-900">
                      Order Summary
                    </h2>
                  </div>

                  {/* SUMMARY */}

                  <div className="p-5">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-600">
                        Products
                      </span>

                      <span className="font-semibold text-gray-900">
                        {cart.length}
                      </span>
                    </div>

                    <div className="mt-3 flex items-center justify-between text-sm">
                      <span className="text-gray-600">
                        Total Items
                      </span>

                      <span className="font-semibold text-gray-900">
                        {cart.reduce(
                          (total, item) =>
                            total +
                            Number(
                              item.quantity ||
                                0
                            ),
                          0
                        )}
                      </span>
                    </div>

                    <div className="my-4 border-t border-gray-200" />

                    <div className="flex items-center justify-between">
                      <span className="text-base font-semibold text-gray-700">
                        Total
                      </span>

                      <span className="text-xl font-bold text-gray-900">
                        ₹
                        {totalAmount.toLocaleString(
                          "en-IN"
                        )}
                      </span>
                    </div>
                  </div>

                  {/* ADDRESS + PLACE ORDER */}

                  <div className="border-t border-gray-200 p-5">
                    <label className="mb-2 block text-sm font-semibold text-gray-700">
                      Delivery Address
                    </label>

                    <textarea
                      value={deliveryAddress}
                      onChange={(e) =>
                        setDeliveryAddress(
                          e.target.value
                        )
                      }
                      rows={4}
                      placeholder="Enter delivery address..."
                      className="w-full resize-none rounded-lg border border-gray-300 px-3 py-2 text-sm outline-none focus:border-[#e85d04] focus:ring-1 focus:ring-[#e85d04]"
                    />

                    <button
                      type="button"
                      onClick={
                        handlePlaceOrder
                      }
                      disabled={placingOrder}
                      className="mt-4 flex w-full items-center justify-center gap-2 rounded-lg bg-[#e85d04] px-4 py-3 text-sm font-bold text-white transition hover:bg-[#c94f00] disabled:cursor-not-allowed disabled:opacity-60"
                    >
                      {placingOrder ? (
                        <>
                          <Loader2
                            size={18}
                            className="animate-spin"
                          />
                          Placing Order...
                        </>
                      ) : (
                        <>
                          <ShoppingCart
                            size={18}
                          />
                          PLACE BULK ORDER
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

export default WholesalerOrders;