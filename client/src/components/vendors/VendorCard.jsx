
import { Link } from "react-router-dom";
import {
  MapPin,
  ArrowUpRight,
  BriefcaseBusiness,
} from "lucide-react";

export default function VendorCard({ vendor }) {
  const name =
    vendor.businessName ||
    vendor.name ||
    "Local Service Professional";

  const category =
    vendor.category?.name ||
    vendor.categoryName ||
    "Professional Services";

  const location =
    vendor.address?.city || vendor.city
      ? `${vendor.address?.city || vendor.city}, ${
          vendor.address?.state || "Madhya Pradesh"
        }`
      : "Rewa, Madhya Pradesh";

  const image =
    vendor.coverImage ||
    vendor.profileImage ||
    vendor.image ||
    "https://images.unsplash.com/photo-1621905251918-48416bd8575a?w=800";

  const vendorId = vendor._id || vendor.id;

  return (
    <article className="service-editorial-card group overflow-hidden">
      {/* Vendor Image */}
      <div className="relative overflow-hidden">
        <img
          src={image}
          alt={name}
          className="h-60 w-full object-cover transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
        />

        <div className="absolute bottom-4 left-4">
          <span className="editorial-badge">
            {category}
          </span>
        </div>
      </div>

      {/* Vendor Information */}
      <div className="p-5">
        <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-[#C6A36A]">
          Local Professional
        </p>

        <h3 className="font-editorial text-2xl text-[#294B40]">
          {name}
        </h3>

        <div className="mt-3 flex items-center gap-2 text-sm text-[#788078]">
          <MapPin size={15} />
          <span>{location}</span>
        </div>

        <p className="mt-3 line-clamp-2 text-sm leading-6 text-[#788078]">
          {vendor.description ||
            vendor.bio ||
            "Explore available services and connect with this local professional."}
        </p>

        {/* Footer */}
        <div className="mt-5 flex items-center justify-between border-t border-[#E5E2D9] pt-4">
          <div className="flex items-center gap-2 text-xs text-[#788078]">
            <BriefcaseBusiness size={15} />
            Service Provider
          </div>

          <Link
            to={`/vendors/${vendorId}`}
            className="editorial-link flex items-center gap-1"
          >
            View profile
            <ArrowUpRight size={16} />
          </Link>
        </div>
      </div>
    </article>
  );
}
