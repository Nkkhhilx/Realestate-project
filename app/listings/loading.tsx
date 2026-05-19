export default function ListingsLoading() {
  return (
    <div className="bg-velora-bg">
      <section className="border-b border-velora-border bg-velora-card">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
          <div className="h-5 w-32 rounded bg-velora-bg" />
          <div className="mt-3 h-10 w-64 rounded bg-velora-bg" />
          <div className="mt-4 h-4 max-w-xl rounded bg-velora-bg" />
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="grid gap-6 lg:grid-cols-[280px_1fr]">
          <div className="rounded-lg border border-velora-border bg-velora-card p-4">
            <div className="h-5 w-24 rounded bg-velora-bg" />
            <div className="mt-5 space-y-4">
              {Array.from({ length: 7 }).map((_, index) => (
                <div key={index}>
                  <div className="h-3 w-20 rounded bg-velora-bg" />
                  <div className="mt-2 h-10 rounded bg-velora-bg" />
                </div>
              ))}
            </div>
          </div>

          <div>
            <div className="mb-4 h-10 rounded bg-velora-card" />
            <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
              {Array.from({ length: 6 }).map((_, index) => (
                <div
                  key={index}
                  className="overflow-hidden rounded-lg border border-velora-border bg-velora-card"
                >
                  <div className="aspect-[16/10] bg-velora-bg" />
                  <div className="space-y-3 p-4">
                    <div className="h-5 w-24 rounded bg-velora-bg" />
                    <div className="h-4 w-3/4 rounded bg-velora-bg" />
                    <div className="h-4 w-1/2 rounded bg-velora-bg" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
