
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useSelector } from "react-redux";
import api from "../services/axios";

export default function ServiceDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const user = useSelector((state) => state.auth.user);

  const [service, setService] = useState(null);
  const [form, setForm] = useState({
    scheduledAt: "",
    street: "",
    city: "",
    state: "",
    postalCode: "",
    customerNote: "",
  });
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get(`/services/${id}`)
      .then((response) => setService(response.data.data.service))
      .catch((error) =>
        setMessage(error.response?.data?.message || "Service not found")
      )
      .finally(() => setLoading(false));
  }, [id]);

  const createBooking = async (e) => {
    e.preventDefault();

    if (!user) {
      navigate("/login");
      return;
    }

    try {
      const idempotencyKey = crypto.randomUUID();

      const response = await api.post(
        "/bookings",
        {
          serviceId: id,
          scheduledAt: new Date(form.scheduledAt).toISOString(),
          address: {
            street: form.street,
            city: form.city,
            state: form.state,
            postalCode: form.postalCode,
          },
          customerNote: form.customerNote,
        },
        {
          headers: { "Idempotency-Key": idempotencyKey },
        }
      );

      setMessage(
        `Booking created: ${response.data.data.booking.bookingNumber}`
      );
    } catch (error) {
      setMessage(
        error.response?.data?.message || "Booking could not be created"
      );
    }
  };

  if (loading) return <p>Loading service...</p>;
  if (!service) return <p>{message || "Service not found."}</p>;

  return (
    <div className="grid gap-8 lg:grid-cols-2">
      <section className="rounded-2xl border bg-white p-7">
        <p className="font-semibold text-blue-600">
          {service.category?.name || "Service"}
        </p>
        <h1 className="mt-3 text-3xl font-extrabold">{service.title}</h1>
        <p className="mt-4 leading-7 text-slate-600">
          {service.description}
        </p>
        <p className="mt-6 text-2xl font-bold">₹{service.price}</p>
        <p className="mt-3 text-slate-500">
          Vendor: {service.vendor?.businessName || "Local professional"}
        </p>
      </section>

      <form
        onSubmit={createBooking}
        className="rounded-2xl border bg-white p-7"
      >
        <h2 className="text-2xl font-bold">Book this service</h2>

        {[
          ["scheduledAt", "Date and time", "datetime-local"],
          ["street", "Street address", "text"],
          ["city", "City", "text"],
          ["state", "State", "text"],
          ["postalCode", "Postal code", "text"],
        ].map(([field, label, type]) => (
          <div key={field} className="mt-4">
            <label className="mb-2 block text-sm font-semibold">{label}</label>
            <input
              type={type}
              required
              min={field === "scheduledAt" ? new Date().toISOString().slice(0, 16) : undefined}
              value={form[field]}
              onChange={(e) =>
                setForm({ ...form, [field]: e.target.value })
              }
              className="w-full rounded-xl border px-4 py-3"
            />
          </div>
        ))}

        <textarea
          value={form.customerNote}
          onChange={(e) =>
            setForm({ ...form, customerNote: e.target.value })
          }
          placeholder="Additional instructions (optional)"
          className="mt-4 w-full rounded-xl border p-3"
          rows={3}
        />

        {message && <p className="mt-4 text-sm text-blue-700">{message}</p>}

        <button
          className="mt-5 w-full rounded-xl bg-blue-600 py-3 font-bold text-white"
          type="submit"
        >
          Confirm booking
        </button>
      </form>
    </div>
  );
}