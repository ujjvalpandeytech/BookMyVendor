
import { Navigate } from "react-router-dom";
import { useSelector } from "react-redux";

export default function Dashboard() {
  const user = useSelector((state) => state.auth.user);

  if (user?.role === "customer") {
    return <Navigate to="/customer/bookings" replace />;
  }

  if (user?.role === "vendor") {
    return <Navigate to="/vendor/dashboard" replace />;
  }

  if (user?.role === "admin") {
    return <Navigate to="/admin/dashboard" replace />;
  }

  return <Navigate to="/login" replace />;
}