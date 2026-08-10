const features = [
  {
    title: "24/7 Keycard Access",
    description: "Train on your schedule, not ours. One keycard unlocks round-the-clock access to all 14 locations across Georgia.",
  },
  {
    title: "Hybrid Athletics",
    description: "Combine the discipline of combat sports with proven, heavy-iron strength training. Zero gimmicks, maximum execution.",
  },
  {
    title: "Wellness & Recovery",
    description: "Work hard, recover smarter. Supercharge your performance with our infrared red light rooms and high-heat traditional saunas.",
  },
  {
    title: "All Fitness Levels",
    description: "From day-one beginners to experienced fighters. Get expert coaching scaled directly to your capabilities in an ego-free environment.",
  },
  {
    title: "Unbeatable Value",
    description: "Heavy weights, combat zones, group sessions, and recovery tools under one roof—without inflated membership rates.",
  },
  {
    title: "All-In-One Facility",
    description: "Stop bouncing between different studio memberships. Build strength, burn calories, and recover right here.",
  },
];

export function FeaturesSection() {
  return (
    <section id="features" className="py-24 px-4 bg-background border-b border-charcoal">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold uppercase tracking-wide text-foreground text-balance">
            MORE THAN A GYM
          </h2>
          <p className="text-slate mt-4 text-xl font-medium max-w-2xl mx-auto text-balance">
            Your Complete Training, Athletics & Recovery Facility Built for Real Results.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-charcoal p-8 border-l-4 border-transparent hover:border-atl-accent hover:bg-black/20 transition-all duration-300"
            >
              <h3 className="text-2xl font-bold uppercase text-foreground mb-4">
                {feature.title}
              </h3>
              <p className="text-slate leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
