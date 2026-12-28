
import { Link, Outlet } from "react-router-dom";
import {
  ArrowUpRight,
  MapPin,
  Mail,
  Phone,
} from "lucide-react";
import Navbar from "../components/Navbar";

export default function MainLayout() {
  return (
    <div className="min-h-screen bg-[#F5F1E8]">
      <Navbar />

      <main>
        <Outlet />
      </main>

      <footer className="bg-[#294B40] text-white">
        <div className="page-container py-14 md:py-16">
          <div className="grid gap-12 border-b border-white/15 pb-12 md:grid-cols-2 lg:grid-cols-[1.5fr_0.7fr_0.7fr_1fr]">

            {/* BRAND */}
            <div>
              <Link to="/" className="inline-flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center border border-[#C6A36A] font-editorial text-2xl text-[#C6A36A]">
                  B
                </div>

                <div>
                  <p className="font-editorial text-xl">
                    BookMyVendor
                  </p>

                  <p className="mt-1 text-[8px] font-bold uppercase tracking-[0.2em] text-[#E7D8BA]">
                    Local living, elevated
                  </p>
                </div>
              </Link>

              <p className="mt-6 max-w-xs text-sm leading-7 text-white/65">
                Connecting customers with local service professionals
                through a thoughtful and convenient booking experience.
              </p>

              <div className="mt-6 flex items-center gap-2 text-sm text-white/65">
                <MapPin size={16} className="text-[#C6A36A]" />
                Rewa, Madhya Pradesh
              </div>
            </div>

            {/* DISCOVER */}
            <div>
              <h3 className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-[#E7D8BA]">
                Discover
              </h3>

              <div className="mt-6 flex flex-col gap-4 text-sm text-white/65">
                <Link to="/" className="transition hover:text-[#E7D8BA]">
                  Home
                </Link>

                <Link to="/services" className="transition hover:text-[#E7D8BA]">
                  Explore services
                </Link>

                <Link to="/vendors" className="transition hover:text-[#E7D8BA]">
                  Find vendors
                </Link>

                <Link to="/register" className="transition hover:text-[#E7D8BA]">
                  Become a vendor
                </Link>
              </div>
            </div>

            {/* ACCOUNT */}
            <div>
              <h3 className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-[#E7D8BA]">
                Your account
              </h3>

              <div className="mt-6 flex flex-col gap-4 text-sm text-white/65">
                <Link to="/login" className="transition hover:text-[#E7D8BA]">
                  Sign in
                </Link>

                <Link to="/register" className="transition hover:text-[#E7D8BA]">
                  Create account
                </Link>

                <Link to="/dashboard" className="transition hover:text-[#E7D8BA]">
                  Dashboard
                </Link>
              </div>
            </div>

            {/* CONTACT */}
            <div>
              <h3 className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-[#E7D8BA]">
                Get in touch
              </h3>

              <h2 className="mt-5 font-editorial text-2xl leading-snug">
                We're here to
                <br />
                help you.
              </h2>

              <p className="mt-3 text-sm leading-7 text-white/65">
                Have a question or need assistance? Get in touch with our team.
              </p>

              <Link
                to="/contact"
                className="mt-6 inline-flex items-center gap-3 border-b border-[#C6A36A] pb-2 text-xs font-bold uppercase tracking-wider text-[#E7D8BA] transition hover:text-white"
              >
                Contact us
                <ArrowUpRight size={16} />
              </Link>
            </div>
          </div>

          {/* BOTTOM */}
          <div className="flex flex-col justify-between gap-4 pt-7 text-xs tracking-wide text-white/45 sm:flex-row">
            <p>
              © {new Date().getFullYear()} BookMyVendor. All rights reserved.
            </p>

            <p>
              Designed for local communities.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
