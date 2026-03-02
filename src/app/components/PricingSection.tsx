import { motion } from "motion/react";
import { Check } from "lucide-react";
import { useState } from "react";

const plans = [
  {
    name: "Basic",
    monthlyPrice: 299,
    annualPrice: 249,
    description: "Essential tools for single-location restaurants",
    features: [
      "Website automation",
      "Email marketing (5K contacts)",
      "Basic analytics",
      "Guest retention tracking",
      "Standard support",
    ],
  },
  {
    name: "Premium",
    monthlyPrice: 599,
    annualPrice: 499,
    description: "Advanced growth platform for scaling operations",
    features: [
      "Everything in Basic",
      "SMS marketing (10K contacts)",
      "AI revenue forecasting",
      "Campaign automation",
      "Multi-location support",
      "Priority support",
      "Custom integrations",
    ],
    highlighted: true,
  },
  {
    name: "Premium Plus",
    monthlyPrice: 1299,
    annualPrice: 1099,
    description: "Enterprise-grade solution with dedicated support",
    features: [
      "Everything in Premium",
      "Unlimited contacts",
      "Advanced AI insights",
      "White-label options",
      "Dedicated account manager",
      "Custom reporting",
      "API access",
      "SLA guarantee",
    ],
  },
];

export function PricingSection() {
  const [isAnnual, setIsAnnual] = useState(false);

  return (
    <section className="relative py-32 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-black via-zinc-950 to-black" />
      
      <div className="relative max-w-[1400px] mx-auto px-8">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-semibold text-white mb-4">
            Transparent Pricing
          </h2>
          <p className="text-xl text-zinc-400 mb-8">
            Choose the plan that fits your growth stage
          </p>

          {/* Toggle */}
          <div className="inline-flex items-center gap-4 bg-white/5 rounded-full p-1.5 border border-white/10">
            <button
              onClick={() => setIsAnnual(false)}
              className={`px-6 py-2 rounded-full text-sm font-medium transition-all ${
                !isAnnual
                  ? "bg-white text-black"
                  : "text-zinc-400 hover:text-white"
              }`}
            >
              Monthly
            </button>
            <button
              onClick={() => setIsAnnual(true)}
              className={`px-6 py-2 rounded-full text-sm font-medium transition-all ${
                isAnnual
                  ? "bg-white text-black"
                  : "text-zinc-400 hover:text-white"
              }`}
            >
              Annual
              <span className="ml-2 text-xs text-green-500">Save 17%</span>
            </button>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {plans.map((plan, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="relative group"
            >
              {plan.highlighted && (
                <div className="absolute -inset-px bg-gradient-to-b from-blue-500/50 via-blue-500/20 to-transparent rounded-2xl blur-sm" />
              )}
              
              <div className={`relative rounded-2xl bg-zinc-900/50 backdrop-blur-xl h-full flex flex-col ${
                plan.highlighted
                  ? "border-2 border-blue-500/30"
                  : "border border-white/10"
              }`}>
                {plan.highlighted && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1.5 bg-gradient-to-r from-blue-500 to-blue-600 rounded-full text-xs font-medium text-white">
                    Most Popular
                  </div>
                )}

                <div className="p-8 flex-1 flex flex-col">
                  <div className="mb-6">
                    <h3 className="text-2xl font-semibold text-white mb-2">
                      {plan.name}
                    </h3>
                    <p className="text-sm text-zinc-400">
                      {plan.description}
                    </p>
                  </div>

                  <div className="mb-8">
                    <div className="flex items-baseline gap-2">
                      <span className="text-5xl font-semibold text-white">
                        ${isAnnual ? plan.annualPrice : plan.monthlyPrice}
                      </span>
                      <span className="text-zinc-500">/month</span>
                    </div>
                    {isAnnual && (
                      <div className="text-sm text-zinc-500 mt-1">
                        Billed annually
                      </div>
                    )}
                  </div>

                  <ul className="space-y-4 mb-8 flex-1">
                    {plan.features.map((feature, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <div className="w-5 h-5 rounded-full bg-blue-500/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                          <Check className="w-3.5 h-3.5 text-blue-400" />
                        </div>
                        <span className="text-sm text-zinc-300">{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <button className={`w-full py-3 rounded-xl font-medium transition-all ${
                    plan.highlighted
                      ? "bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white shadow-lg shadow-blue-500/25"
                      : "bg-white/5 hover:bg-white/10 text-white border border-white/10"
                  }`}>
                    Get Started
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
