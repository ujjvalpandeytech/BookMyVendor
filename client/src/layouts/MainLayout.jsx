
import { Link, Outlet } from "react-router-dom";
import { ArrowUpRight, MapPin } from "lucide-react";
import Navbar from "../components/Navbar";

export default function MainLayout() {
  return (
    <div className="min-h-screen bg-[#F5F1E8]">

      <Navbar />

      <main>
        <Outlet />
      </main>

      <footer className="bg-[#102F28] text-white">

        <div className="page-container py-16">

          <div className="grid gap-12 border-b border-white/15 pb-14 md:grid-cols-2 lg:grid-cols-[1.5fr_0.7fr_0.7fr_1fr]">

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

                  <p className="mt-1 text-[8px] font-bold uppercase tracking-[0.2em] text-[#C6A36A]">
                    Local living, elevated
                  </p>
                </div>
              </Link>

              <p className="mt-6 max-w-xs text-xs leading-7 text-white/60">
                Connecting customers with local service professionals
                through a thoughtful and convenient booking experience.
              </p>

              <div className="mt-6 flex items-center gap-2 text-xs text-white/60">
                <MapPin size={15} className="text-[#C6A36A]" />
                Rewa, Madhya Pradesh
              </div>
            </div>

            {/* EXPLORE */}
            <div>
              <h3 className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-[#C6A36A]">
                Discover
              </h3>

              <div className="mt-6 flex flex-col gap-4 text-xs text-white/65">
                <Link to="/" className="transition hover:text-[#C6A36A]">
                  Home
                </Link>

                <Link to="/services" className="transition hover:text-[#C6A36A]">
                  Explore services
                </Link>

                <Link to="/register" className="transition hover:text-[#C6A36A]">
                  Become a vendor
                </Link>
              </div>
            </div>

            {/* ACCOUNT */}
            <div>
              <h3 className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-[#C6A36A]">
                Your account
              </h3>

              <div className="mt-6 flex flex-col gap-4 text-xs text-white/65">
                <Link to="/login" className="transition hover:text-[#C6A36A]">
                  Sign in
                </Link>

                <Link to="/register" className="transition hover:text-[#C6A36A]">
                  Create account
                </Link>

                <Link to="/dashboard" className="transition hover:text-[#C6A36A]">
                  Dashboard
                </Link>
              </div>
            </div>

            {/* CTA */}
            <div>
              <h3 className="font-editorial text-2xl">
                Local expertise,
                <br />
                closer to home.
              </h3>

              <p className="mt-4 text-xs leading-7 text-white/60">
                Explore local professionals and find the right help
                for your home.
              </p>

              <Link
                to="/services"
                className="mt-6 inline-flex items-center gap-3 border-b border-[#C6A36A] pb-2 text-[10px] font-extrabold uppercase tracking-wider text-[#C6A36A] transition hover:text-white"
              >
                Explore services
                <ArrowUpRight size={15} />
              </Link>
            </div>
          </div>

          {/* BOTTOM */}
          <div className="flex flex-col justify-between gap-4 pt-7 text-[10px] tracking-wide text-white/45 sm:flex-row">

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
