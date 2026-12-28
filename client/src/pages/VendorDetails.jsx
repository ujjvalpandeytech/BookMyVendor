
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  MapPin,
  ArrowLeft,
  BriefcaseBusiness,
  Phone,
  Clock3,
  ArrowUpRight,
  CalendarCheck,
} from "lucide-react";
import api from "../services/axios";

export default function VendorDetails() {
  const { id } = useParams();

  const [vendor, setVendor] = useState(null);
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    async function fetchVendorDetails() {
      try {
        setLoading(true);
        setError("");

        const response = await api.get(`/vendors/${id}`, {
          signal: controller.signal,
        });

        const vendorData =
          response.data?.data?.vendor ||
          response.data?.data;

        if (!vendorData) {
          throw new Error("Vendor information not found.");
        }

        setVendor(vendorData);

        // Fetch services separately if not included in vendor response.
        if (Array.isArray(vendorData.services)) {
          setServices(vendorData.services);
        } else {
          try {
            const serviceResponse = await api.get("/services", {
              params: { vendor: id },
              signal: controller.signal,
            });

            const serviceData =
              serviceResponse.data?.data?.services ||
              serviceResponse.data?.data;

            setServices(
              Array.isArray(serviceData) ? serviceData : []
            );
          } catch (serviceError) {
            if (serviceError.code !== "ERR_CANCELED") {
              setServices([]);
            }
          }
        }
      } catch (err) {
        if (err.code !== "ERR_CANCELED") {
          setError(
            err.response?.data?.message ||
              err.message ||
              "Unable to load vendor details."
          );
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    fetchVendorDetails();

    return () => controller.abort();
  }, [id]);

  if (loading) {
    return (
      <div className="page-container py-24 text-center text-[#788078]">
        Loading vendor profile...
      </div>
    );
  }

  if (error || !vendor) {
    return (
      <div className="page-container py-24 text-center">
        <h2 className="font-editorial text-3xl text-[#294B40]">
          Vendor profile unavailable
        </h2>

        <p className="mt-3 text-sm text-[#788078]">
          {error || "This vendor could not be found."}
        </p>

        <Link to="/vendors" className="btn-editorial mt-6 inline-flex">
          Back to vendors
        </Link>
      </div>
    );
  }

  const name =
    vendor.businessName ||
    vendor.name ||
    "Local Service Professional";

  const address = vendor.address || {};

  const location = [
    address.city || vendor.city,
    address.state,
  ]
    .filter(Boolean)
    .join(", ") || "Rewa, Madhya Pradesh";

  const image =
    vendor.coverImage ||
    vendor.profileImage ||
    vendor.image ||
    "https://images.unsplash.com/photo-1621905251918-48416bd8575a?w=1200";

  const phone = vendor.businessPhone || vendor.phone;

  return (
    <main className="min-h-screen bg-[#F5F1E8]">
      <section className="page-container py-10">
        <Link
          to="/vendors"
          className="editorial-link inline-flex items-center gap-2"
        >
          <ArrowLeft size={16} />
          Back to all vendors
        </Link>

        <div className="mt-8 overflow-hidden bg-white shadow-sm">
          {/* Cover Image */}
          <div className="relative overflow-hidden">
            <img
              src={image}
              alt={name}
              className="h-[280px] w-full object-cover md:h-[440px]"
            />

            <div className="absolute bottom-5 left-5">
              <span className="editorial-badge">
                Local Service Provider
              </span>
            </div>
          </div>

          <div className="p-6 md:p-12">
            <span className="eyebrow">
              BookMyVendor Professional
            </span>

            <h1 className="editorial-heading mt-4 text-4xl md:text-6xl">
              {name}
            </h1>

            <div className="mt-6 flex flex-wrap gap-5 text-sm text-[#788078]">
              <span className="flex items-center gap-2">
                <MapPin size={17} />
                {location}
              </span>

              {phone && (
                <a
                  href={`tel:${phone}`}
                  className="flex items-center gap-2 hover:text-[#3F6B5B]"
                >
                  <Phone size={17} />
                  {phone}
                </a>
              )}
            </div>

            <div className="section-rule my-9" />

            {/* About */}
            <section>
              <h2 className="font-editorial text-3xl text-[#294B40]">
                About this professional
              </h2>

              <p className="mt-4 max-w-3xl whitespace-pre-line text-sm leading-8 text-[#788078]">
                {vendor.description ||
                  vendor.bio ||
                  "More information about this professional will be available soon."}
              </p>
            </section>

            {/* Services */}
            <section className="mt-12">
              <div className="flex flex-wrap items-end justify-between gap-4">
                <div>
                  <span className="eyebrow">
                    What we offer
                  </span>

                  <h2 className="mt-2 font-editorial text-3xl text-[#294B40]">
                    Services offered
                  </h2>
                </div>

                <span className="text-sm text-[#788078]">
                  {services.length} services available
                </span>
              </div>

              {services.length > 0 ? (
                <div className="mt-6 grid gap-5 md:grid-cols-2">
                  {services.map((service) => (
                    <article
                      key={service._id || service.id || service.title}
                      className="soft-green-card p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-md"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex items-center gap-3">
                          <div className="rounded-full bg-white p-3 text-[#3F6B5B]">
                            <BriefcaseBusiness size={20} />
                          </div>

                          <h3 className="font-editorial text-xl text-[#294B40]">
                            {service.title || service.name}
                          </h3>
                        </div>

                        <ArrowUpRight
                          size={18}
                          className="text-[#C6A36A]"
                        />
                      </div>

                      {service.description && (
                        <p className="mt-4 text-sm leading-6 text-[#788078]">
                          {service.description}
                        </p>
                      )}

                      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#E5E2D9] pt-4">
                        {service.price != null && (
                          <div>
                            <p className="text-xs text-[#788078]">
                              Starting price
                            </p>

                            <p className="mt-1 text-lg font-semibold text-[#3F6B5B]">
                              ₹{service.price}
                              <span className="ml-1 text-xs font-normal text-[#788078]">
                                {service.priceType === "hourly"
                                  ? "/ hour"
                                  : service.priceType === "starting_from"
                                  ? " onwards"
                                  : ""}
                              </span>
                            </p>
                          </div>
                        )}

                        {service.estimatedDuration && (
                          <span className="flex items-center gap-1 text-xs text-[#788078]">
                            <Clock3 size={14} />
                            {service.estimatedDuration} minutes
                          </span>
                        )}
                      </div>
                    </article>
                  ))}
                </div>
              ) : (
                <div className="mt-6 border border-[#E5E2D9] bg-[#FAF8F3] p-8 text-center">
                  <BriefcaseBusiness
                    size={28}
                    className="mx-auto text-[#719181]"
                  />

                  <p className="mt-3 text-sm text-[#788078]">
                    No active services are currently listed.
                  </p>
                </div>
              )}
            </section>

            {/* Booking CTA */}
            <section className="mt-12 bg-[#E5EEE8] p-6 md:p-8">
              <div className="flex flex-col items-start justify-between gap-5 md:flex-row md:items-center">
                <div>
                  <h2 className="font-editorial text-2xl text-[#294B40]">
                    Looking for a reliable professional?
                  </h2>

                  <p className="mt-2 text-sm text-[#788078]">
                    Explore available services and proceed with booking.
                  </p>
                </div>

                <Link
                  to="/services"
                  className="btn-editorial inline-flex items-center gap-2"
                >
                  <CalendarCheck size={17} />
                  Explore services
                </Link>
              </div>
            </section>
          </div>
        </div>
      </section>
    </main>
  );
}
