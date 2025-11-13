import { Button } from "@/components/ui/button"

export default function Welcome() {
  return (
    <section className="py-20 bg-navy/5">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-br from-accent/20 to-accent/5 border border-accent/30 rounded-2xl p-12 text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">Welcome to WiseWealth</h2>

          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto leading-relaxed">
            Start your investment journey with our comprehensive platform. Access professional-grade tools, educational
            resources, and a supportive community of investors.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-navy hover:bg-navy/90">
              Get Started Today
            </Button>
            <Button size="lg" variant="outline">
              Watch Demo
            </Button>
          </div>

          <div className="mt-12 pt-12 border-t border-accent/20 grid md:grid-cols-3 gap-8">
            <div>
              <div className="text-3xl font-bold text-navy mb-2">50K+</div>
              <p className="text-muted-foreground">Active Investors</p>
            </div>
            <div>
              <div className="text-3xl font-bold text-navy mb-2">$2B+</div>
              <p className="text-muted-foreground">Assets Managed</p>
            </div>
            <div>
              <div className="text-3xl font-bold text-navy mb-2">24/7</div>
              <p className="text-muted-foreground">Market Coverage</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
