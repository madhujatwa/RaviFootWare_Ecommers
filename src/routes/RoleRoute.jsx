import { Navigate, Outlet } from "react-router-dom";

const RoleRoute = ({ allowedRoles = [] }) => {
  const token = localStorage.getItem("token");
  const userRole = localStorage.getItem("role");

  // Login nahi hai
  if (!token) {
    return <Navigate to="/login" replace />;
  }

  // Role allowed nahi hai
  if (!allowedRoles.includes(userRole)) {
    return <Navigate to="/" replace />;
  }

  return <Outlet />;
};

export default RoleRoute;