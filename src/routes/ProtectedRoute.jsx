import { Navigate, Outlet, useLocation } from "react-router-dom";

const ProtectedRoute = () => {
  const location = useLocation();

  const accessToken = localStorage.getItem("accessToken");
  const role = localStorage.getItem("role");

  console.log("========== PROTECTED ROUTE ==========");
  console.log("Current Path:", location.pathname);
  console.log("Access Token:", accessToken);
  console.log("Role:", role);
  console.log("====================================");

  // Login nahi hai
  if (!accessToken) {
    console.log("No accessToken -> redirecting to /login");

    return (
      <Navigate
        to="/login"
        replace
        state={{ from: location }}
      />
    );
  }

  // Token hai -> protected page allow
  return <Outlet />;
};

export default ProtectedRoute;