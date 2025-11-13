'use client';
import { Check } from "lucide-react"
import { Button } from "@/components/ui/button"

const plans = [
  {
    name: "Starter",
    description: "Perfect for individuals just starting their financial journey",
    price: "Free",
    features: [
      "Expense tracking & categorization",
      "Basic budget planning",
      "Monthly financial reports",
      "Up to 5 investment watchlists",
      "Email support",
    ],
    cta: "Get Started",
    highlighted: false,
  },
  {
    name: "Professional",
    description: "For serious investors wanting advanced insights",
    price: "₹299",
    period: "/month",
    features: [
      "All Starter features",
      "AI-powered investment recommendations",
      "Advanced portfolio analysis",
      "Unlimited watchlists",
      "Goal-based planning",
      "Risk assessment",
      "Priority support",
      "Expert consultations (2/month)",
    ],
    cta: "Start Free Trial",
    highlighted: true,
  },
  {
    name: "Premium",
    description: "For wealth managers and small business owners",
    price: "₹999",
    period: "/month",
    features: [
      "All Professional features",
      "Multi-account management",
      "Advanced debt management",
      "Emergency fund planning",
      "Tax optimization tools",
      "Quarterly expert reviews",
      "Dedicated account manager",
      "Custom reports",
    ],
    cta: "Contact Sales",
    highlighted: false,
  },
]

export default function Pricing() {
  return (
    <section className="py-20 bg-background">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-foreground mb-4">Simple, Transparent Pricing</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Choose the plan that works best for your financial goals. Always flexible, always fair.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {plans.map((plan, index) => (
            <div
              key={index}
              className={`rounded-xl border overflow-hidden transition-all duration-300 hover:shadow-lg ${
                plan.highlighted
                  ? "border-primary shadow-lg scale-105 bg-gradient-to-br from-primary/5 to-secondary/5"
                  : "border-border bg-card hover:border-primary/50"
              }`}
            >
              {plan.highlighted && (
                <div className="bg-primary text-primary-foreground py-2 text-center text-sm font-semibold">
                  Most Popular
                </div>
              )}
              <div className="p-8">
                <h3 className="text-2xl font-bold text-foreground mb-2">{plan.name}</h3>
                <p className="text-sm text-muted-foreground mb-6">{plan.description}</p>

                <div className="mb-6">
                  <span className="text-5xl font-bold text-primary">{plan.price}</span>
                  {plan.period && <span className="text-muted-foreground ml-2">{plan.period}</span>}
                </div>

                <Button className="w-full mb-8" variant={plan.highlighted ? "default" : "outline"}>
                  {plan.cta}
                </Button>

                <div className="space-y-4">
                  {plan.features.map((feature, i) => (
                    <div key={i} className="flex items-start gap-3">
                      <Check className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                      <span className="text-sm text-foreground">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 p-8 bg-muted/50 rounded-lg text-center">
          <p className="text-foreground font-semibold mb-2">Need a custom plan for your organization?</p>
          <p className="text-muted-foreground mb-4">Get in touch with our sales team for enterprise solutions.</p>
          <Button variant="outline">Contact Sales</Button>
        </div>
      </div>
    </section>
  )
}
