
import { Link } from "react-router-dom";
import { Search, ShieldCheck, Clock, Star } from "lucide-react";

const features = [
  {
    icon: ShieldCheck,
    title: "Verified Professionals",
    description: "Find approved local service providers.",
  },
  {
    icon: Clock,
    title: "Easy Booking",
    description: "Request services at a convenient time.",
  },
  {
    icon: Star,
    title: "Quality Services",
    description: "Discover professionals for everyday needs.",
  },
];

export default function Home() {
  return (
    <div className="space-y-16">
      <section className="grid items-center gap-10 rounded-3xl bg-blue-700 px-8 py-16 text-white md:grid-cols-2 md:px-14">
        <div>
          <p className="mb-4 font-semibold text-blue-200">
            LOCAL SERVICES, MADE SIMPLE
          </p>
          <h1 className="text-4xl font-extrabold leading-tight md:text-5xl">
            Find trusted professionals near you.
          </h1>
          <p className="mt-5 max-w-lg text-blue-100">
            Book electricians, plumbers, carpenters and other local
            professionals from one platform.
          </p>
          <Link
            to="/services"
            className="mt-8 inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3 font-bold text-blue-700 hover:bg-blue-50"
          >
            <Search size={18} /> Explore Services
          </Link>
        </div>

        <div className="rounded-2xl bg-white/10 p-8">
          <p className="text-sm font-semibold text-blue-100">
            BOOKMYVENDOR
          </p>
          <h2 className="mt-3 text-3xl font-bold">
            Your local service partner.
          </h2>
          <p className="mt-4 text-blue-100">
            Simple discovery. Convenient booking. Better local connections.
          </p>
        </div>
      </section>

      <section>
        <h2 className="text-center text-3xl font-bold">
          Why choose BookMyVendor?
        </h2>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {features.map(({ icon: Icon, title, description }) => (
            <div key={title} className="rounded-2xl border bg-white p-7 shadow-sm">
              <Icon className="text-blue-600" size={30} />
              <h3 className="mt-4 text-xl font-bold">{title}</h3>
              <p className="mt-2 text-slate-600">{description}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}