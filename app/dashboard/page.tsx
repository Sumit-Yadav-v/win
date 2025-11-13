"use client"

import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
  AreaChart,
  Area,
} from "recharts"
import { Button } from "@/components/ui/button"
import { TrendingUp, Wallet, Settings, LogOut, TrendingDown, DollarSign } from "lucide-react"
import Link from "next/link"

const portfolioData = [
  { month: "Jan", value: 45000 },
  { month: "Feb", value: 48000 },
  { month: "Mar", value: 52000 },
  { month: "Apr", value: 55000 },
  { month: "May", value: 58000 },
  { month: "Jun", value: 62000 },
]

const assetAllocation = [
  { name: "Stocks", value: 45, color: "#0066cc" },
  { name: "Mutual Funds", value: 35, color: "#00d9ff" },
  { name: "Bonds", value: 15, color: "#9333ea" },
  { name: "Gold", value: 5, color: "#f59e0b" },
]

const recentTransactions = [
  { id: 1, description: "HDFC Bank Stock Purchase", amount: "-₹5,000", date: "Today", type: "buy" },
  { id: 2, description: "Dividend Received - TCS", amount: "+₹1,250", date: "Yesterday", type: "dividend" },
  { id: 3, description: "SIP - NIFTY 50 Fund", amount: "-₹2,500", date: "2 days ago", type: "sip" },
  { id: 4, description: "Mutual Fund Redemption", amount: "+₹8,750", date: "3 days ago", type: "redeem" },
]

const goals = [
  { name: "Emergency Fund", target: 50000, current: 35000, percentage: 70 },
  { name: "Home Down Payment", target: 500000, current: 280000, percentage: 56 },
  { name: "Retirement Fund", target: 1000000, current: 620000, percentage: 62 },
]

const monthlyExpenses = [
  { month: "Jan", food: 8000, transport: 3000, utilities: 2500, entertainment: 2000, other: 2500 },
  { month: "Feb", food: 8500, transport: 3200, utilities: 2500, entertainment: 2200, other: 2600 },
  { month: "Mar", food: 9000, transport: 3100, utilities: 2500, entertainment: 2100, other: 2300 },
  { month: "Apr", food: 8200, transport: 3300, utilities: 2500, entertainment: 1900, other: 2600 },
  { month: "May", food: 8800, transport: 3000, utilities: 2500, entertainment: 2300, other: 2400 },
  { month: "Jun", food: 9200, transport: 3200, utilities: 2500, entertainment: 2000, other: 2600 },
]

const netWorthData = [
  { year: "2021", value: 50000 },
  { year: "2022", value: 145000 },
  { year: "2023", value: 320000 },
  { year: "2024", value: 620000 },
]

const cashflowData = [
  { month: "Jan", income: 120000, expenses: 25000, invested: 15000 },
  { month: "Feb", income: 120000, expenses: 26500, invested: 15000 },
  { month: "Mar", income: 125000, expenses: 27200, invested: 16000 },
  { month: "Apr", income: 120000, expenses: 26000, invested: 15000 },
  { month: "May", income: 120000, expenses: 27900, invested: 15000 },
  { month: "Jun", income: 125000, expenses: 28300, invested: 16000 },
]

