
import { createBrowserRouter, Navigate } from "react-router-dom";

// =========================
// PUBLIC PAGES
// =========================
import Home from "../pages/Home";
import ProductsPage from "../pages/ProductsPage";
import ProductDetailPage from "../pages/ProductDetailPage";
import SearchResultsPage from "../pages/SearchResultsPage";
import Login from "../pages/Login";
import Register from "../pages/Register";

// =========================
// ROUTE GUARDS
// =========================
import ProtectedRoute from "../routes/ProtectedRoute";
import RoleRoute from "../routes/RoleRoute";

// =========================
// SHARED PROFILE
// =========================
import AdminProfile from "../pages/admin/AdminProfile";

// =========================
// WHOLESALER PAGES
// =========================
import WholesalerDashboard from "../pages/wholesaler/WholesalerDashboard";
import WholesalerProducts from "../pages/wholesaler/WholesalerProducts";
import WholesalerProductDetails from "../pages/wholesaler/WholesalerProductDetails";
import WholesalerCart from "../pages/wholesaler/WholesalerCart";
import Checkout from "../pages/wholesaler/Checkout";
import WholesalerOrders from "../pages/wholesaler/WholesalerOrders";
import OrderHistory from "../pages/wholesaler/OrderHistory";
import OrderDetails from "../pages/wholesaler/OrderDetails";
import WholesalerWishlist from "../pages/wholesaler/WholesalerWishlist";
import WholesalerOrderHistory from "../pages/wholesaler/WholesalerOrderHistory";
import WholesalerPricing from "../pages/wholesaler/WholesalerPricing";
import WholesalerReturns from "../pages/wholesaler/WholesalerReturns";
import StoreLocator from "../pages/wholesaler/StoreLocator";

// =========================
// ADMIN / DISTRIBUTOR PAGES
// =========================
import AdminDashboard from "../pages/admin/AdminDashboard";
import AddProduct from "../pages/admin/AddProduct";
import AdminProducts from "../pages/admin/AdminProducts";
import AdminCategories from "../pages/admin/AdminCategories";
import EditProduct from "../pages/admin/EditProduct";
import AdminUsers from "../pages/admin/AdminUsers";
import AdminPricing from "../pages/admin/AdminPricing";
import AdminReports from "../pages/admin/AdminReports";
import AdminWholesalers from "../pages/admin/AdminWholesalers";
import AdminOrders from "../pages/admin/AdminOrders";
import AdminOrderDetails from "../pages/admin/AdminOrderDetails";
import WholesalerProfile from "../pages/wholesaler/WholesalerProfile";

// =========================
// ROUTER
// =========================
const router = createBrowserRouter([
  // =====================================================
  // PUBLIC ROUTES
  // =====================================================
  {
    path: "/",
    element: <Home />,
  },
  {
    path: "/products",
    element: <ProductsPage />,
  },
  {
    path: "/products/:productId",
    element: <ProductDetailPage />,
  },
  {
    path: "/search",
    element: <SearchResultsPage />,
  },
  {
    path: "/login",
    element: <Login />,
  },
  {
    path: "/register",
    element: <Register />,
  },

  // =====================================================
  // ALL AUTHENTICATED USERS
  // =====================================================
  {
    element: <ProtectedRoute />,
    children: [
      // Common profile: available to every logged-in role
     {
    path: "/admin/profile",
    element: <AdminProfile />
},

{
    path: "/wholesaler/profile",
    element: <WholesalerProfile />
},

      // =================================================
      // WHOLESALER ROUTES
      // =================================================
      {
        element: <RoleRoute allowedRoles={["WHOLESALER"]} />,
        children: [
          {
            path: "/wholesaler/dashboard",
            element: <WholesalerDashboard />,
          },
          {
            path: "/wholesaler/products",
            element: <WholesalerProducts />,
          },
          {
            path: "/wholesaler/products/:id",
            element: <WholesalerProductDetails />,
          },
          {
            path: "/wholesaler/cart",
            element: <WholesalerCart />,
          },
          {
            path: "/wholesaler/checkout",
            element: <Checkout />,
          },
          {
            path: "/wholesaler/orders",
            element: <WholesalerOrders />,
          },
          {
            path: "/wholesaler/orders/:orderId",
            element: <OrderDetails />,
          },
          {
            path: "/wholesaler/order-history",
            element: <OrderHistory />,
          },
          {
            path: "/wholesaler/wishlist",
            element: <WholesalerWishlist />,
          },
          {
            path: "/wholesaler/store-locator",
            element: <StoreLocator />,
          },
          {
            path: "/wholesaler/pricing",
            element: <WholesalerPricing />,
          },
          {
            path: "/wholesaler/returns",
            element: <WholesalerReturns />,
          },
          {
            path: "/wholesaler/profile",
            element: <AdminProfile />,
          },
        ],
      },

      // =================================================
      // ADMIN / DISTRIBUTOR ROUTES
      // =================================================
      {
        element: <RoleRoute allowedRoles={["ADMIN", "DISTRIBUTOR"]} />,
        children: [
          {
            path: "/admin",
            element: <AdminDashboard />,
          },
          {
            path: "/admin/products",
            element: <AdminProducts />,
          },
          {
            path: "/admin/products/add",
            element: <AddProduct />,
          },
          {
            path: "/admin/products/edit/:id",
            element: <EditProduct />,
          },
          {
            path: "/admin/categories",
            element: <AdminCategories />,
          },
          {
            path: "/admin/users",
            element: <AdminUsers />,
          },
          {
            path: "/admin/reports",
            element: <AdminReports />,
          },
          {
            path: "/admin/wholesalers",
            element: <AdminWholesalers />,
          },
          {
            path: "/admin/pricing",
            element: <AdminPricing />,
          },
          {
            path: "/admin/orders",
            element: <AdminOrders />,
          },
          {
            path: "/admin/orders/:orderId",
            element: <AdminOrderDetails />,
          },
          {
            path: "/admin/profile",
            element: <AdminProfile />,
          },
          {
            path: "/admin/wholesaler-order-history",
            element: <WholesalerOrderHistory />,
          },
        ],
      },

      // =================================================
      // CUSTOMER / SELLER ROUTES
      // =================================================
      {
        element: <RoleRoute allowedRoles={["CUSTOMER", "SELLER"]} />,
        children: [
          // Common profile is also available at /profile.
          // Add customer/seller-specific pages here later.
        ],
      },
    ],
  },

  // =====================================================
  // UNKNOWN URL
  // =====================================================
  {
    path: "*",
    element: <Navigate to="/" replace />,
  },
]);

export default router;
