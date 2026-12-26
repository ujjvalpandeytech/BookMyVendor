
import { useEffect, useState } from "react";
import api from "../services/axios";

export default function CustomerBookings() {
  const [bookings, setBookings] = useState([]);
  const [error, setError] = useState("");

  const loadBookings = async () => {
    try {
      const response = await api.get("/bookings/my-bookings");
      setBookings(response.data.data.bookings || []);
    } catch (err) {
      setError(err.response?.data?.message || "Unable to load bookings");
    }
  };

  useEffect(() => {
    loadBookings();
  }, []);

  const cancelBooking = async (id) => {
    try {
      await api.patch(`/bookings/${id}/cancel`, {
        reason: "Cancelled by customer",
      });
      await loadBookings();
    } catch (err) {
      setError(err.response?.data?.message || "Cancellation failed");
    }
  };

  return (
    <section>
      <h1 className="text-3xl font-bold">My Bookings</h1>
      {error && <p className="mt-4 text-red-600">{error}</p>}

      <div className="mt-6 space-y-4">
        {bookings.map((booking) => (
          <article key={booking._id} className="rounded-2xl border bg-white p-6">
            <div className="flex flex-wrap justify-between gap-3">
              <div>
                <h2 className="font-bold">
                  {booking.serviceSnapshot?.title || "Service booking"}
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                  {booking.bookingNumber}
                </p>
              </div>
              <span className="h-fit rounded-full bg-blue-50 px-3 py-1 text-sm font-semibold capitalize text-blue-700">
                {booking.status}
              </span>
            </div>

            <p className="mt-3 text-sm text-slate-600">
              Scheduled: {new Date(booking.scheduledAt).toLocaleString()}
            </p>
            <p className="mt-1 text-sm text-slate-600">
              Vendor: {booking.vendor?.businessName || "Vendor"}
            </p>

            {booking.status === "pending" && (
              <button
                onClick={() => cancelBooking(booking._id)}
                className="mt-4 rounded-lg bg-red-50 px-4 py-2 text-sm font-semibold text-red-600"
              >
                Cancel booking
              </button>
            )}
          </article>
        ))}

        {bookings.length === 0 && (
          <p className="text-slate-500">You have no bookings yet.</p>
        )}
      </div>
    </section>
  );
}