
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  MapPin,
  ArrowLeft,
  BadgeCheck,
  BriefcaseBusiness,
} from "lucide-react";
import api from "../services/axios";

export default function VendorDetails() {
  const { id } = useParams();

  const [vendor, setVendor] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    async function fetchVendor() {
      try {
        setLoading(true);
        setError("");

        const response = await api.get(`/vendors/${id}`, {
          signal: controller.signal,
        });

        setVendor(
          response.data.data.vendor ||
          response.data.data
        );
      } catch (err) {
        if (err.code !== "ERR_CANCELED") {
          setError(
            err.response?.data?.message ||
              "Unable to load vendor details."
          );
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    fetchVendor();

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
        <Link to="/vendors" className="btn-editorial mt-6">
          Back to vendors
        </Link>
      </div>
    );
  }

  const name =
    vendor.businessName ||
    vendor.name ||
    "Local Service Professional";

  const location =
    vendor.city ||
    vendor.address?.city ||
    "Rewa, Madhya Pradesh";

  const image =
    vendor.coverImage ||
    vendor.profileImage ||
    vendor.image ||
    "https://images.unsplash.com/photo-1621905251918-48416bd8575a?w=1200";

  const services = vendor.services || [];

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
          <img
            src={image}
            alt={name}
            className="h-[300px] w-full object-cover md:h-[440px]"
          />

          <div className="p-6 md:p-12">
            <span className="eyebrow">Local professional</span>

            <h1 className="editorial-heading mt-4 text-4xl md:text-6xl">
              {name}
            </h1>

            <div className="mt-6 flex flex-wrap gap-5 text-sm text-[#788078]">
              <span className="flex items-center gap-2">
                <MapPin size={17} />
                {location}
              </span>

              <span className="flex items-center gap-2">
                <BadgeCheck size={17} className="text-[#3F6B5B]" />
                Verified vendor
              </span>
            </div>

            <div className="section-rule my-9" />

            <h2 className="font-editorial text-3xl text-[#294B40]">
              About this professional
            </h2>

            <p className="mt-4 max-w-3xl whitespace-pre-line text-sm leading-8 text-[#788078]">
              {vendor.description ||
                vendor.bio ||
                "More information about this professional will be available soon."}
            </p>

            <div className="mt-10">
              <h2 className="font-editorial text-3xl text-[#294B40]">
                Services offered
              </h2>

              {services.length > 0 ? (
                <div className="mt-5 grid gap-4 md:grid-cols-2">
                  {services.map((service) => (
                    <div
                      key={service._id || service.id || service.name}
                      className="soft-green-card p-5"
                    >
                      <div className="flex items-center gap-2 font-semibold text-[#294B40]">
                        <BriefcaseBusiness size={17} />
                        {service.name || service.title}
                      </div>

                      {service.description && (
                        <p className="mt-2 text-sm text-[#788078]">
                          {service.description}
                        </p>
                      )}

                      {service.price != null && (
                        <p className="mt-3 text-sm font-semibold text-[#3F6B5B]">
                          ₹{service.price}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              ) : (
                <p className="mt-4 text-sm text-[#788078]">
                  Service information is not available yet.
                </p>
              )}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
