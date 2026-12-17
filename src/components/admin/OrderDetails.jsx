import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  ArrowLeft,
  Package,
  User,
  MapPin,
  CreditCard,
  Truck,
} from "lucide-react";

import AdminHeader from "../../components/admin/AdminHeader";
import AdminSidebar from "../../components/admin/AdminSidebar";

const OrderDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [status, setStatus] = useState("Processing");

  // Dummy order data
  const order = {
    id: `#${id}`,
    customer: "Amit Patel",
    email: "amit@example.com",
    phone: "+91 9876543210",

    address: {
      street: "123 MG Road",
      city: "Indore",
      state: "Madhya Pradesh",
      pincode: "452001",
    },

    paymentMethod: "Cash on Delivery",
    paymentStatus: "Pending",

    orderDate: "02 Sep 2026",

    products: [
      {
        id: 1,
        name: "Classic Sports Shoes",
        size: "9",
        quantity: 2,
        price: 1999,
      },
      {
        id: 2,
        name: "Running Shoes",
        size: "10",
        quantity: 1,
        price: 2499,
      },
    ],
  };

  const subtotal = order.products.reduce(
    (total, product) => total + product.price * product.quantity,
    0
  );

  const shipping = 100;

  const total = subtotal + shipping;

  const handleStatusUpdate = () => {
    console.log("Order ID:", id);
    console.log("New Status:", status);

    alert(`Order status updated to ${status}`);
  };

  return (
    <div className="min-h-screen bg-[#fafafa]">

      <AdminHeader />

      <div className="flex">

        <AdminSidebar />

        <main className="flex-1 p-8">

          {/* Back Button */}
          <button
            onClick={() => navigate("/admin/orders")}
            className="mb-6 flex items-center gap-2 text-sm font-medium text-gray-600 transition hover:text-[#e85d04]"
          >
            <ArrowLeft size={18} />
            Back to Orders
          </button>

          {/* Header */}
          <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-center">

            <div>

              <h2 className="text-3xl font-bold text-[#171717]">
                Order {order.id}
              </h2>

              <p className="mt-1 text-gray-500">
                Placed on {order.orderDate}
              </p>

            </div>

            {/* Status Update */}
            <div className="flex items-center gap-3">

              <select
                value={status}
                onChange={(e) => setStatus(e.target.value)}
                className="rounded-lg border border-gray-300 bg-white px-4 py-3 text-sm outline-none focus:border-[#e85d04]"
              >
                <option value="Pending">Pending</option>
                <option value="Processing">Processing</option>
                <option value="Shipped">Shipped</option>
                <option value="Delivered">Delivered</option>
                <option value="Cancelled">Cancelled</option>
              </select>

              <button
                onClick={handleStatusUpdate}
                className="rounded-lg bg-[#e85d04] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#d94f00]"
              >
                Update Status
              </button>

            </div>

          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">

            {/* LEFT SIDE */}
            <div className="space-y-6 lg:col-span-2">

              {/* Products */}
              <div className="rounded-xl border border-gray-200 bg-white shadow-sm">

                <div className="flex items-center gap-3 border-b border-gray-200 px-6 py-5">

                  <Package
                    size={20}
                    className="text-[#e85d04]"
                  />

                  <h3 className="text-lg font-bold text-[#171717]">
                    Ordered Products
                  </h3>

                </div>

                <div className="divide-y divide-gray-100">

                  {order.products.map((product) => (

                    <div
                      key={product.id}
                      className="flex flex-col gap-4 px-6 py-5 sm:flex-row sm:items-center sm:justify-between"
                    >

                      <div className="flex items-center gap-4">

                        <div className="flex h-16 w-16 items-center justify-center rounded-lg bg-gray-100">
                          <Package
                            size={25}
                            className="text-gray-400"
                          />
                        </div>

                        <div>

                          <h4 className="font-semibold text-gray-800">
                            {product.name}
                          </h4>

                          <p className="mt-1 text-sm text-gray-500">
                            Size: {product.size}
                          </p>

                          <p className="text-sm text-gray-500">
                            Quantity: {product.quantity}
                          </p>

                        </div>

                      </div>

                      <p className="font-semibold text-gray-800">
                        ₹
                        {(product.price * product.quantity).toLocaleString(
                          "en-IN"
                        )}
                      </p>

                    </div>

                  ))}

                </div>

                {/* Order Summary */}
                <div className="border-t border-gray-200 px-6 py-5">

                  <div className="ml-auto max-w-sm space-y-3">

                    <div className="flex justify-between text-sm text-gray-600">
                      <span>Subtotal</span>
                      <span>
                        ₹{subtotal.toLocaleString("en-IN")}
                      </span>
                    </div>

                    <div className="flex justify-between text-sm text-gray-600">
                      <span>Shipping</span>
                      <span>
                        ₹{shipping.toLocaleString("en-IN")}
                      </span>
                    </div>

                    <div className="flex justify-between border-t border-gray-200 pt-3 text-lg font-bold text-[#171717]">
                      <span>Total</span>
                      <span>
                        ₹{total.toLocaleString("en-IN")}
                      </span>
                    </div>

                  </div>

                </div>

              </div>

              {/* Shipping Address */}
              <div className="rounded-xl border border-gray-200 bg-white shadow-sm">

                <div className="flex items-center gap-3 border-b border-gray-200 px-6 py-5">

                  <MapPin
                    size={20}
                    className="text-[#e85d04]"
                  />

                  <h3 className="text-lg font-bold text-[#171717]">
                    Shipping Address
                  </h3>

                </div>

                <div className="px-6 py-5">

                  <p className="font-semibold text-gray-800">
                    {order.customer}
                  </p>

                  <p className="mt-2 text-sm text-gray-600">
                    {order.address.street}
                  </p>

                  <p className="text-sm text-gray-600">
                    {order.address.city},{" "}
                    {order.address.state}
                  </p>

                  <p className="text-sm text-gray-600">
                    PIN: {order.address.pincode}
                  </p>

                </div>

              </div>

            </div>

            {/* RIGHT SIDE */}
            <div className="space-y-6">

              {/* Customer */}
              <div className="rounded-xl border border-gray-200 bg-white shadow-sm">

                <div className="flex items-center gap-3 border-b border-gray-200 px-6 py-5">

                  <User
                    size={20}
                    className="text-[#e85d04]"
                  />

                  <h3 className="text-lg font-bold text-[#171717]">
                    Customer
                  </h3>

                </div>

                <div className="space-y-3 px-6 py-5">

                  <div>
                    <p className="text-xs text-gray-400">
                      Name
                    </p>

                    <p className="font-medium text-gray-800">
                      {order.customer}
                    </p>
                  </div>

                  <div>
                    <p className="text-xs text-gray-400">
                      Email
                    </p>

                    <p className="text-sm text-gray-600">
                      {order.email}
                    </p>
                  </div>

                  <div>
                    <p className="text-xs text-gray-400">
                      Phone
                    </p>

                    <p className="text-sm text-gray-600">
                      {order.phone}
                    </p>
                  </div>

                </div>

              </div>

              {/* Payment */}
              <div className="rounded-xl border border-gray-200 bg-white shadow-sm">

                <div className="flex items-center gap-3 border-b border-gray-200 px-6 py-5">

                  <CreditCard
                    size={20}
                    className="text-[#e85d04]"
                  />

                  <h3 className="text-lg font-bold text-[#171717]">
                    Payment
                  </h3>

                </div>

                <div className="space-y-3 px-6 py-5">

                  <div className="flex justify-between">

                    <span className="text-sm text-gray-500">
                      Method
                    </span>

                    <span className="text-sm font-medium text-gray-800">
                      {order.paymentMethod}
                    </span>

                  </div>

                  <div className="flex justify-between">

                    <span className="text-sm text-gray-500">
                      Status
                    </span>

                    <span className="rounded-full bg-orange-100 px-3 py-1 text-xs font-semibold text-[#e85d04]">
                      {order.paymentStatus}
                    </span>

                  </div>

                </div>

              </div>

              {/* Delivery */}
              <div className="rounded-xl border border-gray-200 bg-white shadow-sm">

                <div className="flex items-center gap-3 border-b border-gray-200 px-6 py-5">

                  <Truck
                    size={20}
                    className="text-[#e85d04]"
                  />

                  <h3 className="text-lg font-bold text-[#171717]">
                    Delivery
                  </h3>

                </div>

                <div className="px-6 py-5">

                  <p className="text-sm text-gray-500">
                    Current Status
                  </p>

                  <p className="mt-1 font-semibold text-gray-800">
                    {status}
                  </p>

                </div>

              </div>

            </div>

          </div>

        </main>

      </div>

    </div>
  );
};

export default OrderDetails;