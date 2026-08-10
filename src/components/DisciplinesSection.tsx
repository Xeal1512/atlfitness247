"use client";

import { motion } from "framer-motion";
import Image from "next/image";

const disciplines = [
  {
    title: "Boxing Conditioning",
    description: "Master real-world boxing fundamentals, footwork, and heavy-bag combinations while conditioning your body like a combat athlete.",
    image: "/assets/images/1on1a-1717x2579.jpg",
  },
  {
    title: "Kickboxing Athletics",
    description: "High-intensity striking sessions designed to build explosive cardiovascular power, improve core stability, and torch fat.",
    image: "/assets/images/box2-1701x2555.jpg",
  },
  {
    title: "High-Intensity Bootcamps",
    description: "Dynamic group interval training combining functional movements, strength work, and stamina drills to transform your physique.",
    image: "/assets/images/gemini-generated-image-m0rph8m0rph8m0rp-1264x841.png",
  },
  {
    title: "1-On-1 Personal Coaching",
    description: "Tailored, goal-specific training programs backed by dedicated expert coaches who hold you accountable every step of the way.",
    image: "/assets/images/pt2-1701x2555.jpg",
  }
];

export function DisciplinesSection() {
  return (
    <section id="disciplines" className="py-24 px-4 bg-background">
      <div className="max-w-7xl mx-auto">
        <div className="mb-16 border-l-4 border-atl-accent pl-6">
          <h2 className="text-4xl md:text-5xl font-bold uppercase tracking-wide text-foreground text-balance">
            TRAIN LIKE AN ATHLETE
          </h2>
          <p className="text-slate mt-2 text-xl font-medium text-balance max-w-2xl">
            Diverse training options engineered for strength, agility, and end-to-end endurance.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {disciplines.map((discipline, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -5 }}
              className="group relative overflow-hidden bg-charcoal border border-charcoal hover:border-atl-accent transition-colors duration-300 flex flex-col rounded-sm"
            >
              <div className="h-72 overflow-hidden relative w-full">
                <div className="absolute inset-0 bg-background/50 group-hover:bg-transparent transition-all duration-500 z-10" />
                <Image
                  src={discipline.image}
                  alt={discipline.title}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                  className="object-cover grayscale group-hover:grayscale-0 transition-all duration-500 transform group-hover:scale-110"
                />
              </div>
              <div className="p-6 relative z-20 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="text-2xl font-bold uppercase text-foreground mb-3">{discipline.title}</h3>
                  <p className="text-slate text-sm leading-relaxed text-balance">
                    {discipline.description}
                  </p>
                </div>
                <div className="mt-6 h-1 w-12 bg-atl-accent group-hover:w-full transition-all duration-300" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
