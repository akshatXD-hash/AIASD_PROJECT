import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { LoadingSpinner } from "./LoadingSpinner";
export function PublicRoute() {
  const { loading, user, role } = useAuth();
  return loading ? (
    <LoadingSpinner />
  ) : user ? (
    <Navigate replace to={role === "admin" ? "/admin" : "/dashboard"} />
  ) : (
    <Outlet />
  );
}
