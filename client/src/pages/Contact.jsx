
import { useState } from "react";
import {
  ArrowUpRight,
  Mail,
  Phone,
  MapPin,
  Clock3,
  Send,
  MessageCircle,
  Headphones,
} from "lucide-react";

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));

    setSubmitted(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Frontend-only demonstration.
    setSubmitted(true);

    setForm({
      name: "",
      email: "",
      subject: "",
      message: "",
    });
  };

  return (
    <main className="min-h-screen bg-[#F5F1E8]">

      {/* HERO */}
      <section className="relative overflow-hidden bg-[#3F6B5B] text-white">
        <div className="absolute -right-24 -top-32 h-96 w-96 rounded-full border border-white/10" />
        <div className="absolute -bottom-40 left-1/3 h-96 w-96 rounded-full border border-white/10" />

        <div className="page-container relative z-10 py-20 md:py-28">
          <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#E7D8BA]">
            Get in touch
          </span>

          <h1 className="mt-5 max-w-3xl font-editorial text-5xl leading-tight md:text-7xl">
            We'd love to
            <br />
            hear from you.
          </h1>

          <p className="mt-6 max-w-xl text-sm leading-8 text-white/75 md:text-base">
            Have a question, suggestion or need assistance?
            Our team is here to help make your BookMyVendor
            experience better.
          </p>
        </div>
      </section>

      {/* CONTACT CONTENT */}
      <section className="page-container py-16 md:py-24">
        <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr]">

          {/* LEFT INFORMATION */}
          <div>
            <span className="eyebrow">
              Contact information
            </span>

            <h2 className="editorial-heading mt-4 text-4xl md:text-5xl">
              Let's start a
              <br />
              conversation.
            </h2>

            <p className="mt-5 max-w-md text-sm leading-8 text-[#788078]">
              Whether you're a customer looking for assistance
              or a professional interested in joining our
              platform, we'd be happy to hear from you.
            </p>

            <div className="mt-10 space-y-5">

              {/* EMAIL */}
              <div className="flex items-start gap-4 border-b border-[#E5E2D9] pb-5">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center bg-[#E5EEE8] text-[#3F6B5B]">
                  <Mail size={20} />
                </div>

                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#294B40]">
                    Email us
                  </p>

                  <p className="mt-2 text-sm text-[#788078]">
                    Contact our support team through email.
                  </p>

                  <span className="mt-2 inline-block text-sm font-semibold text-[#3F6B5B]">
                    Email address to be configured
                  </span>
                </div>
              </div>

              {/* PHONE */}
              <div className="flex items-start gap-4 border-b border-[#E5E2D9] pb-5">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center bg-[#E5EEE8] text-[#3F6B5B]">
                  <Phone size={20} />
                </div>

                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#294B40]">
                    Call us
                  </p>

                  <p className="mt-2 text-sm text-[#788078]">
                    Phone support details will be announced soon.
                  </p>
                </div>
              </div>

              {/* LOCATION */}
              <div className="flex items-start gap-4 border-b border-[#E5E2D9] pb-5">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center bg-[#E5EEE8] text-[#3F6B5B]">
                  <MapPin size={20} />
                </div>

                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#294B40]">
                    Our location
                  </p>

                  <p className="mt-2 text-sm text-[#788078]">
                    Rewa, Madhya Pradesh, India
                  </p>
                </div>
              </div>

              {/* SUPPORT HOURS */}
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center bg-[#E5EEE8] text-[#3F6B5B]">
                  <Clock3 size={20} />
                </div>

                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#294B40]">
                    Support hours
                  </p>

                  <p className="mt-2 text-sm text-[#788078]">
                    Support timings will be announced soon.
                  </p>
                </div>
              </div>

            </div>

            {/* SUPPORT CARD */}
            <div className="mt-10 bg-[#294B40] p-6 text-white">
              <div className="flex items-center gap-3">
                <Headphones size={23} className="text-[#E7D8BA]" />

                <h3 className="font-editorial text-2xl">
                  We're here to help.
                </h3>
              </div>

              <p className="mt-3 text-sm leading-7 text-white/65">
                Your experience matters. Share your questions
                and feedback with BookMyVendor.
              </p>
            </div>
          </div>

          {/* RIGHT FORM */}
          <div className="bg-white p-6 shadow-sm sm:p-10 md:p-12">
            <span className="eyebrow">
              Send us a message
            </span>

            <h2 className="mt-4 font-editorial text-3xl text-[#294B40] md:text-4xl">
              How can we help you?
            </h2>

            <p className="mt-3 text-sm leading-7 text-[#788078]">
              Fill out the form below. All fields are required.
            </p>

            <form
              onSubmit={handleSubmit}
              className="mt-9 space-y-6"
            >

              {/* NAME AND EMAIL */}
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-2 block text-xs font-bold uppercase tracking-wider text-[#294B40]"
                  >
                    Your name
                  </label>

                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    minLength={2}
                    maxLength={80}
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Enter your name"
                    className="editorial-input w-full"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-2 block text-xs font-bold uppercase tracking-wider text-[#294B40]"
                  >
                    Email address
                  </label>

                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    value={form.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    className="editorial-input w-full"
                  />
                </div>
              </div>

              {/* SUBJECT */}
              <div>
                <label
                  htmlFor="contact-subject"
                  className="mb-2 block text-xs font-bold uppercase tracking-wider text-[#294B40]"
                >
                  Subject
                </label>

                <select
                  id="contact-subject"
                  name="subject"
                  required
                  value={form.subject}
                  onChange={handleChange}
                  className="editorial-input w-full"
                >
                  <option value="" disabled>
                    Select a subject
                  </option>
                  <option value="General enquiry">
                    General enquiry
                  </option>
                  <option value="Customer support">
                    Customer support
                  </option>
                  <option value="Vendor registration">
                    Vendor registration
                  </option>
                  <option value="Booking assistance">
                    Booking assistance
                  </option>
                  <option value="Feedback">
                    Feedback and suggestions
                  </option>
                  <option value="Other">
                    Other
                  </option>
                </select>
              </div>

              {/* MESSAGE */}
              <div>
                <label
                  htmlFor="contact-message"
                  className="mb-2 block text-xs font-bold uppercase tracking-wider text-[#294B40]"
                >
                  Your message
                </label>

                <textarea
                  id="contact-message"
                  name="message"
                  required
                  minLength={10}
                  maxLength={2000}
                  rows={6}
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Tell us how we can help..."
                  className="editorial-input w-full resize-y"
                />
              </div>

              {/* FRONTEND DEMO SUCCESS */}
              {submitted && (
                <div
                  role="status"
                  className="border border-[#719181]/30 bg-[#E5EEE8] px-4 py-3 text-sm text-[#294B40]"
                >
                  This is a frontend preview. Your message has not
                  been sent to a server.
                </div>
              )}

              {/* SUBMIT */}
              <button
                type="submit"
                className="btn-editorial flex w-full items-center justify-center gap-3 py-4 sm:w-auto sm:min-w-[190px]"
              >
                Send message
                <Send size={16} />
              </button>

            </form>
          </div>
        </div>
      </section>

      {/* BOTTOM CTA */}
      <section className="border-t border-[#E5E2D9] bg-[#E5EEE8]">
        <div className="page-container flex flex-col items-start justify-between gap-6 py-12 md:flex-row md:items-center">
          <div>
            <span className="eyebrow">
              Explore BookMyVendor
            </span>

            <h2 className="mt-3 font-editorial text-3xl text-[#294B40] md:text-4xl">
              Find the right professional for your needs.
            </h2>
          </div>

          <a
            href="/services"
            className="btn-editorial inline-flex items-center gap-3"
          >
            Explore services
            <ArrowUpRight size={17} />
          </a>
        </div>
      </section>

    </main>
  );
}
