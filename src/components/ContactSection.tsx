export const ContactSection = () => {
  return (
    <section id="contact" className="py-24 bg-charcoal relative">
      <div className="absolute inset-0 opacity-10 pointer-events-none" 
           style={{
             backgroundImage: 'url("data:image/svg+xml,%3Csvg width=\'60\' height=\'60\' viewBox=\'0 0 60 60\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cg fill=\'none\' fill-rule=\'evenodd\'%3E%3Cg fill=\'%23ffffff\' fill-opacity=\'1\'%3E%3Cpath d=\'M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z\'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")'
           }}>
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col lg:flex-row gap-16">
          <div className="lg:w-1/2">
            <h2 className="text-4xl md:text-5xl font-bold uppercase mb-6 text-foreground text-balance">Ready to get <span className="text-atl-accent">started?</span></h2>
            <p className="text-slate text-lg mb-8 text-balance">
              Leave your details and one of our coaches will contact you to offer a free trial and help you choose the best plan for you.
            </p>
            
            <div className="space-y-6">
              <div className="flex items-center">
                <div className="w-12 h-12 bg-background rounded-sm flex items-center justify-center border border-charcoal mr-4">
                  <svg className="w-6 h-6 text-atl-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <div>
                  <h4 className="text-foreground font-bold">Main Location</h4>
                  <p className="text-slate text-sm">123 Fitness Ave, Main City, GA</p>
                </div>
              </div>
              
              <div className="flex items-center">
                <div className="w-12 h-12 bg-background rounded-sm flex items-center justify-center border border-charcoal mr-4">
                  <svg className="w-6 h-6 text-atl-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                </div>
                <div>
                  <h4 className="text-foreground font-bold">Phone</h4>
                  <p className="text-slate text-sm">+1 (555) 123-4567</p>
                </div>
              </div>

              <div className="flex items-center">
                <div className="w-12 h-12 bg-background rounded-sm flex items-center justify-center border border-charcoal mr-4">
                  <svg className="w-6 h-6 text-atl-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <div>
                  <h4 className="text-foreground font-bold">Email</h4>
                  <p className="text-slate text-sm">contact@atlfitness247.com</p>
                </div>
              </div>
            </div>
          </div>
          
          <div className="lg:w-1/2">
            <form className="bg-background p-8 rounded-sm border border-charcoal shadow-lg">
              <h3 className="text-2xl font-bold text-foreground mb-6 uppercase">Contact Us</h3>
              
              <div className="mb-4">
                <label htmlFor="name" className="block text-sm font-medium text-slate mb-2">Full Name</label>
                <input 
                  type="text" 
                  id="name" 
                  className="w-full bg-charcoal border border-charcoal rounded-sm py-3 px-4 text-foreground placeholder-slate/50 focus:outline-none focus:border-atl-accent focus:ring-1 focus:ring-atl-accent transition-colors"
                  placeholder="e.g. John Doe"
                />
              </div>
              
              <div className="mb-4">
                <label htmlFor="email" className="block text-sm font-medium text-slate mb-2">Email Address</label>
                <input 
                  type="email" 
                  id="email" 
                  className="w-full bg-charcoal border border-charcoal rounded-sm py-3 px-4 text-foreground placeholder-slate/50 focus:outline-none focus:border-atl-accent focus:ring-1 focus:ring-atl-accent transition-colors"
                  placeholder="john@example.com"
                />
              </div>
              
              <div className="mb-6">
                <label htmlFor="message" className="block text-sm font-medium text-slate mb-2">Message (optional)</label>
                <textarea 
                  id="message" 
                  rows={4}
                  className="w-full bg-charcoal border border-charcoal rounded-sm py-3 px-4 text-foreground placeholder-slate/50 focus:outline-none focus:border-atl-accent focus:ring-1 focus:ring-atl-accent transition-colors"
                  placeholder="I'm interested in learning more about..."
                ></textarea>
              </div>
              
              <button 
                type="button" 
                className="w-full bg-atl-accent hover:bg-atl-accent-hover text-charcoal font-bold uppercase py-4 px-6 rounded-sm shadow-[0_0_15px_rgba(0,229,255,0.3)] transition-all duration-300 focus-visible:ring-2 focus-visible:ring-white outline-none"
              >
                Request Information
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};
