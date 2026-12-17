import React from "react";
import { useLocation, useNavigate } from "react-router-dom";

const OrderSuccess = () => {
    const navigate = useNavigate();
    const location = useLocation();

    const order = location.state?.order;

    return (
        <div className="min-h-[70vh] flex items-center justify-center p-6">

            <div className="text-center bg-white shadow rounded-2xl p-10 max-w-lg w-full">

                <div className="text-6xl mb-4">
                    🎉
                </div>

                <h1 className="text-3xl font-bold">
                    Order Placed Successfully!
                </h1>

                {order && (
                    <>
                        <p className="mt-5">
                            Order Number:
                        </p>

                        <p className="font-bold text-xl">
                            {order.orderNumber}
                        </p>

                        <p className="mt-3">
                            Total: ₹{order.totalAmount}
                        </p>
                    </>
                )}

                <div className="flex gap-3 mt-8">

                    <button
                        onClick={() =>
                            navigate("/wholesaler/orders")
                        }
                        className="flex-1 bg-orange-500 text-white py-3 rounded-lg"
                    >
                        View Orders
                    </button>

                    <button
                        onClick={() =>
                            navigate("/wholesaler/products")
                        }
                        className="flex-1 border py-3 rounded-lg"
                    >
                        Continue Shopping
                    </button>

                </div>

            </div>
        </div>
    );
};

export default OrderSuccess;