import { locations } from "@/data/locations";

interface FreePassSectionProps {
  defaultLocation?: string;
}

export const FreePassSection = ({ defaultLocation = "" }: FreePassSectionProps) => {
  return (
    <section id="free-pass" className="py-24 bg-background border-t border-b border-charcoal relative overflow-hidden">
      {/* Background Graphic */}
      <div className="absolute -right-20 -top-20 opacity-5 pointer-events-none">
        <svg width="400" height="400" viewBox="0 0 100 100" className="text-atl-accent fill-current transform rotate-12">
          <path d="M0 0 L100 0 L100 20 L20 20 L20 100 L0 100 Z" />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col lg:flex-row gap-12 items-center">
          
          <div className="lg:w-1/2">
            <div className="inline-block bg-atl-accent/10 border border-atl-accent/20 px-3 py-1 rounded-sm mb-6">
              <span className="text-atl-accent text-sm font-bold uppercase tracking-widest">Limited Time Offer</span>
            </div>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-black uppercase text-foreground mb-6 text-balance leading-tight">
              Claim Your <span className="text-atl-accent">Free Day Pass</span>
            </h2>
            <p className="text-slate text-lg mb-8 text-balance max-w-lg">
              First time visiting? Experience our premium facilities, state-of-the-art equipment, and expert coaching absolutely free for a day.
            </p>
            <ul className="space-y-4 mb-8">
              <li className="flex items-center text-foreground font-medium">
                <svg className="w-5 h-5 text-atl-accent mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" /></svg>
                Access to any of our 14 locations
              </li>
              <li className="flex items-center text-foreground font-medium">
                <svg className="w-5 h-5 text-atl-accent mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" /></svg>
                Full gym equipment & amenities
              </li>
              <li className="flex items-center text-foreground font-medium">
                <svg className="w-5 h-5 text-atl-accent mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" /></svg>
                No commitment or hidden fees
              </li>
            </ul>
          </div>

          <div className="lg:w-1/2 w-full max-w-md mx-auto lg:mx-0">
            <form className="bg-charcoal p-8 rounded-sm border border-charcoal shadow-lg relative">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-atl-accent to-transparent opacity-50" />
              
              <h3 className="text-2xl font-bold text-foreground mb-6 uppercase">Get Your Pass</h3>
              
              <div className="space-y-4">
                <div>
                  <label htmlFor="fp-name" className="block text-sm font-medium text-slate mb-1">Full Name</label>
                  <input 
                    type="text" 
                    id="fp-name" 
                    className="w-full bg-background border border-charcoal rounded-sm py-3 px-4 text-foreground placeholder-slate/50 focus:outline-none focus:border-atl-accent focus:ring-1 focus:ring-atl-accent transition-colors"
                    placeholder="John Doe"
                    required
                  />
                </div>
                
                <div>
                  <label htmlFor="fp-email" className="block text-sm font-medium text-slate mb-1">Email Address</label>
                  <input 
                    type="email" 
                    id="fp-email" 
                    className="w-full bg-background border border-charcoal rounded-sm py-3 px-4 text-foreground placeholder-slate/50 focus:outline-none focus:border-atl-accent focus:ring-1 focus:ring-atl-accent transition-colors"
                    placeholder="john@example.com"
                    required
                  />
                </div>

                <div>
                  <label htmlFor="fp-phone" className="block text-sm font-medium text-slate mb-1">Phone Number</label>
                  <input 
                    type="tel" 
                    id="fp-phone" 
                    className="w-full bg-background border border-charcoal rounded-sm py-3 px-4 text-foreground placeholder-slate/50 focus:outline-none focus:border-atl-accent focus:ring-1 focus:ring-atl-accent transition-colors"
                    placeholder="(555) 123-4567"
                    required
                  />
                </div>
                
                <div>
                  <label htmlFor="fp-location" className="block text-sm font-medium text-slate mb-1">Preferred Location</label>
                  <select 
                    id="fp-location"
                    defaultValue={defaultLocation}
                    className="w-full bg-background border border-charcoal rounded-sm py-3 px-4 text-foreground focus:outline-none focus:border-atl-accent focus:ring-1 focus:ring-atl-accent transition-colors appearance-none"
                    required
                  >
                    <option value="" disabled>Select a location...</option>
                    {locations.map((loc) => (
                      <option key={loc.slug} value={loc.slug}>{loc.name}</option>
                    ))}
                  </select>
                </div>
                
                <button 
                  type="button" 
                  className="w-full bg-atl-accent hover:bg-atl-accent-hover text-charcoal font-bold uppercase py-4 px-6 rounded-sm shadow-[0_0_15px_rgba(0,229,255,0.3)] transition-all duration-300 focus-visible:ring-2 focus-visible:ring-white outline-none mt-2"
                >
                  Send My Free Pass
                </button>
              </div>
            </form>
          </div>

        </div>
      </div>
    </section>
  );
};