
import { useEffect, useState } from "react";
import api from "../services/axios";

export default function AdminDashboard() {
  const [vendors, setVendors] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [error, setError] = useState("");

  const loadData = async () => {
    try {
      const [vendorResponse, bookingResponse] = await Promise.all([
        api.get("/vendors/admin/pending"),
        api.get("/bookings/admin/all"),
      ]);

      setVendors(vendorResponse.data.data.vendors || []);
      setBookings(bookingResponse.data.data.bookings || []);
    } catch (err) {
      setError(err.response?.data?.message || "Unable to load admin data");
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const verifyVendor = async (id, status) => {
    try {
      await api.patch(`/vendors/admin/${id}/verification`, { status });
      await loadData();
    } catch (err) {
      setError(err.response?.data?.message || "Vendor update failed");
    }
  };

  return (
    <section>
      <h1 className="text-3xl font-bold">Admin Dashboard</h1>

      {error && <p className="mt-4 text-red-600">{error}</p>}

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <div className="rounded-2xl border bg-white p-6">
          <p className="text-sm text-slate-500">Pending vendors</p>
          <p className="mt-2 text-3xl font-extrabold">{vendors.length}</p>
        </div>
        <div className="rounded-2xl border bg-white p-6">
          <p className="text-sm text-slate-500">Bookings loaded</p>
          <p className="mt-2 text-3xl font-extrabold">{bookings.length}</p>
        </div>
      </div>

      <h2 className="mt-10 text-2xl font-bold">Vendor approvals</h2>

      <div className="mt-4 space-y-3">
        {vendors.map((vendor) => (
          <article key={vendor._id} className="rounded-xl border bg-white p-5">
            <h3 className="font-bold">{vendor.businessName}</h3>
            <p className="mt-1 text-sm text-slate-500">
              {vendor.description}
            </p>
            <p className="mt-1 text-sm text-slate-500">
              {vendor.address?.city}, {vendor.address?.state}
            </p>
            <div className="mt-4 flex gap-2">
              <button
                onClick={() => verifyVendor(vendor._id, "approved")}
                className="rounded-lg bg-green-600 px-4 py-2 text-sm font-semibold text-white"
              >
                Approve
              </button>
              <button
                onClick={() => verifyVendor(vendor._id, "rejected")}
                className="rounded-lg bg-red-600 px-4 py-2 text-sm font-semibold text-white"
              >
                Reject
              </button>
            </div>
          </article>
        ))}

        {vendors.length === 0 && (
          <p className="text-slate-500">No pending vendors.</p>
        )}
      </div>

      <h2 className="mt-10 text-2xl font-bold">Recent bookings</h2>
      <div className="mt-4 space-y-3">
        {bookings.map((booking) => (
          <div key={booking._id} className="rounded-xl border bg-white p-4">
            <p className="font-semibold">{booking.bookingNumber}</p>
            <p className="text-sm text-slate-500">
              {booking.status} · {booking.serviceSnapshot?.title}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}