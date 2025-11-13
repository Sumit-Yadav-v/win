'use client';
import { Button } from "@/components/ui/button"
import { Sparkles, ArrowRight } from "lucide-react"

export default function Hero() {
  return (
    <section className="relative min-h-screen bg-gradient-to-br from-primary via-primary to-primary/90 flex items-center justify-center overflow-hidden">
      <div
        className="absolute inset-0 opacity-15"
        style={{
          backgroundImage: `url('/people-climbing-stairs-success-financial-growth.jpg')`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      />

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center py-20">
        <div className="mb-6 inline-flex items-center gap-2 bg-primary-foreground/10 backdrop-blur px-4 py-2 rounded-full border border-primary-foreground/20">
          <Sparkles size={16} className="text-accent" />
          <span className="text-primary-foreground text-sm font-medium">AI-Powered Personal Finance Platform</span>
        </div>

        <h1 className="text-balance text-5xl md:text-6xl lg:text-7xl font-bold text-primary-foreground mb-6 leading-tight">
          Track. Save. Invest. Grow.
        </h1>

        <p className="text-balance text-lg md:text-xl text-primary-foreground/90 mb-8 max-w-2xl mx-auto leading-relaxed">
          Your intelligent personal finance companion. Automate expense tracking, get AI investment recommendations, and
          achieve your financial goals faster.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
          <Button size="lg" className="bg-accent hover:bg-accent/90 text-primary font-semibold gap-2">
            Start Free Trial <ArrowRight size={18} />
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="border-primary-foreground text-primary-foreground hover:bg-primary-foreground/10 bg-transparent"
          >
            Watch Demo
          </Button>
        </div>

        <div className="grid grid-cols-3 gap-6 text-primary-foreground/80">
          <div>
            <p className="text-2xl font-bold">50K+</p>
            <p className="text-sm">Active Users</p>
          </div>
          <div>
            <p className="text-2xl font-bold">₹500Cr+</p>
            <p className="text-sm">Assets Managed</p>
          </div>
          <div>
            <p className="text-2xl font-bold">4.8★</p>
            <p className="text-sm">User Rating</p>
          </div>
        </div>
      </div>
    </section>
  )
}
