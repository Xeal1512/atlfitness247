import { notFound } from 'next/navigation';
import { locations } from '@/data/locations';
import Link from 'next/link';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { FreePassSection } from '@/components/FreePassSection';

export function generateStaticParams() {
  return locations.map((loc) => ({
    slug: loc.slug,
  }));
}

export default async function LocationPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const location = locations.find((loc) => loc.slug === slug);

  if (!location) {
    notFound();
  }

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Header />
      <main className="flex-1 w-full pt-32 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Breadcrumb */}
          <div className="mb-8 flex items-center text-sm font-medium text-slate uppercase tracking-wide">
            <Link href="/" className="hover:text-foreground transition-colors outline-none focus-visible:text-atl-accent">
              Home
            </Link>
            <span className="mx-3 text-charcoal">/</span>
            <Link href="/#locations" className="hover:text-foreground transition-colors outline-none focus-visible:text-atl-accent">
              Locations
            </Link>
            <span className="mx-3 text-charcoal">/</span>
            <span className="text-atl-accent">{location.name}</span>
          </div>

          <div className="flex flex-col lg:flex-row gap-12">
            {/* Details */}
            <div className="lg:w-1/3 flex flex-col gap-6">
              <h1 className="text-5xl md:text-6xl font-black uppercase text-foreground text-balance">
                {location.name}
              </h1>
              <p className="text-xl font-bold text-atl-accent uppercase tracking-wider text-balance">
                {location.desc}
              </p>
              <div className="bg-charcoal p-6 border-l-4 border-atl-accent rounded-sm">
                <h3 className="text-sm text-slate uppercase tracking-widest font-bold mb-2">Address</h3>
                <p className="text-foreground text-lg">{location.address}</p>
              </div>
              <div className="bg-charcoal p-6 rounded-sm mt-auto">
                <h3 className="text-sm text-slate uppercase tracking-widest font-bold mb-4">Hours of Operation</h3>
                <ul className="space-y-3">
                  <li className="flex justify-between items-center text-foreground font-medium">
                    <span>Members:</span>
                    <span className="text-atl-accent">24/7 Access</span>
                  </li>
                  <li className="flex justify-between items-center text-foreground font-medium border-t border-background pt-3">
                    <span>Staffed Hours:</span>
                    <span className="text-slate">Varies, see club</span>
                  </li>
                </ul>
              </div>
              
              {/* Call to Action */}
              {/* Call to Action */}
              <div className="flex flex-col sm:flex-row gap-4 mt-4">
                <Link href="#free-pass" className="flex-1 bg-transparent border-2 border-atl-accent text-atl-accent hover:bg-atl-accent hover:text-charcoal font-bold uppercase py-4 px-4 rounded-sm text-center transition-all duration-300 focus-visible:ring-2 focus-visible:ring-atl-accent outline-none block">
                  Free Guest Pass
                </Link>
                <Link href="/#pricing" className="flex-1 bg-atl-accent hover:bg-atl-accent-hover text-charcoal font-bold uppercase py-4 px-4 rounded-sm text-center shadow-[0_0_15px_rgba(0,229,255,0.3)] transition-all duration-300 focus-visible:ring-2 focus-visible:ring-white outline-none block">
                  Join Now
                </Link>
              </div>
            </div>

            {/* Map */}
            <div className="lg:w-2/3 h-[500px] lg:h-auto min-h-[400px] bg-charcoal rounded-sm overflow-hidden border border-charcoal relative group">
              <div className="absolute inset-0 bg-atl-accent/10 group-hover:bg-transparent pointer-events-none transition-all duration-500 z-10" />
              <iframe
                title={`Google Map for ${location.name}`}
                src={location.mapUrl}
                width="100%"
                height="100%"
                style={{ border: 0, filter: 'grayscale(100%) contrast(1.2)' }}
                allowFullScreen={false}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="group-hover:filter-none transition-all duration-500 relative z-0"
              ></iframe>
            </div>
          </div>

        </div>
      </main>
      <FreePassSection defaultLocation={slug} />
      <Footer />
    </div>
  );
}