import { Navigate, Outlet } from "react-router-dom";

const RoleRoute = ({ allowedRoles = [] }) => {
  const accessToken = localStorage.getItem("accessToken");
  const userRole = localStorage.getItem("role");

  console.log("ROLE ROUTE");
  console.log("Token:", accessToken);
  console.log("Role:", userRole);

  if (!accessToken) {
    return <Navigate to="/login" replace />;
  }

  if (!allowedRoles.includes(userRole)) {
    return <Navigate to="/" replace />;
  }

  return <Outlet />;
};

export default RoleRoute;