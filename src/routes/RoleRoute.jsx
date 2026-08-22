import { Navigate, Outlet } from "react-router-dom";

import useAuthStore from "../modules/auth/store/authStore";

const RoleRoute = ({ allowedRoles }) => {

  const auth = useAuthStore(
    (state) => state.auth
  );

  if (!auth) {
    return (
      <Navigate
        to="/login"
        replace
      />
    );
  }

  const hasPermission =
    allowedRoles.includes(auth.role);

  if (!hasPermission) {
    return (
      <Navigate
        to="/unauthorized"
        replace
      />
    );
  }

  return <Outlet />;
};

export default RoleRoute;