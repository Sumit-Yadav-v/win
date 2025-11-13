import Navbar from "@/components/navbar"
import Footer from "@/components/footer"
import { CaseStudyCard } from "@/components/case-study-card"

export const metadata = {
  title: "Case Studies - WiseWealth",
  description: "Read success stories from WiseWealth users who transformed their finances.",
}

const caseStudies = [
  {
    name: "Priya Sharma",
    role: "Software Engineer",
    challenge:
      "Earning well but had no structured investment plan. Monthly expenses were untracked and savings were inconsistent.",
    solution:
      "Used WiseWealth to track all expenses, set up automated SIPs, and created a 20-year wealth-building plan with clear milestones.",
    results: [
      { label: "Monthly Savings", before: 15000, after: 35000 },
      { label: "Invested Amount (Annual)", before: 20000, after: 150000 },
      { label: "Portfolio Value (After 3 Years)", before: 0, after: 520000 },
    ],
    achievement: "Built ₹5.2 lakh portfolio in 3 years with consistent wealth-building habits",
    roi: "260% Return on Investment",
  },
  {
    name: "Rajesh Kumar",
    role: "Small Business Owner",
    challenge:
      "Running a business with irregular income made financial planning difficult. Debt management was chaotic and emergency fund was non-existent.",
    solution:
      "Leveraged WiseWealth's AI recommendations to optimize business finances, set up emergency fund, and created debt repayment strategy.",
    results: [
      { label: "Emergency Fund", before: 0, after: 300000 },
      { label: "Debt Reduced (%)", before: 100, after: 30 },
      { label: "Business Cash Flow Health", before: 40, after: 85 },
    ],
    achievement: "Reduced business debt by 70% while building ₹3 lakh emergency fund",
    roi: "Business cash flow improved by 112%",
  },
  {
    name: "Anita Patel",
    role: "Homemaker & Part-time Consultant",
    challenge:
      "Limited income but wanted to build personal wealth. No knowledge of investments or market. Fear of making wrong decisions.",
    solution:
      "Started with conservative SIP portfolio on WiseWealth. Used educational resources and talked to experts through the platform.",
    results: [
      { label: "Knowledge Score", before: 20, after: 85 },
      { label: "Invested Monthly", before: 0, after: 10000 },
      { label: "Wealth Created (2 Years)", before: 0, after: 260000 },
    ],
    achievement: "Transformed from financial novice to confident investor with ₹2.6 lakh portfolio",
    roi: "Confidence score increased 325%",
  },
  {
    name: "Vikram Singh",
    role: "Corporate Manager",
    challenge:
      "Had multiple debts from education loan and credit card. No structured plan to become debt-free. Goals were unclear.",
    solution:
      "Used WiseWealth's debt management tools and goal-setting features. Automated payments and tracked progress weekly.",
    results: [
      { label: "Total Debt", before: 800000, after: 200000 },
      { label: "Monthly Interest Paid", before: 18000, after: 4000 },
      { label: "Monthly Cash Flow Freed Up", before: 0, after: 45000 },
    ],
    achievement: "Eliminated 75% of debt in 2 years while starting investments",
    roi: "Interest savings: ₹3.36 lakh annually",
  },
  {
    name: "Deepika Gupta",
    role: "Freelance Content Creator",
    challenge:
      "Variable income with no retirement planning. Tax optimization was never done. Uncertainty about future security.",
    solution:
      "Set up smart SIP automation, optimized taxes using WiseWealth's calculator, created long-term retirement plan.",
    results: [
      { label: "Annual Tax Saved", before: 0, after: 85000 },
      { label: "Retirement Corpus (30 Year Goal)", before: 0, after: 5000000 },
      { label: "Monthly Investment", before: 0, after: 25000 },
    ],
    achievement: "Projected to build ₹50 lakh retirement corpus with tax-optimized investing",
    roi: "Tax efficiency: 18% reduction in tax liability",
  },
  {
    name: "Arjun Desai",
    role: "Young Entrepreneur",
    challenge:
      "Recently started a venture. Personal finances were tangled with business finances. No clear separation of personal wealth goals.",
    solution:
      "Used WiseWealth to create separate personal finance strategy while growing business. Set growth targets and milestones.",
    results: [
      { label: "Personal Net Worth", before: 50000, after: 850000 },
      { label: "Monthly Passive Income", before: 0, after: 15000 },
      { label: "Investment Diversification", before: 1, after: 8 },
    ],
    achievement: "Built ₹8.5 lakh personal wealth while scaling business to profitability",
    roi: "Personal wealth grew 1600% in 3 years",
  },
]

export default function CaseStudiesPage() {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      <section className="py-12 md:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12 text-center">
            <h1 className="text-4xl font-bold tracking-tight text-foreground">Success Stories</h1>
            <p className="mt-4 text-lg text-muted-foreground">
              Real people, real results. See how WiseWealth transformed their financial lives.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {caseStudies.map((study, index) => (
              <CaseStudyCard key={index} {...study} />
            ))}
          </div>
        </div>
      </section>
      <Footer />
    </main>
  )
}
