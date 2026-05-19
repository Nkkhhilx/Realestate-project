export default function ListingDetailLoading() {
  return (
    <div className="bg-velora-bg">
      <section className="border-b border-velora-border bg-velora-card">
        <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
          <div className="h-5 w-32 rounded bg-velora-bg" />
          <div className="mt-6 h-8 max-w-3xl rounded bg-velora-bg" />
          <div className="mt-4 h-4 w-72 rounded bg-velora-bg" />
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="grid gap-3 lg:grid-cols-[2fr_1fr]">
          <div className="aspect-[16/10] rounded-lg bg-velora-card" />
          <div className="grid grid-cols-2 gap-3 lg:grid-cols-1">
            <div className="aspect-[16/10] rounded-lg bg-velora-card" />
            <div className="aspect-[16/10] rounded-lg bg-velora-card" />
          </div>
        </div>

        <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_320px]">
          <div className="space-y-6">
            <div className="grid gap-3 sm:grid-cols-3">
              {Array.from({ length: 3 }).map((_, index) => (
                <div
                  key={index}
                  className="h-20 rounded-lg border border-velora-border bg-velora-card"
                />
              ))}
            </div>
            <div className="h-44 rounded-lg border border-velora-border bg-velora-card" />
            <div className="h-72 rounded-lg border border-velora-border bg-velora-card" />
          </div>

          <div className="h-72 rounded-lg border border-velora-border bg-velora-card" />
        </div>
      </section>
    </div>
  );
}
