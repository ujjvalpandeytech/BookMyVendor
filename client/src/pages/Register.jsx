
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { registerUser } from "../features/auth/authSlice";

export default function Register() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    role: "customer",
  });

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { loading, error } = useSelector((state) => state.auth);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const result = await dispatch(registerUser(form));

    if (registerUser.fulfilled.match(result)) {
      navigate("/dashboard");
    }
  };

  return (
    <div className="mx-auto max-w-md rounded-2xl border bg-white p-8 shadow-sm">
      <h1 className="text-3xl font-bold">Create account</h1>
      <p className="mt-2 text-slate-500">
        Join BookMyVendor today.
      </p>

      <form onSubmit={handleSubmit} className="mt-8 space-y-4">
        {[
          ["name", "Full name", "text"],
          ["email", "Email address", "email"],
          ["phone", "Phone number", "tel"],
          ["password", "Password", "password"],
        ].map(([field, label, type]) => (
          <div key={field}>
            <label className="mb-2 block text-sm font-semibold">
              {label}
            </label>
            <input
              type={type}
              required
              value={form[field]}
              onChange={(e) =>
                setForm({ ...form, [field]: e.target.value })
              }
              className="w-full rounded-xl border px-4 py-3 outline-none focus:border-blue-500"
            />
          </div>
        ))}

        <div>
          <label className="mb-2 block text-sm font-semibold">
            Register as
          </label>
          <select
            value={form.role}
            onChange={(e) =>
              setForm({ ...form, role: e.target.value })
            }
            className="w-full rounded-xl border px-4 py-3"
          >
            <option value="customer">Customer</option>
            <option value="vendor">Vendor</option>
          </select>
        </div>

        {error && <p className="text-sm text-red-600">{error}</p>}

        <button
          disabled={loading}
          className="w-full rounded-xl bg-blue-600 py-3 font-bold text-white hover:bg-blue-700 disabled:opacity-50"
        >
          {loading ? "Creating account..." : "Create account"}
        </button>
      </form>

      <p className="mt-6 text-center text-sm text-slate-600">
        Already registered?{" "}
        <Link to="/login" className="font-semibold text-blue-600">
          Login
        </Link>
      </p>
    </div>
  );
}