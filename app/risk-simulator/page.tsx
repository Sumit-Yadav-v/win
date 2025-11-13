import Navbar from "@/components/navbar"
import Footer from "@/components/footer"
import { RiskSimulator } from "@/components/risk-simulator"

export const metadata = {
  title: "Risk Simulator - WiseWealth",
  description: "Explore different investment strategies and portfolio allocations based on your risk tolerance.",
}

export default function RiskSimulatorPage() {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      <section className="py-12 md:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12 text-center">
            <h1 className="text-4xl font-bold tracking-tight text-foreground">Risk & Portfolio Simulator</h1>
            <p className="mt-4 text-lg text-muted-foreground">
              Visualize how different investment strategies perform over time
            </p>
          </div>
          <RiskSimulator />
        </div>
      </section>
      <Footer />
    </main>
  )
}
