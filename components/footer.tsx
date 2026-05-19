import Link from "next/link";
import { Building2, Mail, Phone, MapPin } from "lucide-react";
import { Logo } from "@/components/logo";

const footerLinks = [
  {
    title: "Company",
    links: [
      { label: "About", href: "/about" },
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Privacy", href: "/privacy" },
      { label: "Terms", href: "/terms" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="border-t border-velora-border bg-velora-card">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center gap-2">
              <Logo size="md" />
            </Link>
            <p className="mt-4 max-w-sm text-sm text-velora-secondary">
              Find your perfect property. Residential, commercial, and rental
              listings all in one place.
            </p>
            <div className="mt-4 flex flex-col gap-2 text-sm text-velora-secondary">
              <div className="flex items-center gap-2">
                <Mail size={16} />
                <a href="mailto:hello@velora.com" className="hover:text-velora-primary">
                  hello@velora.com
                </a>
              </div>
              <div className="flex items-center gap-2">
                <Phone size={16} />
                <a href="tel:+15550000000" className="hover:text-velora-primary">
                  +1 (555) 000-0000
                </a>
              </div>
              <div className="flex items-center gap-2">
                <MapPin size={16} />
                <span>San Francisco, CA</span>
              </div>
            </div>
          </div>

          {footerLinks.map(({ title, links }) => (
            <div key={title}>
              <h3 className="text-sm font-semibold uppercase tracking-wider text-velora-primary">
                {title}
              </h3>
              <ul className="mt-4 flex flex-col gap-2">
                {links.map(({ label, href }) => (
                  <li key={href}>
                    <Link
                      href={href}
                      className="text-sm text-velora-secondary transition-colors hover:text-velora-primary"
                    >
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-velora-border pt-8 sm:flex-row">
          <p className="text-sm text-velora-secondary">
            &copy; {new Date().getFullYear()} Velora. All rights reserved.
          </p>
          <div className="flex items-center gap-1 text-sm text-velora-secondary">
            <Building2 size={16} />
            <span>Residential &bull; Commercial &bull; Rental</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
