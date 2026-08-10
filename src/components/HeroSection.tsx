"use client";

import { motion } from "framer-motion";

export function HeroSection() {
  return (
    <section className="relative min-h-[100dvh] flex items-center justify-center bg-background overflow-hidden border-b border-charcoal">
      {/* Background YouTube Video */}
      <div className="absolute inset-0 w-full h-full opacity-30 mix-blend-luminosity">
        <iframe
          className="absolute top-1/2 left-1/2 w-[150vw] h-[150vh] -translate-x-1/2 -translate-y-1/2 pointer-events-none"
          src="https://www.youtube.com/embed/tgN7fNooeH4?autoplay=1&mute=1&loop=1&playlist=tgN7fNooeH4&controls=0&showinfo=0&rel=0&modestbranding=1"
          allow="autoplay; encrypted-media"
          title="Background Video"
        ></iframe>
      </div>
      
      <div className="relative z-10 text-center px-4 max-w-5xl mx-auto flex flex-col items-center gap-8 pt-24">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <h1 className="text-6xl md:text-8xl font-black uppercase tracking-tighter text-foreground leading-none mb-6 text-balance">
            TRAIN WITHOUT <br className="md:hidden" />
            <span className="text-atl-accent">LIMITS.</span>
          </h1>
          <p className="mt-4 text-lg md:text-xl font-medium uppercase tracking-widest text-slate max-w-3xl mx-auto leading-relaxed text-balance">
            14 Locations &bull; 24/7 Access &bull; Elite Equipment &bull; Combat Zones
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="flex flex-col sm:flex-row gap-4 sm:gap-6 mt-4"
        >
          <a href="#free-pass" className="inline-block bg-atl-accent text-charcoal text-lg font-bold uppercase py-4 px-10 hover:bg-atl-accent-hover transition-colors duration-300 transform active:scale-95 shadow-[0_0_20px_rgba(0,229,255,0.4)] rounded-sm outline-none focus-visible:ring-2 focus-visible:ring-foreground">
            Claim Free Pass
          </a>
          <a href="#locations" className="inline-block bg-transparent border-2 border-atl-accent text-atl-accent hover:bg-atl-accent hover:text-charcoal text-lg font-bold uppercase py-4 px-10 transition-colors duration-300 transform active:scale-95 rounded-sm outline-none focus-visible:ring-2 focus-visible:ring-foreground">
            Explore Locations
          </a>
        </motion.div>
      </div>
    </section>
  );
}
