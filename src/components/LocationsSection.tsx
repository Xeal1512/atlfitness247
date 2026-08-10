import Link from 'next/link';
import { locations } from '@/data/locations';

export function LocationsSection() {
  return (
    <section id="locations" className="py-24 px-4 bg-background">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold uppercase tracking-wide text-foreground text-balance">
            Our {locations.length} Locations Across Georgia
          </h2>
          <p className="text-slate mt-4 text-xl font-medium text-balance">
            Join one facility and unlock 24/7 access to all surrounding locations.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
          {locations.map((loc, i) => (
            <Link href={`/locations/${loc.slug}`} key={i} className="block group outline-none focus-visible:ring-2 focus-visible:ring-atl-accent rounded-sm">
              <div className="border border-charcoal bg-charcoal p-6 group-hover:border-atl-accent transition-colors rounded-sm h-full flex flex-col">
                <span className="text-3xl font-black text-slate group-hover:text-atl-accent transition-colors">
                  {loc.num}
                </span>
                <h3 className="text-xl font-bold text-foreground uppercase mt-4 mb-2">{loc.name}</h3>
                <p className="text-sm font-semibold text-atl-accent uppercase tracking-wider mb-2">{loc.desc}</p>
                <p className="text-slate text-sm flex-1">{loc.address}</p>
                
                <div className="mt-4 text-atl-accent font-bold uppercase text-sm flex items-center opacity-0 group-hover:opacity-100 transition-opacity">
                  View Details
                  <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
