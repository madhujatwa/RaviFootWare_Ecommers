import React from "react";
import QuantitySelector from "./QuantitySelector";

const CartItem = ({
    item,
    updateQuantity,
    removeFromCart,
}) => {
    const subtotal = item.price * item.quantity;

    return (
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b py-5">

            <div>
                <h3 className="font-semibold text-lg">
                    {item.productName}
                </h3>

                <p className="text-gray-500">
                    Size: {item.size}
                </p>

                <p className="text-gray-500">
                    SKU: {item.sku}
                </p>

                <p className="font-semibold mt-1">
                    ₹{item.price}
                </p>
            </div>

            <QuantitySelector
                quantity={item.quantity}
                setQuantity={(quantity) =>
                    updateQuantity(item.variantId, quantity)
                }
            />

            <div className="font-semibold">
                ₹{subtotal}
            </div>

            <button
                onClick={() => removeFromCart(item.variantId)}
                className="text-red-500 hover:text-red-700"
            >
                Remove
            </button>
        </div>
    );
};

export default CartItem;