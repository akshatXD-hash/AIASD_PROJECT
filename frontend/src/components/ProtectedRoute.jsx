import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { LoadingSpinner } from "./LoadingSpinner";
export function ProtectedRoute({ role }) {
  const auth = useAuth();
  if (auth.loading) return <LoadingSpinner />;
  if (!auth.user) return <Navigate to="/auth" replace />;
  if (auth.role !== role)
    return (
      <Navigate to={auth.role === "admin" ? "/admin" : "/dashboard"} replace />
    );
  return <Outlet />;
}
