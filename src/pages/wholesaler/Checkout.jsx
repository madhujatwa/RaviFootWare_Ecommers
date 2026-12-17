import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

import { placeOrder } from "../../api/orderApi";

const Checkout = () => {
    const navigate = useNavigate();

    const {
        cartItems,
        clearCart,
    } = useCartStore();

    const [deliveryAddress, setDeliveryAddress] =
        useState("");

    const [loading, setLoading] = useState(false);

    const wholesalerId =
        localStorage.getItem("userId");

    const total = cartItems.reduce(
        (sum, item) =>
            sum + item.price * item.quantity,
        0
    );

    const handlePlaceOrder = async () => {
        if (!deliveryAddress.trim()) {
            alert("Please enter delivery address");
            return;
        }

        if (cartItems.length === 0) {
            alert("Your cart is empty");
            return;
        }

        try {
            setLoading(true);

            const orderData = {
                deliveryAddress,

                items: cartItems.map((item) => ({
                    variantId: item.variantId,
                    quantity: item.quantity,
                })),
            };

            const order = await placeOrder(
                wholesalerId,
                orderData
            );

            clearCart();

            navigate(
                `/wholesaler/orders/${order.id}`,
                {
                    state: {
                        orderPlaced: true,
                    },
                }
            );

        } catch (error) {
            console.error("========== PLACE ORDER ERROR ==========");
    console.error("ERROR:", error);
    console.error("STATUS:", error.response?.status);
    console.error("DATA:", error.response?.data);
    console.error("MESSAGE:", error.response?.data?.message);
    console.error("========================================");

            alert(
                  error.response?.data?.message ||
        error.response?.data ||
        "Failed to place order"
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="max-w-5xl mx-auto p-6">

            <h1 className="text-3xl font-bold mb-8">
                Checkout
            </h1>

            <div className="grid md:grid-cols-2 gap-8">

                {/* Address */}
                <div className="bg-white shadow rounded-xl p-6">

                    <h2 className="text-xl font-bold mb-4">
                        Delivery Address
                    </h2>

                    <textarea
                        value={deliveryAddress}
                        onChange={(e) =>
                            setDeliveryAddress(e.target.value)
                        }
                        rows="6"
                        placeholder="Enter complete delivery address..."
                        className="w-full border rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-orange-400"
                    />

                </div>

                {/* Summary */}
                <div className="bg-white shadow rounded-xl p-6">

                    <h2 className="text-xl font-bold mb-5">
                        Order Summary
                    </h2>

                    <div className="space-y-4">

                        {cartItems.map((item) => (
                            <div
                                key={item.variantId}
                                className="flex justify-between border-b pb-3"
                            >
                                <div>
                                    <p className="font-semibold">
                                        {item.productName}
                                    </p>

                                    <p className="text-sm text-gray-500">
                                        Size {item.size} × {item.quantity}
                                    </p>
                                </div>

                                <p>
                                    ₹
                                    {item.price *
                                        item.quantity}
                                </p>
                            </div>
                        ))}

                    </div>

                    <div className="flex justify-between mt-6 text-xl font-bold">
                        <span>Total</span>
                        <span>₹{total}</span>
                    </div>

                    <button
                        disabled={loading}
                        onClick={handlePlaceOrder}
                        className="w-full mt-6 bg-orange-500 text-white py-3 rounded-lg font-semibold disabled:opacity-50"
                    >
                        {loading
                            ? "Placing Order..."
                            : "Place Order"}
                    </button>

                </div>

            </div>
        </div>
    );
};

export default Checkout;