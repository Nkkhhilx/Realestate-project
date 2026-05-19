import type { Metadata } from "next";
import { Mail, Phone, MapPin, Clock } from "lucide-react";

export const metadata: Metadata = {
  title: "Contact Us",
  description: "Get in touch with the Velora team. We're here to help with your real estate needs.",
};

const contactInfo = [
  {
    icon: Mail,
    label: "Email",
    value: "hello@velora.com",
    href: "mailto:hello@velora.com",
  },
  {
    icon: Phone,
    label: "Phone",
    value: "+1 (555) 000-0000",
    href: "tel:+15550000000",
  },
  {
    icon: MapPin,
    label: "Office",
    value: "San Francisco, CA",
    href: undefined,
  },
  {
    icon: Clock,
    label: "Hours",
    value: "Mon–Fri, 9am–6pm PST",
    href: undefined,
  },
];

export default function ContactPage() {
  return (
    <div className="bg-velora-bg">
      <section className="border-b border-velora-border bg-velora-card">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h1 className="text-4xl font-semibold tracking-tight text-velora-primary sm:text-5xl">
              Get in touch
            </h1>
            <p className="mx-auto mt-4 max-w-lg text-lg text-velora-secondary">
              Have a question about a property, need help listing, or want to partner with us? We&apos;d love to hear from you.
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2">
          <div>
            <h2 className="text-xl font-semibold text-velora-primary">Contact information</h2>
            <p className="mt-3 text-sm text-velora-secondary">
              Reach out through any of the channels below. We typically respond within 24 hours.
            </p>

            <div className="mt-8 grid gap-6 sm:grid-cols-2">
              {contactInfo.map(({ icon: Icon, label, value, href }) => (
                <div key={label} className="rounded-lg border border-velora-border bg-velora-card p-5">
                  <div className="flex h-10 w-10 items-center justify-center rounded-md bg-velora-accent/10 text-velora-accent">
                    <Icon size={18} />
                  </div>
                  <p className="mt-3 text-sm font-medium text-velora-secondary">{label}</p>
                  {href ? (
                    <a
                      href={href}
                      className="mt-1 text-sm font-semibold text-velora-primary hover:text-velora-accent"
                    >
                      {value}
                    </a>
                  ) : (
                    <p className="mt-1 text-sm font-semibold text-velora-primary">{value}</p>
                  )}
                </div>
              ))}
            </div>
          </div>

          <div>
            <h2 className="text-xl font-semibold text-velora-primary">Send a message</h2>
            <p className="mt-3 text-sm text-velora-secondary">
              Fill out the form below and we&apos;ll get back to you as soon as possible.
            </p>

            <form className="mt-8 space-y-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="firstName" className="block text-sm font-medium text-velora-primary">
                    First name
                  </label>
                  <input
                    type="text"
                    id="firstName"
                    placeholder="John"
                    className="mt-1 w-full rounded-md border border-velora-border bg-velora-card px-3 py-2.5 text-sm text-velora-primary placeholder:text-velora-secondary focus:border-velora-accent focus:outline-none focus:ring-1 focus:ring-velora-accent"
                  />
                </div>
                <div>
                  <label htmlFor="lastName" className="block text-sm font-medium text-velora-primary">
                    Last name
                  </label>
                  <input
                    type="text"
                    id="lastName"
                    placeholder="Doe"
                    className="mt-1 w-full rounded-md border border-velora-border bg-velora-card px-3 py-2.5 text-sm text-velora-primary placeholder:text-velora-secondary focus:border-velora-accent focus:outline-none focus:ring-1 focus:ring-velora-accent"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-medium text-velora-primary">
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  placeholder="john@example.com"
                  className="mt-1 w-full rounded-md border border-velora-border bg-velora-card px-3 py-2.5 text-sm text-velora-primary placeholder:text-velora-secondary focus:border-velora-accent focus:outline-none focus:ring-1 focus:ring-velora-accent"
                />
              </div>

              <div>
                <label htmlFor="subject" className="block text-sm font-medium text-velora-primary">
                  Subject
                </label>
                <select
                  id="subject"
                  className="mt-1 w-full rounded-md border border-velora-border bg-velora-card px-3 py-2.5 text-sm text-velora-primary focus:border-velora-accent focus:outline-none focus:ring-1 focus:ring-velora-accent"
                >
                  <option value="">Select a topic</option>
                  <option value="buying">Buying a property</option>
                  <option value="selling">Selling a property</option>
                  <option value="renting">Renting a property</option>
                  <option value="agent">Becoming an agent</option>
                  <option value="other">Other</option>
                </select>
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium text-velora-primary">
                  Message
                </label>
                <textarea
                  id="message"
                  rows={5}
                  placeholder="Tell us how we can help..."
                  className="mt-1 w-full rounded-md border border-velora-border bg-velora-card px-3 py-2.5 text-sm text-velora-primary placeholder:text-velora-secondary focus:border-velora-accent focus:outline-none focus:ring-1 focus:ring-velora-accent"
                />
              </div>

              <button
                type="submit"
                className="w-full rounded-md bg-velora-primary px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-velora-primary/90 sm:w-auto"
              >
                Send message
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}
