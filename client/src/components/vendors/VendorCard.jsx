
import { Link } from "react-router-dom";
import {
  MapPin,
  ArrowUpRight,
  BadgeCheck,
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
    vendor.city ||
    vendor.address?.city ||
    "Rewa, Madhya Pradesh";

  const image =
    vendor.coverImage ||
    vendor.profileImage ||
    vendor.image ||
    "https://images.unsplash.com/photo-1621905251918-48416bd8575a?w=800";

  const vendorId = vendor._id || vendor.id;

  return (
    <article className="service-editorial-card group">
      <div className="relative overflow-hidden">
        <img
          src={image}
          alt={name}
          className="h-60 w-full object-cover"
          loading="lazy"
        />

        <div className="absolute left-4 top-4">
          <span className="editorial-badge">
            <BadgeCheck size={14} />
            Verified vendor
          </span>
        </div>
      </div>

      <div className="p-5">
        <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-[#C6A36A]">
          {category}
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
            "Explore this local professional and discover available services."}
        </p>

        <div className="mt-5 flex items-center justify-between border-t border-[#E5E2D9] pt-4">
          <div className="flex items-center gap-2 text-xs text-[#788078]">
            <BriefcaseBusiness size={15} />
            Local professional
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
