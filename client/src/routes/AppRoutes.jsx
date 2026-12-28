
import { Routes, Route } from "react-router-dom";

import MainLayout from "../layouts/MainLayout";
import ProtectedRoute from "../components/ProtectedRoute";
import RoleRoute from "../components/RoleRoute";

// Public pages
import Home from "../pages/Home";
import Login from "../pages/Login";
import Register from "../pages/Register";
import Services from "../pages/Services";
import ServiceDetails from "../pages/ServiceDetails";
import VendorDirectory from "../pages/VendorDirectory";
import VendorDetails from "../pages/VendorDetails";
import Contact from "../pages/Contact";

// Dashboard pages
import Dashboard from "../pages/Dashboard";
import CustomerBookings from "../pages/CustomerBookings";
import VendorDashboard from "../pages/VendorDashboard";
import AdminDashboard from "../pages/AdminDashboard";

import NotFound from "../pages/NotFound";

export default function AppRoutes() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        {/* Public routes */}
        <Route path="/" element={<Home />} />

        <Route path="/services" element={<Services />} />
        <Route path="/services/:id" element={<ServiceDetails />} />

        <Route path="/vendors" element={<VendorDirectory />} />
        <Route path="/vendors/:id" element={<VendorDetails />} />

        <Route path="/contact" element={<Contact />} />

        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Protected routes */}
        <Route element={<ProtectedRoute />}>
          <Route path="/dashboard" element={<Dashboard />} />

          <Route element={<RoleRoute allowedRoles={["customer"]} />}>
            <Route
              path="/customer/bookings"
              element={<CustomerBookings />}
            />
          </Route>

          <Route element={<RoleRoute allowedRoles={["vendor"]} />}>
            <Route
              path="/vendor/dashboard"
              element={<VendorDashboard />}
            />
          </Route>

          <Route element={<RoleRoute allowedRoles={["admin"]} />}>
            <Route
              path="/admin/dashboard"
              element={<AdminDashboard />}
            />
          </Route>
        </Route>

        {/* 404 */}
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
