"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Slider } from "@/components/ui/slider"
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts"

interface Portfolio {
  name: string
  stocks: number
  bonds: number
  cash: number
  expectedReturn: number
  risk: number
  color: string
}

export function RiskSimulator() {
  const [riskTolerance, setRiskTolerance] = useState(50)
  const [investmentAmount, setInvestmentAmount] = useState(500000)

  const portfolios: Portfolio[] = [
    {
      name: "Conservative",
      stocks: 30,
      bonds: 50,
      cash: 20,
      expectedReturn: 6.5,
      risk: 8,
      color: "#4CAF50",
    },
    {
      name: "Moderate",
      stocks: 50,
      bonds: 40,
      cash: 10,
      expectedReturn: 8.5,
      risk: 12,
      color: "#2196F3",
    },
    {
      name: "Aggressive",
      stocks: 80,
      bonds: 15,
      cash: 5,
      expectedReturn: 11,
      risk: 18,
      color: "#FF9800",
    },
  ]

  const selectedPortfolio = riskTolerance <= 40 ? portfolios[0] : riskTolerance <= 70 ? portfolios[1] : portfolios[2]

  const projections = []
  for (let year = 0; year <= 20; year++) {
    const amount = investmentAmount * (1 + selectedPortfolio.expectedReturn / 100) ** year
    projections.push({
      year,
      conservative: investmentAmount * (1 + 0.065) ** year,
      moderate: investmentAmount * (1 + 0.085) ** year,
      aggressive: investmentAmount * (1 + 0.11) ** year,
    })
  }

  const allocation = [
    { name: "Stocks", value: selectedPortfolio.stocks },
    { name: "Bonds", value: selectedPortfolio.bonds },
    { name: "Cash", value: selectedPortfolio.cash },
  ]

  const colors = ["#8884d8", "#82ca9d", "#ffc658"]

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Investment Risk Simulator</CardTitle>
          <CardDescription>Explore different portfolio strategies based on your risk tolerance</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-4">
            <div>
              <Label htmlFor="risk">Risk Tolerance</Label>
              <div className="flex items-center gap-4">
                <Slider
                  id="risk"
                  min={0}
                  max={100}
                  step={5}
                  value={[riskTolerance]}
                  onValueChange={(value) => setRiskTolerance(value[0])}
                  className="flex-1"
                />
                <span className="text-sm font-semibold">{selectedPortfolio.name}</span>
              </div>
            </div>
          </div>

          <div className="rounded-lg bg-primary/10 p-4">
            <h3 className="mb-4 font-semibold">{selectedPortfolio.name} Portfolio Allocation</h3>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={allocation}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={({ name, value }) => `${name}: ${value}%`}
                      outerRadius={80}
                      fill="#8884d8"
                      dataKey="value"
                    >
                      {colors.map((color, index) => (
                        <Cell key={`cell-${index}`} fill={color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="space-y-4">
                <div>
                  <p className="text-sm text-muted-foreground">Expected Annual Return</p>
                  <p className="text-2xl font-bold text-accent">{selectedPortfolio.expectedReturn}%</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Risk Level (Volatility)</p>
                  <p className="text-2xl font-bold text-destructive">{selectedPortfolio.risk}%</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Risk-Return Ratio</p>
                  <p className="text-lg font-semibold">
                    {(selectedPortfolio.expectedReturn / selectedPortfolio.risk).toFixed(2)}x
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="h-96">
            <h3 className="mb-4 font-semibold">20-Year Portfolio Projection</h3>
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={projections}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="year" label={{ value: "Years", position: "insideBottom", offset: -5 }} />
                <YAxis />
                <Tooltip
                  formatter={(value) => `₹${Math.round(value).toLocaleString("en-IN")}`}
                  contentStyle={{ backgroundColor: "var(--card)", border: "1px solid var(--border)" }}
                />
                <Legend />
                <Line
                  type="monotone"
                  dataKey="conservative"
                  stroke="var(--chart-1)"
                  name="Conservative"
                  strokeWidth={2}
                />
                <Line type="monotone" dataKey="moderate" stroke="var(--chart-2)" name="Moderate" strokeWidth={2} />
                <Line type="monotone" dataKey="aggressive" stroke="var(--chart-3)" name="Aggressive" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </div>

          <div className="rounded-lg border-l-4 border-accent bg-accent/5 p-4">
            <p className="text-sm text-foreground">
              <strong>Disclaimer:</strong> These projections are for educational purposes only and based on historical
              averages. Actual returns may vary. Always consult a financial advisor before making investment decisions.
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
