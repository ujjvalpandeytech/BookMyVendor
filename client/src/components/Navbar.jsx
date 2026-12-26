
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
  ];

  const linkClass = ({ isActive }) =>
    `px-3 py-2 text-[11px] font-bold uppercase tracking-[0.12em] transition ${
      isActive
        ? "text-[#C6A36A]"
        : "text-[#D8DED8] hover:text-[#C6A36A]"
    }`;

  const closeMenu = () => setMenuOpen(false);

  const handleLogout = async () => {
    await dispatch(logoutUser());
    closeMenu();
    navigate("/login");
  };

  return (
    <header className="relative z-50 bg-[#173F35] text-white">
      <div className="page-container">

        <div className="flex min-h-[82px] items-center justify-between gap-5">

          {/* Brand */}
          <Link
            to="/"
            onClick={closeMenu}
            className="flex items-center gap-3"
          >
            <div className="flex h-10 w-10 items-center justify-center border border-[#C6A36A]/70 font-editorial text-2xl text-[#C6A36A]">
              B
            </div>

            <div>
              <p className="font-editorial text-[21px] tracking-tight text-white">
                BookMyVendor
              </p>
              <p className="mt-0.5 text-[8px] font-bold uppercase tracking-[0.23em] text-[#C6A36A]">
                Local living, elevated
              </p>
            </div>
          </Link>

          {/* Desktop links */}
          <nav className="hidden items-center gap-5 md:flex">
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

          {/* Desktop actions */}
          <div className="hidden items-center gap-5 md:flex">

            <div className="flex items-center gap-2 text-[10px] uppercase tracking-wider text-[#D8DED8]">
              <MapPin size={13} className="text-[#C6A36A]" />
              Rewa, MP
            </div>

            <span className="h-7 w-px bg-white/20" />

            {user ? (
              <>
                <Link
                  to="/dashboard"
                  className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-wider text-white hover:text-[#C6A36A]"
                >
                  <LayoutDashboard size={15} />
                  Dashboard
                </Link>

                <button
                  onClick={handleLogout}
                  title="Logout"
                  aria-label="Logout"
                  className="text-white/70 transition hover:text-[#C6A36A]"
                >
                  <LogOut size={17} />
                </button>
              </>
            ) : (
              <>
                <Link
                  to="/login"
                  className="text-[11px] font-bold uppercase tracking-wider text-white hover:text-[#C6A36A]"
                >
                  Sign in
                </Link>

                <Link
                  to="/register"
                  className="flex items-center gap-2 bg-[#C6A36A] px-5 py-3 text-[10px] font-extrabold uppercase tracking-wider text-[#173F35] transition hover:bg-[#E7D8BA]"
                >
                  Get started
                  <ArrowUpRight size={15} />
                </Link>
              </>
            )}
          </div>

          {/* Mobile menu toggle */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="border border-white/20 p-2.5 text-white md:hidden"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X size={21} /> : <Menu size={21} />}
          </button>
        </div>

        {/* Mobile menu */}
        {menuOpen && (
          <div className="border-t border-white/15 pb-5 pt-4 md:hidden">

            <nav className="flex flex-col gap-2">
              {navLinks.map((link) => (
                <NavLink
                  key={link.path}
                  to={link.path}
                  onClick={closeMenu}
                  className={linkClass}
                >
                  {link.name}
                </NavLink>
              ))}

              {user ? (
                <>
                  <Link
                    to="/dashboard"
                    onClick={closeMenu}
                    className="px-3 py-3 text-xs font-bold uppercase tracking-wider text-white"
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
                    className="border border-white/30 py-3 text-center text-xs font-bold uppercase"
                  >
                    Login
                  </Link>

                  <Link
                    to="/register"
                    onClick={closeMenu}
                    className="bg-[#C6A36A] py-3 text-center text-xs font-bold uppercase text-[#173F35]"
                  >
                    Register
                  </Link>
                </div>
              )}
            </nav>

            <div className="mt-5 flex items-center gap-2 px-3 text-[10px] uppercase tracking-wider text-[#D8DED8]">
              <MapPin size={14} className="text-[#C6A36A]" />
              Rewa, Madhya Pradesh
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
