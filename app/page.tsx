'use client';
import Navbar from "@/components/navbar"
import Hero from "@/components/hero"
import Features from "@/components/features"
import HowItWorks from "@/components/how-it-works"
import Pricing from "@/components/pricing"
import Testimonials from "@/components/testimonials"
import FAQ from "@/components/faq"
import DemoRequest from "@/components/demo-request"
import Team from "@/components/team"
import Footer from "@/components/footer"
import { Button } from "@/components/ui/button"
import Link from "next/link"

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      <Hero />
      <HowItWorks />
      <Features />
      <section className="py-12 md:py-20 bg-secondary/5">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold tracking-tight text-foreground mb-4">Explore Our Tools & Resources</h2>
            <p className="text-lg text-muted-foreground">Everything you need to make smarter financial decisions</p>
          </div>
          <div className="grid md:grid-cols-4 gap-6">
            <Link href="/calculators">
              <div className="bg-card rounded-lg p-6 border border-border hover:shadow-lg transition cursor-pointer h-full">
                <h3 className="text-lg font-semibold text-foreground mb-2">Financial Calculators</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  SIP, EMI, Compound Interest calculators to plan your finances
                </p>
                <Button variant="outline" size="sm">
                  Explore
                </Button>
              </div>
            </Link>
            <Link href="/risk-simulator">
              <div className="bg-card rounded-lg p-6 border border-border hover:shadow-lg transition cursor-pointer h-full">
                <h3 className="text-lg font-semibold text-foreground mb-2">Risk Simulator</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  Visualize different investment strategies and portfolios
                </p>
                <Button variant="outline" size="sm">
                  Explore
                </Button>
              </div>
            </Link>
            <Link href="/blog">
              <div className="bg-card rounded-lg p-6 border border-border hover:shadow-lg transition cursor-pointer h-full">
                <h3 className="text-lg font-semibold text-foreground mb-2">Blog & Insights</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  Expert tips on investing, budgeting, and wealth building
                </p>
                <Button variant="outline" size="sm">
                  Read Articles
                </Button>
              </div>
            </Link>
            <Link href="/case-studies">
              <div className="bg-card rounded-lg p-6 border border-border hover:shadow-lg transition cursor-pointer h-full">
                <h3 className="text-lg font-semibold text-foreground mb-2">Success Stories</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  See how real users transformed their finances with WiseWealth
                </p>
                <Button variant="outline" size="sm">
                  View Stories
                </Button>
              </div>
            </Link>
          </div>
        </div>
      </section>
      <Pricing />
      <Testimonials />
      <FAQ />
      <DemoRequest />
      <Team />
      <Footer />
    </main>
  )
}
