import { useState } from "react";
import {
  BarChart3,
  TrendingUp,
  Package,
  Users,
  Store,
  IndianRupee,
  ShoppingCart,
  Download,
} from "lucide-react";

import AdminHeader from "../../components/admin/AdminHeader";
import AdminSidebar from "../../components/admin/AdminSidebar";

const AdminReports = () => {
  const [reportType, setReportType] = useState("sales");

  // Dummy Sales Data
  const salesData = [
    {
      month: "January",
      orders: 85,
      revenue: 125000,
    },
    {
      month: "February",
      orders: 102,
      revenue: 148000,
    },
    {
      month: "March",
      orders: 120,
      revenue: 175000,
    },
    {
      month: "April",
      orders: 145,
      revenue: 210000,
    },
    {
      month: "May",
      orders: 165,
      revenue: 245000,
    },
    {
      month: "June",
      orders: 190,
      revenue: 280000,
    },
  ];

  // Dummy Product Data
  const productData = [
    {
      name: "Classic Sports Shoes",
      category: "Sports",
      sold: 145,
      revenue: 289855,
      stock: 45,
    },
    {
      name: "Running Shoes",
      category: "Running",
      sold: 120,
      revenue: 299880,
      stock: 32,
    },
    {
      name: "Casual Sneakers",
      category: "Casual",
      sold: 98,
      revenue: 176302,
      stock: 0,
    },
    {
      name: "Formal Shoes",
      category: "Formal",
      sold: 75,
      revenue: 224925,
      stock: 18,
    },
  ];

  // Dummy Customer Data
  const customerData = [
    {
      name: "Rahul Sharma",
      orders: 12,
      spent: 32500,
    },
    {
      name: "Amit Patel",
      orders: 9,
      spent: 28700,
    },
    {
      name: "Neha Singh",
      orders: 8,
      spent: 21400,
    },
    {
      name: "Vikas Jain",
      orders: 7,
      spent: 18900,
    },
    {
      name: "Priya Verma",
      orders: 6,
      spent: 15200,
    },
  ];

  // Dummy Wholesale Data
  const wholesaleData = [
    {
      business: "Sharma Footwear",
      orders: 25,
      items: 450,
      revenue: 425000,
    },
    {
      business: "Patel Shoes Mart",
      orders: 18,
      items: 320,
      revenue: 318000,
    },
    {
      business: "Jain Footwear",
      orders: 15,
      items: 275,
      revenue: 285000,
    },
    {
      business: "Verma Shoe House",
      orders: 12,
      items: 210,
      revenue: 220000,
    },
  ];

  const reportTabs = [
    {
      id: "sales",
      label: "Sales Report",
      icon: TrendingUp,
    },
    {
      id: "products",
      label: "Product Report",
      icon: Package,
    },
    {
      id: "customers",
      label: "Customer Report",
      icon: Users,
    },
    {
      id: "wholesale",
      label: "Wholesale Report",
      icon: Store,
    },
  ];

  const handleDownload = () => {
    alert(`${reportType} report download will be connected with API later.`);
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <AdminHeader />

      <div className="flex">
        <AdminSidebar />

        <main className="flex-1 p-4 md:p-6 lg:p-8">
          {/* Header */}
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between mb-6">
            <div>
              <h1 className="text-2xl md:text-3xl font-bold text-gray-900">
                Reports
              </h1>

              <p className="text-gray-500 mt-1">
                View and analyze your store performance
              </p>
            </div>

            <button
              onClick={handleDownload}
              className="flex items-center justify-center gap-2 bg-black text-white px-5 py-2.5 rounded-lg hover:bg-orange-500 transition"
            >
              <Download size={18} />
              Download Report
            </button>
          </div>

          {/* Report Tabs */}
          <div className="bg-white rounded-xl shadow-sm p-2 mb-6 overflow-x-auto">
            <div className="flex min-w-max gap-2">
              {reportTabs.map((tab) => {
                const Icon = tab.icon;

                return (
                  <button
                    key={tab.id}
                    onClick={() => setReportType(tab.id)}
                    className={`flex items-center gap-2 px-5 py-3 rounded-lg font-medium transition ${
                      reportType === tab.id
                        ? "bg-black text-white"
                        : "text-gray-600 hover:bg-orange-50 hover:text-orange-600"
                    }`}
                  >
                    <Icon size={18} />
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* SALES REPORT */}
          {reportType === "sales" && (
            <>
              {/* Stats */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
                <div className="bg-white rounded-xl shadow-sm p-5">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-gray-500 text-sm">
                        Total Revenue
                      </p>

                      <h2 className="text-2xl font-bold mt-1">
                        ₹11,83,000
                      </h2>
                    </div>

                    <div className="bg-orange-100 text-orange-600 p-3 rounded-lg">
                      <IndianRupee size={22} />
                    </div>
                  </div>
                </div>

                <div className="bg-white rounded-xl shadow-sm p-5">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-gray-500 text-sm">
                        Total Orders
                      </p>

                      <h2 className="text-2xl font-bold mt-1">
                        807
                      </h2>
                    </div>

                    <div className="bg-orange-100 text-orange-600 p-3 rounded-lg">
                      <ShoppingCart size={22} />
                    </div>
                  </div>
                </div>

                <div className="bg-white rounded-xl shadow-sm p-5">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-gray-500 text-sm">
                        Average Order
                      </p>

                      <h2 className="text-2xl font-bold mt-1">
                        ₹1,466
                      </h2>
                    </div>

                    <div className="bg-orange-100 text-orange-600 p-3 rounded-lg">
                      <BarChart3 size={22} />
                    </div>
                  </div>
                </div>

                <div className="bg-white rounded-xl shadow-sm p-5">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-gray-500 text-sm">
                        Growth
                      </p>

                      <h2 className="text-2xl font-bold mt-1 text-green-600">
                        +18.5%
                      </h2>
                    </div>

                    <div className="bg-green-100 text-green-600 p-3 rounded-lg">
                      <TrendingUp size={22} />
                    </div>
                  </div>
                </div>
              </div>

              {/* Sales Chart */}
              <div className="bg-white rounded-xl shadow-sm p-5 mb-6">
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <h2 className="text-lg font-bold">
                      Monthly Sales
                    </h2>

                    <p className="text-sm text-gray-500">
                      Revenue performance over the last 6 months
                    </p>
                  </div>
                </div>

                <div className="space-y-5">
                  {salesData.map((item) => {
                    const maxRevenue = 280000;

                    const width =
                      (item.revenue / maxRevenue) * 100;

                    return (
                      <div key={item.month}>
                        <div className="flex justify-between text-sm mb-2">
                          <span className="font-medium">
                            {item.month}
                          </span>

                          <span className="text-gray-600">
                            ₹{item.revenue.toLocaleString()}{" "}
                            ({item.orders} orders)
                          </span>
                        </div>

                        <div className="w-full bg-gray-200 rounded-full h-3">
                          <div
                            className="bg-orange-500 h-3 rounded-full"
                            style={{
                              width: `${width}%`,
                            }}
                          ></div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </>
          )}

          {/* PRODUCT REPORT */}
          {reportType === "products" && (
            <div className="bg-white rounded-xl shadow-sm overflow-hidden">
              <div className="p-5 border-b">
                <h2 className="text-lg font-bold">
                  Product Performance
                </h2>

                <p className="text-sm text-gray-500">
                  Best performing products
                </p>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full min-w-[700px]">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="text-left px-5 py-4 text-sm">
                        Product
                      </th>

                      <th className="text-left px-5 py-4 text-sm">
                        Category
                      </th>

                      <th className="text-left px-5 py-4 text-sm">
                        Units Sold
                      </th>

                      <th className="text-left px-5 py-4 text-sm">
                        Revenue
                      </th>

                      <th className="text-left px-5 py-4 text-sm">
                        Stock
                      </th>
                    </tr>
                  </thead>

                  <tbody>
                    {productData.map((product, index) => (
                      <tr
                        key={index}
                        className="border-t hover:bg-gray-50"
                      >
                        <td className="px-5 py-4 font-medium">
                          {product.name}
                        </td>

                        <td className="px-5 py-4 text-gray-600">
                          {product.category}
                        </td>

                        <td className="px-5 py-4">
                          {product.sold}
                        </td>

                        <td className="px-5 py-4 font-medium">
                          ₹{product.revenue.toLocaleString()}
                        </td>

                        <td className="px-5 py-4">
                          <span
                            className={
                              product.stock === 0
                                ? "text-red-600"
                                : "text-green-600"
                            }
                          >
                            {product.stock === 0
                              ? "Out of Stock"
                              : product.stock}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* CUSTOMER REPORT */}
          {reportType === "customers" && (
            <div className="bg-white rounded-xl shadow-sm overflow-hidden">
              <div className="p-5 border-b">
                <h2 className="text-lg font-bold">
                  Customer Performance
                </h2>

                <p className="text-sm text-gray-500">
                  Top customers based on spending
                </p>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full min-w-[600px]">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="text-left px-5 py-4 text-sm">
                        Customer
                      </th>

                      <th className="text-left px-5 py-4 text-sm">
                        Orders
                      </th>

                      <th className="text-left px-5 py-4 text-sm">
                        Total Spent
                      </th>

                      <th className="text-left px-5 py-4 text-sm">
                        Average Order
                      </th>
                    </tr>
                  </thead>

                  <tbody>
                    {customerData.map((customer, index) => (
                      <tr
                        key={index}
                        className="border-t hover:bg-gray-50"
                      >
                        <td className="px-5 py-4 font-medium">
                          {customer.name}
                        </td>

                        <td className="px-5 py-4">
                          {customer.orders}
                        </td>

                        <td className="px-5 py-4 font-medium">
                          ₹{customer.spent.toLocaleString()}
                        </td>

                        <td className="px-5 py-4 text-gray-600">
                          ₹
                          {Math.round(
                            customer.spent /
                              customer.orders
                          ).toLocaleString()}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* WHOLESALE REPORT */}
          {reportType === "wholesale" && (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
                <div className="bg-white rounded-xl shadow-sm p-5">
                  <p className="text-gray-500 text-sm">
                    Wholesale Orders
                  </p>

                  <h2 className="text-2xl font-bold mt-1">
                    70
                  </h2>
                </div>

                <div className="bg-white rounded-xl shadow-sm p-5">
                  <p className="text-gray-500 text-sm">
                    Wholesale Items
                  </p>

                  <h2 className="text-2xl font-bold mt-1">
                    1,255
                  </h2>
                </div>

                <div className="bg-white rounded-xl shadow-sm p-5">
                  <p className="text-gray-500 text-sm">
                    Wholesale Revenue
                  </p>

                  <h2 className="text-2xl font-bold mt-1">
                    ₹12,48,000
                  </h2>
                </div>
              </div>

              <div className="bg-white rounded-xl shadow-sm overflow-hidden">
                <div className="p-5 border-b">
                  <h2 className="text-lg font-bold">
                    Wholesale Performance
                  </h2>

                  <p className="text-sm text-gray-500">
                    Performance of wholesale customers
                  </p>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full min-w-[700px]">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="text-left px-5 py-4 text-sm">
                          Business
                        </th>

                        <th className="text-left px-5 py-4 text-sm">
                          Orders
                        </th>

                        <th className="text-left px-5 py-4 text-sm">
                          Items
                        </th>

                        <th className="text-left px-5 py-4 text-sm">
                          Revenue
                        </th>
                      </tr>
                    </thead>

                    <tbody>
                      {wholesaleData.map(
                        (wholesaler, index) => (
                          <tr
                            key={index}
                            className="border-t hover:bg-gray-50"
                          >
                            <td className="px-5 py-4 font-medium">
                              {wholesaler.business}
                            </td>

                            <td className="px-5 py-4">
                              {wholesaler.orders}
                            </td>

                            <td className="px-5 py-4">
                              {wholesaler.items}
                            </td>

                            <td className="px-5 py-4 font-medium">
                              ₹
                              {wholesaler.revenue.toLocaleString()}
                            </td>
                          </tr>
                        )
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </>
          )}
        </main>
      </div>
    </div>
  );
};

export default AdminReports;