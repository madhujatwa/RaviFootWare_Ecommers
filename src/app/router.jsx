import { createBrowserRouter } from "react-router-dom";

import Home from "../pages/Home";
import ProductsPage from "../pages/ProductsPage";
import ProductDetailPage from "../pages/ProductDetailPage";
import SearchResultsPage from "../pages/SearchResultsPage";
import Login from "../pages/Login";
import Register from "../pages/Register";

import ProtectedRoute from "../routes/ProtectedRoute";
import RoleRoute from "../routes/RoleRoute";

import WholesalerDashboard from "../pages/wholesaler/WholesalerDashboard";
import AdminDashboard from "../pages/admin/AdminDashboard";

const router = createBrowserRouter([
  // =========================
  // PUBLIC ROUTES
  // =========================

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

  // =========================
  // WHOLESALER
  // =========================

  {
    path: "/wholesaler",
    element: <WholesalerDashboard />,
  },

  // =========================
  // PROTECTED ROUTES
  // =========================

  {
    element: <ProtectedRoute />,

    children: [

      // =========================
      // WHOLESALER
      // =========================

      {
        element: (
          <RoleRoute allowedRoles={["WHOLESALER"]} />
        ),

        children: [
          {
            path: "/wholesaler/dashboard",
            element: <WholesalerDashboard />,
          },

          // Future wholesaler routes
          // /wholesaler/products
          // /wholesaler/orders
          // /wholesaler/invoices
        ],
      },

      // =========================
      // ADMIN = DISTRIBUTOR / OWNER
      // =========================

      {
        element: (
          <RoleRoute allowedRoles={["ADMIN"]} />
        ),

        children: [
          {
            path: "/admin",
            element: <AdminDashboard />,
          },

          // Future admin routes
          // /admin/products
          // /admin/inventory
          // /admin/wholesalers
          // /admin/orders
          // /admin/invoices
          // /admin/payments
          // /admin/returns
          // /admin/reports
        ],
      },
    ],
  },
]);

export default router;