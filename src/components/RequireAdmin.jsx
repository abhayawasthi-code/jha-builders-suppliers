import { Navigate, useLocation } from "react-router-dom";

// Gate for the admin panel — no token means straight to the login screen.
// The API also enforces this server-side, so this is just for the UX.
export default function RequireAdmin({ children }) {
  const token = localStorage.getItem("adminToken");
  const location = useLocation();

  if (!token) {
    return <Navigate to="/admin/login" state={{ from: location }} replace />;
  }

  return children;
}
