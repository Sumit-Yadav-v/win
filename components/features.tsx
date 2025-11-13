'use client';
import { Zap, Brain, Target, TrendingUp, Shield, BarChart3 } from "lucide-react"

export default function Features() {
  const features = [
    {
      icon: Brain,
      title: "AI Investment Recommendations",
      description:
        "Get personalized investment suggestions powered by machine learning based on your goals and risk profile.",
    },
    {
      icon: Zap,
      title: "Automated Expense Tracking",
      description: "Automatically categorize your expenses and identify spending patterns with our intelligent system.",
    },
    {
      icon: Target,
      title: "Goal-Based Planning",
      description: "Set financial goals and let our AI create a personalized roadmap to help you achieve them.",
    },
    {
      icon: TrendingUp,
      title: "Real-Time Portfolio Analytics",
      description: "Monitor your investments with advanced analytics, performance metrics, and growth projections.",
    },
    {
      icon: Shield,
      title: "Debt & Emergency Fund Management",
      description: "Smart tools to manage debt efficiently and build an emergency fund automatically.",
    },
    {
      icon: BarChart3,
      title: "Advanced Budgeting Tools",
      description: "Create and manage budgets intelligently with AI-powered insights and recommendations.",
    },
  ]

  return (
    <section className="py-20 bg-background">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-foreground mb-4">Powerful Features Built for You</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Everything you need to take control of your finances and build long-term wealth
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, idx) => {
            const Icon = feature.icon
            return (
              <div
                key={idx}
                className="bg-card p-8 rounded-xl border border-border hover:shadow-lg hover:border-primary/50 transition-all duration-300"
              >
                <div className="mb-4 inline-block p-3 bg-primary/10 rounded-lg">
                  <Icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-xl font-bold text-foreground mb-3">{feature.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
