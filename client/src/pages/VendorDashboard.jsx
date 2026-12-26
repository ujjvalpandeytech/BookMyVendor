
import { useEffect, useState } from "react";
import api from "../services/axios";

export default function VendorDashboard() {
  const [bookings, setBookings] = useState([]);
  const [error, setError] = useState("");

  const loadBookings = async () => {
    try {
      const response = await api.get("/bookings/vendor/my-bookings");
      setBookings(response.data.data.bookings || []);
    } catch (err) {
      setError(err.response?.data?.message || "Unable to load bookings");
    }
  };

  useEffect(() => {
    loadBookings();
  }, []);

  const updateStatus = async (id, action) => {
    try {
      await api.patch(`/bookings/${id}/${action}`);
      await loadBookings();
    } catch (err) {
      setError(err.response?.data?.message || "Unable to update booking");
    }
  };

  return (
    <section>
      <h1 className="text-3xl font-bold">Vendor Dashboard</h1>
      <p className="mt-2 text-slate-500">Manage your incoming bookings.</p>

      {error && <p className="mt-4 text-red-600">{error}</p>}

      <div className="mt-6 space-y-4">
        {bookings.map((booking) => (
          <article key={booking._id} className="rounded-2xl border bg-white p-6">
            <div className="flex flex-wrap justify-between gap-3">
              <div>
                <h2 className="font-bold">
                  {booking.serviceSnapshot?.title || "Service"}
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                  Customer: {booking.customer?.name || "Customer"}
                </p>
                <p className="mt-1 text-sm text-slate-500">
                  {booking.bookingNumber}
                </p>
              </div>
              <span className="h-fit rounded-full bg-blue-50 px-3 py-1 text-sm capitalize text-blue-700">
                {booking.status}
              </span>
            </div>

            <p className="mt-3 text-sm text-slate-600">
              {new Date(booking.scheduledAt).toLocaleString()}
            </p>

            <div className="mt-4 flex flex-wrap gap-2">
              {booking.status === "pending" && (
                <>
                  <button
                    onClick={() => updateStatus(booking._id, "accept")}
                    className="rounded-lg bg-green-600 px-4 py-2 text-sm font-semibold text-white"
                  >
                    Accept
                  </button>
                  <button
                    onClick={() => updateStatus(booking._id, "reject")}
                    className="rounded-lg bg-red-600 px-4 py-2 text-sm font-semibold text-white"
                  >
                    Reject
                  </button>
                </>
              )}

              {booking.status === "accepted" && (
                <button
                  onClick={() => updateStatus(booking._id, "complete")}
                  className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white"
                >
                  Mark completed
                </button>
              )}
            </div>
          </article>
        ))}

        {bookings.length === 0 && (
          <p className="text-slate-500">No incoming bookings.</p>
        )}
      </div>
    </section>
  );
}