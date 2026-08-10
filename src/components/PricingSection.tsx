export const PricingSection = () => {
  const plans = [
    {
      name: "Day Pass",
      price: "$10",
      period: "/day",
      description: "Perfect for travelers or trying out our facilities.",
      features: [
        "24-hour unlimited access",
        "Access to all equipment",
        "Showers and lockers access",
        "Free Wi-Fi"
      ],
      isPopular: false,
      buttonText: "Buy Day Pass",
      buttonClasses: "bg-background text-foreground border border-charcoal hover:border-atl-accent hover:text-atl-accent focus-visible:ring-2 focus-visible:ring-atl-accent outline-none"
    },
    {
      name: "Monthly Membership",
      price: "$49",
      period: "/month",
      description: "Our most popular plan to commit to your health.",
      features: [
        "24/7 unlimited access",
        "Access to all equipment",
        "All group classes included",
        "1 PT assessment session",
        "Showers and lockers access"
      ],
      isPopular: true,
      buttonText: "Join Now",
      buttonClasses: "bg-atl-accent text-charcoal hover:bg-atl-accent-hover shadow-[0_0_20px_rgba(0,229,255,0.2)] focus-visible:ring-2 focus-visible:ring-white outline-none"
    },
    {
      name: "Annual Membership",
      price: "$490",
      period: "/year",
      description: "The best value for long-term commitment.",
      features: [
        "Everything in the monthly plan",
        "2 months free",
        "5 guest passes per month",
        "Free towel service",
        "Supplement discount"
      ],
      isPopular: false,
      buttonText: "Annual Plan",
      buttonClasses: "bg-background text-foreground border border-charcoal hover:border-atl-accent hover:text-atl-accent focus-visible:ring-2 focus-visible:ring-atl-accent outline-none"
    }
  ];

  return (
    <section id="pricing" className="py-24 bg-background border-b border-charcoal">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold uppercase tracking-wide text-foreground text-balance">
            Plans & Memberships
          </h2>
          <p className="text-slate mt-4 text-xl font-medium max-w-2xl mx-auto text-balance">
            Choose the plan that best fits your needs and start your transformation today. No hidden enrollment fees.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {plans.map((plan, index) => (
            <div 
              key={index} 
              className={`relative bg-charcoal border ${plan.isPopular ? 'border-atl-accent transform md:-translate-y-4 shadow-[0_0_30px_rgba(0,229,255,0.1)]' : 'border-transparent'} rounded-sm p-8 flex flex-col transition-all duration-300`}
            >
              {plan.isPopular && (
                <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                  <span className="bg-atl-accent text-charcoal text-xs font-bold uppercase tracking-wider py-1 px-4 rounded-sm shadow-lg">
                    Most Popular
                  </span>
                </div>
              )}
              <h3 className="text-2xl font-bold text-foreground mb-2">{plan.name}</h3>
              <p className="text-slate text-sm mb-6 h-10">{plan.description}</p>
              
              <div className="mb-8 tabular-nums">
                <span className="text-5xl font-bold text-foreground">{plan.price}</span>
                <span className="text-slate font-medium">{plan.period}</span>
              </div>
              
              <ul className="mb-8 flex-1 space-y-4">
                {plan.features.map((feature, i) => (
                  <li key={i} className="flex items-start">
                    <svg className={`w-5 h-5 mr-3 flex-shrink-0 ${plan.isPopular ? 'text-atl-accent' : 'text-slate'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                    </svg>
                    <span className="text-slate text-sm">{feature}</span>
                  </li>
                ))}
              </ul>
              
              <button className={`w-full py-4 px-6 rounded-sm font-bold uppercase transition-all duration-300 ${plan.buttonClasses}`}>
                {plan.buttonText}
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
