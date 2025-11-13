import Navbar from "@/components/navbar"
import Footer from "@/components/footer"
import { SIPCalculator } from "@/components/calculators/sip-calculator"
import { EMICalculator } from "@/components/calculators/emi-calculator"
import { CompoundInterestCalculator } from "@/components/calculators/compound-interest"

export const metadata = {
  title: "Financial Calculators - WiseWealth",
  description: "SIP, EMI, and Compound Interest calculators to help you plan your investments and loans.",
}

export default function CalculatorsPage() {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      <section className="py-12 md:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12 text-center">
            <h1 className="text-4xl font-bold tracking-tight text-foreground">Financial Calculators</h1>
            <p className="mt-4 text-lg text-muted-foreground">
              Plan your investments and loans with our interactive calculators
            </p>
          </div>

          <div className="space-y-8">
            <SIPCalculator />
            <EMICalculator />
            <CompoundInterestCalculator />
          </div>
        </div>
      </section>
      <Footer />
    </main>
  )
}
