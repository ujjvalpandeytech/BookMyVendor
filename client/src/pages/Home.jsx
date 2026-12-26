
import { Link } from "react-router-dom";
import {
  ArrowRight,
  ArrowUpRight,
  MapPin,
  ShieldCheck,
  CalendarDays,
  CheckCircle2,
  Zap,
  Wrench,
  Hammer,
  Paintbrush,
  Sparkles,
  Refrigerator,
} from "lucide-react";

const services = [
  {
    title: "Electrical",
    subtitle: "Powering your home, safely.",
    image:
      "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&w=900&q=85",
    icon: Zap,
    number: "01",
  },
  {
    title: "Plumbing",
    subtitle: "Solutions that flow.",
    image:
      "https://images.unsplash.com/photo-1607472586893-edb57bdc0e39?auto=format&fit=crop&w=900&q=85",
    icon: Wrench,
    number: "02",
  },
  {
    title: "Carpentry",
    subtitle: "Crafted with care.",
    image:
      "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=900&q=85",
    icon: Hammer,
    number: "03",
  },
  {
    title: "Painting",
    subtitle: "A fresh perspective.",
    image:
      "https://images.unsplash.com/photo-1562259949-e8e7689d7828?auto=format&fit=crop&w=900&q=85",
    icon: Paintbrush,
    number: "04",
  },
  {
    title: "Home cleaning",
    subtitle: "A little more room to breathe.",
    image:
      "https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=900&q=85",
    icon: Sparkles,
    number: "05",
  },
  {
    title: "Appliance repair",
    subtitle: "Everyday things, working better.",
    image:
      "https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&w=900&q=85",
    icon: Refrigerator,
    number: "06",
  },
];

const process = [
  {
    number: "01",
    title: "Explore",
    description:
      "Discover services and professionals available for your needs.",
  },
  {
    number: "02",
    title: "Request",
    description:
      "Choose a service, schedule a visit and share your address.",
  },
  {
    number: "03",
    title: "Relax",
    description:
      "Follow your booking as the professional accepts and completes it.",
  },
];

