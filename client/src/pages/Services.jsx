
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../services/axios";

export default function Services() {
  const [services, setServices] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const timer = setTimeout(async () => {
      try {
        setLoading(true);
        const response = await api.get("/services", {
          params: { search, page: 1, limit: 20 },
        });

        setServices(response.data.data.services || []);
        setError("");
      } catch (err) {
        setError(err.response?.data?.message || "Unable to load services");
      } finally {
        setLoading(false);
      }
    }, 300);

    return () => clearTimeout(timer);
  }, [search]);

  return (
    <section>
      <h1 className="text-3xl font-extrabold">Explore Services</h1>
      <p className="mt-2 text-slate-600">
        Find the right professional for your needs.
      </p>

      <input
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="Search electrician, plumber, carpenter..."
        className="mt-6 w-full rounded-xl border bg-white px-4 py-3 md:max-w-xl"
      />

      {loading && <p className="mt-8">Loading services...</p>}
      {error && <p className="mt-8 text-red-600">{error}</p>}

      {!loading && !error && services.length === 0 && (
        <p className="mt-8 text-slate-500">No services found.</p>
      )}

      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {services.map((service) => (
          <article
            key={service._id}
            className="rounded-2xl border bg-white p-6 shadow-sm"
          >
            <p className="text-sm font-semibold text-blue-600">
              {service.category?.name || "Local service"}
            </p>
            <h2 className="mt-3 text-xl font-bold">{service.title}</h2>
            <p className="mt-2 line-clamp-3 text-sm text-slate-600">
              {service.description}
            </p>
            <p className="mt-4 font-bold">
              ₹{service.price}{" "}
              <span className="text-sm font-normal text-slate-500">
                / {service.priceType?.replace("_", " ")}
              </span>
            </p>
            <p className="mt-2 text-sm text-slate-500">
              Vendor: {service.vendor?.businessName || "Verified vendor"}
            </p>
            <Link
              to={`/services/${service._id}`}
              className="mt-5 inline-block rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white"
            >
              View details
            </Link>
          </article>
        ))}
      </div>
    </section>
  );
}