export default function DashboardPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-primary text-primary-foreground border-b border-primary/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-lg bg-accent/20 flex items-center justify-center">
              <span className="text-accent font-bold">W</span>
            </div>
            <span className="text-xl font-bold hidden sm:inline">WiseWealth Dashboard</span>
          </div>
          <div className="flex items-center gap-4">
            <button className="p-2 hover:bg-primary-foreground/10 rounded-lg transition">
              <Settings size={20} />
            </button>
            <Link href="/">
              <button className="p-2 hover:bg-primary-foreground/10 rounded-lg transition">
                <LogOut size={20} />
              </button>
            </Link>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-foreground mb-2">Welcome Back, Rahul!</h1>
          <p className="text-muted-foreground">Here's your financial overview</p>
        </div>

        {/* Key Metrics */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          <div className="bg-card rounded-lg p-6 border border-border">
            <div className="flex items-center justify-between mb-2">
              <p className="text-muted-foreground text-sm font-medium">Total Portfolio</p>
              <Wallet className="w-5 h-5 text-primary" />
            </div>
            <p className="text-3xl font-bold text-foreground">₹62,000</p>
            <p className="text-sm text-green-600 mt-2">+₹8,500 (15.9%) this month</p>
          </div>

          <div className="bg-card rounded-lg p-6 border border-border">
            <div className="flex items-center justify-between mb-2">
              <p className="text-muted-foreground text-sm font-medium">Monthly Savings</p>
              <TrendingUp className="w-5 h-5 text-primary" />
            </div>
            <p className="text-3xl font-bold text-foreground">₹8,500</p>
            <p className="text-sm text-green-600 mt-2">On track with budget</p>
          </div>

          <div className="bg-card rounded-lg p-6 border border-border">
            <div className="flex items-center justify-between mb-2">
              <p className="text-muted-foreground text-sm font-medium">Net Worth</p>
              <DollarSign className="w-5 h-5 text-primary" />
            </div>
            <p className="text-3xl font-bold text-foreground">₹6.2L</p>
            <p className="text-sm text-green-600 mt-2">+₹3L (93%) YoY growth</p>
          </div>

          <div className="bg-card rounded-lg p-6 border border-border">
            <div className="flex items-center justify-between mb-2">
              <p className="text-muted-foreground text-sm font-medium">Monthly Expenses</p>
              <TrendingDown className="w-5 h-5 text-destructive" />
            </div>
            <p className="text-3xl font-bold text-foreground">₹28.3K</p>
            <p className="text-sm text-amber-600 mt-2">22.6% of income</p>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 mb-8">
          {/* Net Worth Growth */}
          <div className="bg-card rounded-lg p-6 border border-border">
            <h2 className="text-lg font-bold text-foreground mb-4">Net Worth Growth</h2>
            <ResponsiveContainer width="100%" height={280}>
              <AreaChart data={netWorthData}>
                <defs>
                  <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#0066cc" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#0066cc" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                <XAxis dataKey="year" stroke="var(--muted-foreground)" />
                <YAxis stroke="var(--muted-foreground)" />
                <Tooltip
                  formatter={(value) => `₹${value.toLocaleString()}`}
                  contentStyle={{
                    backgroundColor: "var(--card)",
                    border: "1px solid var(--border)",
                  }}
                />
                <Area
                  type="monotone"
                  dataKey="value"
                  stroke="#0066cc"
                  fillOpacity={1}
                  fill="url(#colorValue)"
                  strokeWidth={2}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          {/* Monthly Cashflow */}
          <div className="bg-card rounded-lg p-6 border border-border">
            <h2 className="text-lg font-bold text-foreground mb-4">Monthly Cashflow Analysis</h2>
            <ResponsiveContainer width="100%" height={280}>
              <BarChart data={cashflowData}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                <XAxis dataKey="month" stroke="var(--muted-foreground)" />
                <YAxis stroke="var(--muted-foreground)" />
                <Tooltip
                  formatter={(value) => `₹${value.toLocaleString()}`}
                  contentStyle={{
                    backgroundColor: "var(--card)",
                    border: "1px solid var(--border)",
                  }}
                />
                <Legend />
                <Bar dataKey="income" fill="#10b981" name="Income" />
                <Bar dataKey="expenses" fill="#ef4444" name="Expenses" />
                <Bar dataKey="invested" fill="#0066cc" name="Invested" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8 mb-8">
          {/* Portfolio Growth Chart */}
          <div className="lg:col-span-2 bg-card rounded-lg p-6 border border-border">
            <h2 className="text-lg font-bold text-foreground mb-4">Portfolio Growth</h2>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={portfolioData}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                <XAxis dataKey="month" stroke="var(--muted-foreground)" />
                <YAxis stroke="var(--muted-foreground)" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "var(--card)",
                    border: "1px solid var(--border)",
                  }}
                />
                <Line
                  type="monotone"
                  dataKey="value"
                  stroke="#0066cc"
                  strokeWidth={2}
                  dot={{ fill: "#0066cc", r: 5 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>

          {/* Asset Allocation */}
          <div className="bg-card rounded-lg p-6 border border-border">
            <h2 className="text-lg font-bold text-foreground mb-4">Asset Allocation</h2>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie data={assetAllocation} cx="50%" cy="50%" innerRadius={60} outerRadius={100} dataKey="value">
                  {assetAllocation.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
            <div className="mt-4 space-y-2">
              {assetAllocation.map((asset) => (
                <div key={asset.name} className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full" style={{ backgroundColor: asset.color }}></div>
                    <span className="text-muted-foreground">{asset.name}</span>
                  </div>
                  <span className="font-semibold text-foreground">{asset.value}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="bg-card rounded-lg p-6 border border-border mb-8">
          <h2 className="text-lg font-bold text-foreground mb-4">Expense Breakdown</h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={monthlyExpenses}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
              <XAxis dataKey="month" stroke="var(--muted-foreground)" />
              <YAxis stroke="var(--muted-foreground)" />
              <Tooltip
                formatter={(value) => `₹${value.toLocaleString()}`}
                contentStyle={{
                  backgroundColor: "var(--card)",
                  border: "1px solid var(--border)",
                }}
              />
              <Legend />
              <Bar dataKey="food" stackId="a" fill="#8b5cf6" name="Food" />
              <Bar dataKey="transport" stackId="a" fill="#06b6d4" name="Transport" />
              <Bar dataKey="utilities" stackId="a" fill="#f59e0b" name="Utilities" />
              <Bar dataKey="entertainment" stackId="a" fill="#ec4899" name="Entertainment" />
              <Bar dataKey="other" stackId="a" fill="#6b7280" name="Other" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Financial Goals */}
          <div className="bg-card rounded-lg p-6 border border-border">
            <h2 className="text-lg font-bold text-foreground mb-6">Financial Goals</h2>
            <div className="space-y-6">
              {goals.map((goal, idx) => (
                <div key={idx}>
                  <div className="flex items-center justify-between mb-2">
                    <p className="font-medium text-foreground">{goal.name}</p>
                    <p className="text-sm text-muted-foreground">
                      ₹{goal.current.toLocaleString()} / ₹{goal.target.toLocaleString()}
                    </p>
                  </div>
                  <div className="w-full bg-muted rounded-full h-2">
                    <div
                      className="bg-primary rounded-full h-2 transition-all"
                      style={{ width: `${goal.percentage}%` }}
                    ></div>
                  </div>
                  <p className="text-xs text-muted-foreground mt-1">{goal.percentage}% Complete</p>
                </div>
              ))}
            </div>
          </div>

          {/* Recent Transactions */}
          <div className="bg-card rounded-lg p-6 border border-border">
            <h2 className="text-lg font-bold text-foreground mb-4">Recent Transactions</h2>
            <div className="space-y-4">
              {recentTransactions.map((txn) => (
                <div
                  key={txn.id}
                  className="flex items-center justify-between py-3 border-b border-border last:border-0"
                >
                  <div>
                    <p className="font-medium text-foreground text-sm">{txn.description}</p>
                    <p className="text-xs text-muted-foreground">{txn.date}</p>
                  </div>
                  <p
                    className={`font-semibold ${txn.type === "buy" || txn.type === "sip" ? "text-red-600" : "text-green-600"}`}
                  >
                    {txn.amount}
                  </p>
                </div>
              ))}
            </div>
            <Button variant="outline" className="w-full mt-4 bg-transparent">
              View All Transactions
            </Button>
          </div>
        </div>

        {/* AI Recommendations */}
        <div className="mt-8 bg-gradient-to-br from-primary/10 to-secondary/10 rounded-lg p-6 border border-primary/20">
          <h2 className="text-lg font-bold text-foreground mb-4">AI Recommendations</h2>
          <div className="grid md:grid-cols-2 gap-4">
            <div className="bg-card rounded-lg p-4 border border-border">
              <p className="font-semibold text-foreground mb-2">Increase Emergency Fund</p>
              <p className="text-sm text-muted-foreground mb-3">
                Your emergency fund is at 70% of your target. Consider increasing monthly allocation by ₹1,000.
              </p>
              <Button size="sm" className="bg-primary hover:bg-primary/90 text-primary-foreground">
                Review Recommendation
              </Button>
            </div>
            <div className="bg-card rounded-lg p-4 border border-border">
              <p className="font-semibold text-foreground mb-2">Rebalance Portfolio</p>
              <p className="text-sm text-muted-foreground mb-3">
                Your stock allocation is 5% above your target. Consider moving ₹3,100 to bonds.
              </p>
              <Button size="sm" className="bg-primary hover:bg-primary/90 text-primary-foreground">
                Rebalance Now
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
