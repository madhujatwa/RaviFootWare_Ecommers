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

      // WHOLESALER
      {
        element: (
          <RoleRoute allowedRoles={["WHOLESALER"]} />
        ),
        children: [
          // wholesaler routes yahan add karenge
        ],
      },

      // DISTRIBUTOR
      {
        element: (
          <RoleRoute allowedRoles={["DISTRIBUTOR"]} />
        ),
        children: [
          // distributor routes yahan add karenge
        ],
      },

    ],
  },
]);

export default router;