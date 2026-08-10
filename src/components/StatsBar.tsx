export function StatsBar() {
  const stats = [
    { value: "14", label: "Georgia Locations" },
    { value: "24/7", label: "Keycard Access" },
    { value: "100%", label: "All-Access Membership" },
    { value: "5★", label: "Community Rated" },
  ];

  return (
    <section className="py-12 bg-background border-b border-charcoal">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="bg-charcoal border border-charcoal rounded-sm p-6 text-center hover:-translate-y-1 hover:border-atl-accent transition-all duration-300"
            >
              <h3 className="text-4xl md:text-5xl font-bold text-foreground mb-2 tabular-nums">
                {stat.value}
              </h3>
              <p className="text-slate text-sm md:text-base font-medium uppercase tracking-wide">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
