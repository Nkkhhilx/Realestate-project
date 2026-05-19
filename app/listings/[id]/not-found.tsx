import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function ListingNotFound() {
  return (
    <div className="bg-velora-bg">
      <section className="mx-auto flex min-h-[60vh] max-w-3xl flex-col items-center justify-center px-4 py-16 text-center sm:px-6 lg:px-8">
        <p className="text-sm font-medium text-velora-accent">
          Listing unavailable
        </p>
        <h1 className="mt-3 text-3xl font-semibold tracking-tight text-velora-primary">
          This property is not available.
        </h1>
        <p className="mt-3 text-sm leading-6 text-velora-secondary">
          The listing may have been removed, rejected, or is still waiting for
          approval.
        </p>
        <Link
          href="/listings"
          className="mt-6 inline-flex h-10 items-center justify-center gap-2 rounded-md bg-velora-primary px-4 text-sm font-medium text-white transition-colors hover:bg-velora-primary/90"
        >
          <ArrowLeft size={16} />
          Back to listings
        </Link>
      </section>
    </div>
  );
}
