
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { registerUser } from "../features/auth/authSlice";

import {
  ArrowRight,
  ArrowUpRight,
  UserRound,
  Mail,
  Phone,
  LockKeyhole,
  Eye,
  EyeOff,
  BriefcaseBusiness,
  House,
  ShieldCheck,
} from "lucide-react";

export default function Register() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    role: "customer",
  });

  const [showPassword, setShowPassword] = useState(false);

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { loading, error } = useSelector(
    (state) => state.auth
  );

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const result = await dispatch(registerUser(form));

    if (registerUser.fulfilled.match(result)) {
      navigate("/dashboard", { replace: true });
    }
  };

  const inputClass =
    "editorial-input w-full pl-12";

  return (
    <main className="min-h-[calc(100vh-76px)] bg-[#F5F1E8]">
      <section className="page-container flex items-center justify-center py-12 md:py-20">

        <div className="grid w-full max-w-5xl overflow-hidden bg-white shadow-[0_20px_70px_rgba(41,75,64,0.08)] lg:grid-cols-2">

          {/* LEFT EDITORIAL PANEL */}
          <div className="relative hidden min-h-[720px] flex-col justify-between overflow-hidden bg-[#3F6B5B] p-12 text-white lg:flex">

            <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full border border-white/10" />
            <div className="absolute -bottom-32 -left-24 h-80 w-80 rounded-full border border-white/10" />

            <div className="relative z-10">
              <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#E7D8BA]">
                BookMyVendor
              </span>

              <h2 className="mt-10 max-w-sm font-editorial text-5xl leading-tight">
                Good services
                <br />
                start with
                <br />
                good connections.
              </h2>

              <p className="mt-6 max-w-sm text-sm leading-8 text-white/75">
                Join a growing local service marketplace.
                Find professionals for your home or
                share your expertise with customers.
              </p>
            </div>

            <div className="relative z-10 space-y-5 border-t border-white/20 pt-7">

              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center border border-[#E7D8BA] text-[#E7D8BA]">
                  <House size={20} />
                </div>

                <div>
                  <p className="text-sm font-semibold">
                    For customers
                  </p>
                  <p className="mt-1 text-xs text-white/60">
                    Discover local professionals.
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center border border-[#E7D8BA] text-[#E7D8BA]">
                  <BriefcaseBusiness size={20} />
                </div>

                <div>
                  <p className="text-sm font-semibold">
                    For professionals
                  </p>
                  <p className="mt-1 text-xs text-white/60">
                    Grow your local business.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT REGISTRATION FORM */}
          <div className="flex items-center justify-center px-6 py-12 sm:px-12 lg:px-14">

            <div className="w-full max-w-md">

              <div className="mb-8">
                <span className="eyebrow">
                  Get started today
                </span>

                <h1 className="editorial-heading mt-4 text-4xl md:text-5xl">
                  Create your
                  <br />
                  account.
                </h1>

                <p className="mt-4 text-sm leading-7 text-[#788078]">
                  Join BookMyVendor and make local
                  service booking simpler.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-5">

                {/* FULL NAME */}
                <div>
                  <label
                    htmlFor="name"
                    className="mb-2 block text-xs font-bold uppercase tracking-wider text-[#294B40]"
                  >
                    Full name
                  </label>

                  <div className="relative">
                    <UserRound
                      size={18}
                      className="absolute left-4 top-1/2 -translate-y-1/2 text-[#719181]"
                    />

                    <input
                      id="name"
                      name="name"
                      type="text"
                      required
                      minLength={2}
                      maxLength={80}
                      autoComplete="name"
                      value={form.name}
                      onChange={handleChange}
                      className={inputClass}
                      placeholder="Enter your full name"
                    />
                  </div>
                </div>

                {/* EMAIL */}
                <div>
                  <label
                    htmlFor="email"
                    className="mb-2 block text-xs font-bold uppercase tracking-wider text-[#294B40]"
                  >
                    Email address
                  </label>

                  <div className="relative">
                    <Mail
                      size={18}
                      className="absolute left-4 top-1/2 -translate-y-1/2 text-[#719181]"
                    />

                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      autoComplete="email"
                      value={form.email}
                      onChange={handleChange}
                      className={inputClass}
                      placeholder="you@example.com"
                    />
                  </div>
                </div>

                {/* PHONE */}
                <div>
                  <label
                    htmlFor="phone"
                    className="mb-2 block text-xs font-bold uppercase tracking-wider text-[#294B40]"
                  >
                    Phone number
                  </label>

                  <div className="relative">
                    <Phone
                      size={18}
                      className="absolute left-4 top-1/2 -translate-y-1/2 text-[#719181]"
                    />

                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      autoComplete="tel"
                      value={form.phone}
                      onChange={handleChange}
                      className={inputClass}
                      placeholder="Enter your phone number"
                    />
                  </div>
                </div>

                {/* PASSWORD */}
                <div>
                  <label
                    htmlFor="password"
                    className="mb-2 block text-xs font-bold uppercase tracking-wider text-[#294B40]"
                  >
                    Password
                  </label>

                  <div className="relative">
                    <LockKeyhole
                      size={18}
                      className="absolute left-4 top-1/2 -translate-y-1/2 text-[#719181]"
                    />

                    <input
                      id="password"
                      name="password"
                      type={showPassword ? "text" : "password"}
                      required
                      minLength={8}
                      autoComplete="new-password"
                      value={form.password}
                      onChange={handleChange}
                      className={`${inputClass} pr-12`}
                      placeholder="Create a password"
                    />

                    <button
                      type="button"
                      onClick={() =>
                        setShowPassword((previous) => !previous)
                      }
                      aria-label={
                        showPassword
                          ? "Hide password"
                          : "Show password"
                      }
                      className="absolute right-4 top-1/2 -translate-y-1/2 text-[#788078] transition hover:text-[#294B40]"
                    >
                      {showPassword ? (
                        <EyeOff size={18} />
                      ) : (
                        <Eye size={18} />
                      )}
                    </button>
                  </div>

                  <p className="mt-2 text-[11px] text-[#9A9E97]">
                    Use at least 8 characters.
                  </p>
                </div>

                {/* ACCOUNT TYPE */}
                <div>
                  <label className="mb-3 block text-xs font-bold uppercase tracking-wider text-[#294B40]">
                    I want to join as
                  </label>

                  <div className="grid grid-cols-2 gap-3">

                    <button
                      type="button"
                      onClick={() =>
                        setForm((previous) => ({
                          ...previous,
                          role: "customer",
                        }))
                      }
                      className={`flex flex-col items-center gap-2 border p-4 text-center transition ${
                        form.role === "customer"
                          ? "border-[#3F6B5B] bg-[#E5EEE8] text-[#294B40]"
                          : "border-[#E5E2D9] text-[#788078] hover:border-[#719181]"
                      }`}
                    >
                      <House size={21} />

                      <span className="text-xs font-bold">
                        Customer
                      </span>

                      <span className="text-[10px]">
                        Book services
                      </span>
                    </button>

                    <button
                      type="button"
                      onClick={() =>
                        setForm((previous) => ({
                          ...previous,
                          role: "vendor",
                        }))
                      }
                      className={`flex flex-col items-center gap-2 border p-4 text-center transition ${
                        form.role === "vendor"
                          ? "border-[#3F6B5B] bg-[#E5EEE8] text-[#294B40]"
                          : "border-[#E5E2D9] text-[#788078] hover:border-[#719181]"
                      }`}
                    >
                      <BriefcaseBusiness size={21} />

                      <span className="text-xs font-bold">
                        Vendor
                      </span>

                      <span className="text-[10px]">
                        Offer services
                      </span>
                    </button>

                  </div>
                </div>

                {/* ERROR */}
                {error && (
                  <div
                    role="alert"
                    className="border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
                  >
                    {error}
                  </div>
                )}

                {/* SUBMIT */}
                <button
                  type="submit"
                  disabled={loading}
                  className="btn-editorial flex w-full items-center justify-center gap-3 py-4 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {loading
                    ? "Creating account..."
                    : "Create account"}

                  {!loading && <ArrowRight size={17} />}
                </button>

              </form>

              {/* LOGIN LINK */}
              <div className="mt-8 border-t border-[#E5E2D9] pt-6 text-center">
                <p className="text-sm text-[#788078]">
                  Already have an account?
                </p>

                <Link
                  to="/login"
                  className="mt-3 inline-flex items-center gap-2 text-sm font-bold text-[#3F6B5B] transition hover:text-[#C6A36A]"
                >
                  Sign in
                  <ArrowUpRight size={16} />
                </Link>
              </div>

              <p className="mt-7 text-center text-[10px] uppercase tracking-[0.16em] text-[#9A9E97]">
                Local living, elevated.
              </p>

            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
