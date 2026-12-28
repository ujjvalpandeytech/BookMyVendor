
import { useState } from "react";
import {
  Menu,
  X,
  ArrowUpRight,
  MapPin,
  LayoutDashboard,
  LogOut,
} from "lucide-react";

import {
  Link,
  NavLink,
  useNavigate,
} from "react-router-dom";

import { useDispatch, useSelector } from "react-redux";
import { logoutUser } from "../features/auth/authSlice";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const { user } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Services", path: "/services" },
    { name: "Vendors", path: "/vendors" },
    { name: "Contact", path: "/contact" },
  ];

  const linkClass = ({ isActive }) =>
    `relative px-3 py-2 text-[11px] font-bold uppercase tracking-[0.12em] transition-colors duration-200 ${
      isActive
        ? "text-[#E7D8BA]"
        : "text-white/80 hover:text-[#E7D8BA]"
    }`;

  const closeMenu = () => setMenuOpen(false);

  const handleLogout = async () => {
    try {
      await dispatch(logoutUser());
    } finally {
      closeMenu();
      navigate("/login");
    }
  };

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#3F6B5B] text-white shadow-sm">
      <div className="page-container">
        <div className="flex min-h-[76px] items-center justify-between gap-5">

          {/* BRAND */}
          <Link
            to="/"
            onClick={closeMenu}
            className="flex shrink-0 items-center gap-3"
          >
            <div className="flex h-10 w-10 items-center justify-center border border-[#E7D8BA] font-editorial text-2xl text-[#E7D8BA]">
              B
            </div>

            <div>
              <p className="font-editorial text-[21px] tracking-tight text-white">
                BookMyVendor
              </p>

              <p className="mt-0.5 text-[8px] font-bold uppercase tracking-[0.23em] text-[#E7D8BA]">
                Local living, elevated
              </p>
            </div>
          </Link>

          {/* DESKTOP NAVIGATION */}
          <nav className="hidden items-center gap-3 lg:flex">
            {navLinks.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                className={linkClass}
              >
                {link.name}
              </NavLink>
            ))}
          </nav>

          {/* DESKTOP ACTIONS */}
          <div className="hidden items-center gap-5 lg:flex">
            <div className="flex items-center gap-2 text-[10px] uppercase tracking-wider text-white/75">
              <MapPin size={13} className="text-[#E7D8BA]" />
              Rewa, MP
            </div>

            <span className="h-7 w-px bg-white/20" />

            {user ? (
              <>
                <Link
                  to="/dashboard"
                  className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-wider text-white transition hover:text-[#E7D8BA]"
                >
                  <LayoutDashboard size={15} />
                  Dashboard
                </Link>

                <button
                  onClick={handleLogout}
                  title="Logout"
                  aria-label="Logout"
                  className="text-white/75 transition hover:text-[#E7D8BA]"
                >
                  <LogOut size={17} />
                </button>
              </>
            ) : (
              <>
                <Link
                  to="/login"
                  className="text-[11px] font-bold uppercase tracking-wider text-white transition hover:text-[#E7D8BA]"
                >
                  Sign in
                </Link>

                <Link
                  to="/register"
                  className="flex items-center gap-2 bg-[#E7D8BA] px-5 py-3 text-[10px] font-extrabold uppercase tracking-wider text-[#294B40] transition hover:bg-white"
                >
                  Get started
                  <ArrowUpRight size={15} />
                </Link>
              </>
            )}
          </div>

          {/* MOBILE MENU BUTTON */}
          <button
            onClick={() => setMenuOpen((previous) => !previous)}
            className="border border-white/30 p-2.5 text-white transition hover:bg-white/10 lg:hidden"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X size={21} /> : <Menu size={21} />}
          </button>
        </div>

        {/* MOBILE NAVIGATION */}
        {menuOpen && (
          <div className="border-t border-white/15 pb-5 pt-4 lg:hidden">
            <nav className="flex flex-col gap-2">
              {navLinks.map((link) => (
                <NavLink
                  key={link.path}
                  to={link.path}
                  onClick={closeMenu}
                  className={({ isActive }) =>
                    `px-3 py-3 text-xs font-bold uppercase tracking-wider transition ${
                      isActive
                        ? "bg-white/10 text-[#E7D8BA]"
                        : "text-white/85 hover:bg-white/5 hover:text-[#E7D8BA]"
                    }`
                  }
                >
                  {link.name}
                </NavLink>
              ))}

              {user ? (
                <>
                  <Link
                    to="/dashboard"
                    onClick={closeMenu}
                    className="px-3 py-3 text-xs font-bold uppercase tracking-wider text-white hover:text-[#E7D8BA]"
                  >
                    Dashboard
                  </Link>

                  <button
                    onClick={handleLogout}
                    className="flex items-center gap-2 px-3 py-3 text-left text-xs font-bold uppercase tracking-wider text-[#E7D8BA]"
                  >
                    <LogOut size={16} />
                    Logout
                  </button>
                </>
              ) : (
                <div className="mt-3 grid grid-cols-2 gap-3">
                  <Link
                    to="/login"
                    onClick={closeMenu}
                    className="border border-white/40 py-3 text-center text-xs font-bold uppercase text-white transition hover:bg-white/10"
                  >
                    Login
                  </Link>

                  <Link
                    to="/register"
                    onClick={closeMenu}
                    className="bg-[#E7D8BA] py-3 text-center text-xs font-bold uppercase text-[#294B40] transition hover:bg-white"
                  >
                    Register
                  </Link>
                </div>
              )}
            </nav>

            <div className="mt-5 flex items-center gap-2 px-3 text-[10px] uppercase tracking-wider text-white/70">
              <MapPin size={14} className="text-[#E7D8BA]" />
              Rewa, Madhya Pradesh
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
