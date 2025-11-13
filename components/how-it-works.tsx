'use client';
import { BarChart3, Lightbulb, TrendingUp, Target } from "lucide-react"

const steps = [
  {
    icon: BarChart3,
    title: "Track & Analyze",
    description: "Automatically categorize your expenses and get AI-powered spending insights in real-time.",
  },
  {
    icon: Lightbulb,
    title: "Smart Recommendations",
    description: "Receive personalized investment recommendations based on your goals and risk profile.",
  },
  {
    icon: Target,
    title: "Set Goals",
    description: "Define your financial goals and create a personalized roadmap to achieve them.",
  },
  {
    icon: TrendingUp,
    title: "Grow Wealth",
    description: "Monitor your portfolio growth with real-time analytics and expert guidance.",
  },
]

export default function HowItWorks() {
  return (
    <section className="py-20 bg-muted/50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-foreground mb-4">How WiseWealth Works</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            A simple yet powerful approach to transform your financial journey
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => {
            const Icon = step.icon
            return (
              <div key={index} className="relative">
                <div className="flex flex-col items-center text-center">
                  <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                    <Icon className="w-8 h-8 text-primary" />
                  </div>
                  <h3 className="text-lg font-semibold text-foreground mb-2">{step.title}</h3>
                  <p className="text-sm text-muted-foreground">{step.description}</p>
                </div>
                {index < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-8 left-full w-8 h-0.5 bg-gradient-to-r from-primary to-transparent" />
                )}
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
