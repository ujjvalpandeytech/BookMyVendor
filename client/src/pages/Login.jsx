
import { useState } from "react";
import {
  Link,
  useLocation,
  useNavigate,
} from "react-router-dom";

import { useDispatch, useSelector } from "react-redux";
import { loginUser } from "../features/auth/authSlice";

import {
  ArrowRight,
  ArrowUpRight,
  Eye,
  EyeOff,
  LockKeyhole,
  Mail,
  ShieldCheck,
} from "lucide-react";

export default function Login() {
  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const [showPassword, setShowPassword] = useState(false);

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();

  const { loading, error } = useSelector(
    (state) => state.auth
  );

  const handleSubmit = async (e) => {
    e.preventDefault();

    const result = await dispatch(loginUser(form));

    if (loginUser.fulfilled.match(result)) {
      navigate(
        location.state?.from?.pathname || "/dashboard",
        { replace: true }
      );
    }
  };

  return (
    <main className="min-h-[calc(100vh-76px)] bg-[#F5F1E8]">
      <section className="page-container flex items-center justify-center py-12 md:py-20">

        <div className="grid w-full max-w-5xl overflow-hidden bg-white shadow-[0_20px_70px_rgba(41,75,64,0.08)] lg:grid-cols-2">

          {/* LEFT EDITORIAL PANEL */}
          <div className="relative hidden min-h-[620px] flex-col justify-between overflow-hidden bg-[#3F6B5B] p-12 text-white lg:flex">

            <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full border border-white/10" />
            <div className="absolute -bottom-32 -left-24 h-80 w-80 rounded-full border border-white/10" />

            <div className="relative z-10">
              <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#E7D8BA]">
                BookMyVendor
              </span>

              <h2 className="mt-10 max-w-sm font-editorial text-5xl leading-tight">
                Your local
                <br />
                connections,
                <br />
                made simpler.
              </h2>

              <p className="mt-6 max-w-sm text-sm leading-8 text-white/75">
                Discover trusted local service professionals
                and make your everyday home needs easier
                to manage.
              </p>
            </div>

            <div className="relative z-10 border-t border-white/20 pt-7">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center border border-[#E7D8BA] text-[#E7D8BA]">
                  <ShieldCheck size={21} />
                </div>

                <div>
                  <p className="text-sm font-semibold">
                    A simpler way to book
                  </p>
                  <p className="mt-1 text-xs text-white/60">
                    Your local service marketplace
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT LOGIN FORM */}
          <div className="flex items-center justify-center px-6 py-12 sm:px-12 lg:px-14">

            <div className="w-full max-w-md">

              <div className="mb-9">
                <span className="eyebrow">
                  Welcome back
                </span>

                <h1 className="editorial-heading mt-4 text-4xl md:text-5xl">
                  Sign in to
                  <br />
                  your account.
                </h1>

                <p className="mt-4 text-sm leading-7 text-[#788078]">
                  Enter your details to access your
                  BookMyVendor account.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">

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
                      type="email"
                      required
                      autoComplete="email"
                      value={form.email}
                      onChange={(e) =>
                        setForm({
                          ...form,
                          email: e.target.value,
                        })
                      }
                      className="editorial-input w-full pl-12"
                      placeholder="you@example.com"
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
                      type={showPassword ? "text" : "password"}
                      required
                      autoComplete="current-password"
                      value={form.password}
                      onChange={(e) =>
                        setForm({
                          ...form,
                          password: e.target.value,
                        })
                      }
                      className="editorial-input w-full pl-12 pr-12"
                      placeholder="Enter your password"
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
                </div>

                {/* ERROR MESSAGE */}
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
                  {loading ? "Signing in..." : "Sign in"}

                  {!loading && <ArrowRight size={17} />}
                </button>
              </form>

              {/* REGISTER LINK */}
              <div className="mt-9 border-t border-[#E5E2D9] pt-7 text-center">
                <p className="text-sm text-[#788078]">
                  Don't have an account?
                </p>

                <Link
                  to="/register"
                  className="mt-3 inline-flex items-center gap-2 text-sm font-bold text-[#3F6B5B] transition hover:text-[#C6A36A]"
                >
                  Create your account
                  <ArrowUpRight size={16} />
                </Link>
              </div>

              <p className="mt-8 text-center text-[10px] uppercase tracking-[0.16em] text-[#9A9E97]">
                Local living, elevated.
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