export default function Home() {
  return (
    <div className="bg-[#F5F1E8]">

      {/* HERO */}
      <section className="relative min-h-[680px] overflow-hidden bg-[#173F35] lg:min-h-[760px]">

        <img
          src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=2200&q=90"
          alt="Beautiful contemporary home interior"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />

        <div className="absolute inset-0 bg-gradient-to-r from-[#102F28]/95 via-[#173F35]/75 to-[#173F35]/20" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#102F28]/55 via-transparent to-transparent" />

        <div className="page-container relative flex min-h-[680px] items-center py-20 lg:min-h-[760px]">

          <div className="max-w-[760px]">

            <div className="mb-8 flex items-center gap-3">
              <span className="h-px w-10 bg-[#C6A36A]" />
              <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#E7D8BA]">
                Local expertise · Thoughtfully connected
              </span>
            </div>

            <h1 className="font-editorial text-5xl font-medium leading-[1.12] tracking-[-0.04em] text-white sm:text-6xl md:text-7xl lg:text-[82px]">
              Better homes
              <br />
              begin with
              <br />
              <span className="italic text-[#D8BD8A]">
                the right people.
              </span>
            </h1>

            <p className="mt-8 max-w-[460px] text-sm leading-8 text-white/80 sm:text-base">
              Discover skilled local professionals for the everyday
              details and important improvements that make a house
              feel like home.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">

              <Link to="/services" className="btn-editorial">
                Discover services
                <ArrowUpRight size={16} />
              </Link>

              <Link
                to="/register"
                className="btn-outline"
              >
                Become a professional
              </Link>
            </div>

            <div className="mt-16 flex flex-wrap items-center gap-x-8 gap-y-4 border-t border-white/20 pt-6">

              <div className="flex items-center gap-2 text-xs text-white/80">
                <MapPin size={15} className="text-[#C6A36A]" />
                Rewa, Madhya Pradesh
              </div>

              <div className="flex items-center gap-2 text-xs text-white/80">
                <ShieldCheck size={15} className="text-[#C6A36A]" />
                Approval-based vendors
              </div>

              <div className="flex items-center gap-2 text-xs text-white/80">
                <CalendarDays size={15} className="text-[#C6A36A]" />
                Convenient booking
              </div>
            </div>
          </div>
        </div>

        <div className="absolute bottom-0 right-8 hidden h-24 w-px bg-[#C6A36A]/70 lg:block" />
      </section>

      {/* INTRODUCTION */}
      <section className="editorial-section bg-[#F5F1E8]">
        <div className="page-container grid items-center gap-12 lg:grid-cols-[0.75fr_1.25fr]">

          <div>
            <span className="eyebrow">A more thoughtful way to book</span>

            <h2 className="editorial-heading mt-6 text-4xl sm:text-5xl">
              Your neighbourhood has the expertise.
              <span className="italic text-[#A98750]">
                {" "}We'll help you find it.
              </span>
            </h2>
          </div>

          <div className="lg:pl-16">
            <div className="section-rule mb-7" />

            <p className="max-w-xl text-sm leading-8 text-[#68776F]">
              Finding dependable help for your home shouldn't be
              complicated. BookMyVendor brings customers and local
              service professionals together through a simple,
              organised booking experience.
            </p>

            <Link
              to="/services"
              className="mt-7 inline-flex items-center gap-3 border-b border-[#C6A36A] pb-2 text-xs font-extrabold uppercase tracking-[0.12em] text-[#173F35] transition hover:text-[#A98750]"
            >
              Explore the marketplace
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="bg-white py-20 sm:py-24">
        <div className="page-container">

          <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">

            <div>
              <span className="eyebrow">Our services</span>

              <h2 className="editorial-heading mt-5 max-w-xl text-4xl sm:text-5xl">
                Consider the little things, taken care of.
              </h2>
            </div>

            <Link
              to="/services"
              className="inline-flex items-center gap-3 border-b border-[#C6A36A] pb-2 text-xs font-extrabold uppercase tracking-wider text-[#173F35] hover:text-[#A98750]"
            >
              All services
              <ArrowUpRight size={16} />
            </Link>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">

            {services.map((service) => {
              const Icon = service.icon;

              return (
                <Link
                  key={service.number}
                  to="/services"
                  className="group block"
                >
                  <div className="service-editorial-card image-reveal relative h-[300px] sm:h-[330px]">

                    <img
                      src={service.image}
                      alt={`${service.title} service`}
                      loading="lazy"
                    />

                    <div className="absolute left-5 top-5 z-10 flex h-9 w-9 items-center justify-center border border-white/50 bg-[#173F35]/40 text-white backdrop-blur">
                      <Icon size={17} />
                    </div>

                    <div className="absolute bottom-0 left-0 right-0 z-10 p-6">

                      <div className="mb-3 flex items-center justify-between">
                        <span className="text-[10px] font-bold tracking-[0.2em] text-[#E7D8BA]">
                          SERVICE {service.number}
                        </span>

                        <ArrowUpRight
                          size={18}
                          className="text-[#E7D8BA] transition group-hover:-translate-y-1 group-hover:translate-x-1"
                        />
                      </div>

                      <h3 className="font-editorial text-3xl text-white">
                        {service.title}
                      </h3>

                      <p className="mt-2 text-xs text-white/75">
                        {service.subtitle}
                      </p>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section className="editorial-section bg-[#EAE4D7]">
        <div className="page-container">

          <div className="max-w-2xl">
            <span className="eyebrow">The experience</span>

            <h2 className="editorial-heading mt-5 text-4xl sm:text-5xl">
              Three simple steps.
              <span className="italic text-[#A98750]">
                {" "}One less thing to worry about.
              </span>
            </h2>
          </div>

          <div className="mt-14 grid gap-0 md:grid-cols-3">

            {process.map((step, index) => (
              <div
                key={step.number}
                className={`border-t border-[#C8BEAB] py-8 md:pr-9 ${
                  index > 0 ? "md:border-l md:pl-9" : ""
                }`}
              >
                <span className="font-editorial text-5xl text-[#B99A63]">
                  {step.number}
                </span>

                <h3 className="font-editorial mt-7 text-2xl text-[#173F35]">
                  {step.title}
                </h3>

                <p className="mt-4 max-w-xs text-sm leading-7 text-[#68776F]">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TRUST */}
      <section className="bg-[#173F35] text-white">
        <div className="page-container grid items-center gap-12 py-20 lg:grid-cols-2 lg:py-24">

          <div>
            <span className="eyebrow">
              Confidence in every connection
            </span>

            <h2 className="font-editorial mt-6 text-4xl leading-tight sm:text-5xl">
              Local service.
              <br />
              <span className="italic text-[#D8BD8A]">
                A considered experience.
              </span>
            </h2>

            <p className="mt-6 max-w-lg text-sm leading-8 text-white/70">
              Our platform is designed to help customers discover
              approved vendors, submit booking requests and follow
              their service journey.
            </p>

            <Link
              to="/services"
              className="btn-editorial mt-8"
            >
              Find your professional
              <ArrowRight size={16} />
            </Link>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">

            <div className="border border-white/15 p-7">
              <ShieldCheck className="text-[#C6A36A]" size={28} />

              <h3 className="font-editorial mt-6 text-2xl">
                Vendor review
              </h3>

              <p className="mt-3 text-xs leading-7 text-white/65">
                Vendor profiles are subject to admin approval before
                their services are listed publicly.
              </p>
            </div>

            <div className="mt-0 border border-white/15 p-7 sm:mt-12">
              <CalendarDays className="text-[#C6A36A]" size={28} />

              <h3 className="font-editorial mt-6 text-2xl">
                Clear booking
              </h3>

              <p className="mt-3 text-xs leading-7 text-white/65">
                Follow booking requests through pending, accepted
                and completed stages.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* VENDOR CALL TO ACTION */}
      <section className="editorial-section bg-[#F5F1E8]">
        <div className="page-container">

          <div className="grid overflow-hidden bg-[#EAE4D7] lg:grid-cols-2">

            <div className="flex flex-col justify-center px-7 py-12 sm:px-12 lg:px-16 lg:py-16">

              <span className="eyebrow">For local professionals</span>

              <h2 className="editorial-heading mt-6 text-4xl sm:text-5xl">
                Your craft deserves to be discovered.
              </h2>

              <p className="mt-6 text-sm leading-8 text-[#68776F]">
                Bring your local business online. Create a vendor
                profile, showcase your services and receive booking
                requests through BookMyVendor.
              </p>

              <div>
                <Link
                  to="/register"
                  className="btn-editorial mt-8"
                >
                  Join as a vendor
                  <ArrowUpRight size={16} />
                </Link>
              </div>
            </div>

            <div className="relative min-h-[360px] lg:min-h-[520px]">
              <img
                src="https://images.unsplash.com/photo-1620626011761-996317b8d101?auto=format&fit=crop&w=1200&q=85"
                alt="Craftsmanship and elegant home interior"
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover"
              />

              <div className="absolute inset-0 bg-[#173F35]/10" />

              <div className="absolute bottom-6 left-6 right-6 bg-[#173F35]/90 p-6 text-white backdrop-blur-sm">
                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#C6A36A]">
                  BookMyVendor
                </p>

                <p className="font-editorial mt-2 text-2xl">
                  Made for the people who make homes better.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="border-t border-[#E1D9C9] bg-white py-16">
        <div className="page-container flex flex-col items-start justify-between gap-7 sm:flex-row sm:items-center">

          <div>
            <span className="eyebrow">A better home starts here</span>

            <h2 className="font-editorial mt-4 text-3xl text-[#173F35] sm:text-4xl">
              Find the expertise you need.
            </h2>
          </div>

          <Link to="/services" className="btn-editorial">
            Explore BookMyVendor
            <ArrowRight size={16} />
          </Link>
        </div>
      </section>

    </div>
  );
}
