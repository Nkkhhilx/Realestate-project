import type { Metadata } from "next";
import Link from "next/link";
import { Shield, Eye, Zap, ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "About Velora",
  description: "Velora is a modern real estate platform connecting buyers, sellers, and agents with transparency and trust.",
};

const values = [
  {
    icon: Shield,
    title: "Trust",
    description: "Every listing is verified and reviewed before going live. We ensure quality and accuracy so you can make decisions with confidence.",
  },
  {
    icon: Eye,
    title: "Transparency",
    description: "No hidden fees, no surprise costs. Full property details, pricing history, and agent information are always visible upfront.",
  },
  {
    icon: Zap,
    title: "Technology",
    description: "Built on modern infrastructure for speed and reliability. Search, save, and connect with agents — all in one seamless experience.",
  },
];

export default function AboutPage() {
  return (
    <div className="bg-velora-bg">
      <section className="border-b border-velora-border bg-velora-card">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <h1 className="text-4xl font-semibold tracking-tight text-velora-primary sm:text-5xl">
              About Velora
            </h1>
            <p className="mx-auto mt-4 max-w-2xl text-lg text-velora-secondary">
              We&apos;re building the most trusted real estate platform — where buyers, sellers, and agents connect with clarity and confidence.
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl">
          <h2 className="text-2xl font-semibold text-velora-primary">Our mission</h2>
          <p className="mt-4 text-base leading-7 text-velora-secondary">
            Velora was founded on a simple idea: finding a property should be straightforward. Too many platforms bury important details, hide fees, or make it difficult to connect with the right people. We built Velora to change that.
          </p>
          <p className="mt-4 text-base leading-7 text-velora-secondary">
            Whether you&apos;re buying your first home, listing a commercial space, or searching for a rental, Velora gives you the tools and information you need — all in one place.
          </p>
        </div>
      </section>

      <section className="bg-velora-card py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-center text-2xl font-semibold text-velora-primary">What we stand for</h2>
          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {values.map(({ icon: Icon, title, description }) => (
              <div key={title} className="rounded-lg border border-velora-border bg-velora-bg p-6">
                <div className="flex h-10 w-10 items-center justify-center rounded-md bg-velora-accent/10 text-velora-accent">
                  <Icon size={20} />
                </div>
                <h3 className="mt-4 text-lg font-semibold text-velora-primary">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-velora-secondary">{description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="rounded-xl border border-velora-border bg-velora-card p-8 text-center sm:p-12">
          <h2 className="text-2xl font-semibold text-velora-primary">Ready to get started?</h2>
          <p className="mx-auto mt-3 max-w-lg text-sm text-velora-secondary">
            Browse approved listings or create an account to save properties and connect with agents.
          </p>
          <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link
              href="/listings"
              className="inline-flex items-center gap-2 rounded-lg bg-velora-primary px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-velora-primary/90"
            >
              Browse listings
              <ArrowRight size={16} />
            </Link>
            <Link
              href="/sign-up"
              className="inline-flex items-center gap-2 rounded-lg border border-velora-border px-6 py-3 text-sm font-medium text-velora-primary transition-colors hover:border-velora-accent"
            >
              Create an account
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
