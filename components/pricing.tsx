"use client"

import { Check } from "lucide-react"

const plans = [
  {
    name: "Starter",
    price: "$49",
    period: "/month",
    description: "Perfect for beginners exploring MMA",
    features: [
      "Access to group classes",
      "4 classes per week",
      "Beginner courses only",
      "Community access",
      "Email support",
    ],
    popular: false,
  },
  {
    name: "Professional",
    price: "$99",
    period: "/month",
    description: "Most popular choice for serious trainees",
    features: [
      "Unlimited group classes",
      "Unlimited classes per week",
      "All courses access",
      "Private coaching (1x/month)",
      "Nutrition guidance",
      "Priority support",
      "Merchandise discount",
    ],
    popular: true,
  },
  {
    name: "Champion",
    price: "$199",
    period: "/month",
    description: "Elite training for competitors",
    features: [
      "Unlimited everything",
      "Unlimited private sessions",
      "Competition preparation",
      "1-on-1 coaching",
      "Personalized meal plans",
      "24/7 VIP support",
      "Training partner matching",
      "Exclusive events",
    ],
    popular: false,
  },
]

export default function Pricing() {
  return (
    <section id="pricing" className="py-20 px-4 sm:px-6 lg:px-8 bg-secondary/20">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-4xl md:text-5xl font-bold text-balance">
            Simple <span className="text-primary">Pricing</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Flexible plans to fit every budget and training level
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-end">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`relative rounded-xl overflow-hidden transition-all duration-300 ${
                plan.popular
                  ? "bg-primary/10 border-2 border-primary lg:scale-105"
                  : "bg-card border border-border hover:border-primary"
              }`}
            >
              {plan.popular && (
                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-primary to-primary/50" />
              )}

              <div className="p-8 space-y-6">
                {/* Plan Header */}
                <div>
                  <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
                  <p className="text-sm text-muted-foreground mb-4">{plan.description}</p>
                  <div className="flex items-baseline gap-1">
                    <span className="text-4xl font-bold text-primary">{plan.price}</span>
                    <span className="text-muted-foreground">{plan.period}</span>
                  </div>
                </div>

                {/* CTA Button */}
                <button
                  className={`w-full py-3 rounded-lg font-semibold transition-all ${
                    plan.popular
                      ? "bg-primary text-primary-foreground hover:opacity-90"
                      : "border-2 border-primary text-primary hover:bg-primary/10"
                  }`}
                >
                  Get Started
                </button>

                {/* Features */}
                <div className="space-y-4 border-t border-border pt-6">
                  {plan.features.map((feature) => (
                    <div key={feature} className="flex items-start gap-3">
                      <Check size={20} className="text-primary flex-shrink-0 mt-0.5" />
                      <span className="text-sm">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Additional Info */}
        <div className="mt-16 text-center space-y-4">
          <p className="text-muted-foreground">
            All plans include a 7-day free trial. Cancel anytime. No credit card required.
          </p>
        </div>
      </div>
    </section>
  )
}
