"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, LineChart, Line } from "recharts"

export function SIPCalculator() {
  const [monthlyAmount, setMonthlyAmount] = useState(5000)
  const [annualReturn, setAnnualReturn] = useState(12)
  const [years, setYears] = useState(10)

  const monthlyRate = annualReturn / 12 / 100
  const months = years * 12

  const futureValue = monthlyAmount * (((1 + monthlyRate) ** months - 1) / monthlyRate) * (1 + monthlyRate)
  const totalInvested = monthlyAmount * months
  const gains = futureValue - totalInvested

  const chartData = []
  const balance = 0
  for (let i = 0; i <= months; i += 12) {
    const m = i
    const monthlyBalance = monthlyAmount * (((1 + monthlyRate) ** m - 1) / monthlyRate)
    chartData.push({
      month: i / 12,
      invested: (monthlyAmount * i).toFixed(0),
      value: monthlyBalance.toFixed(0),
    })
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>SIP Calculator</CardTitle>
          <CardDescription>Calculate your Systematic Investment Plan returns</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid gap-4 sm:grid-cols-3">
            <div className="space-y-2">
              <Label htmlFor="monthly">Monthly Investment (₹)</Label>
              <Input
                id="monthly"
                type="number"
                min="100"
                max="1000000"
                value={monthlyAmount}
                onChange={(e) => setMonthlyAmount(Number(e.target.value))}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="return">Annual Return (%)</Label>
              <Input
                id="return"
                type="number"
                min="1"
                max="50"
                step="0.5"
                value={annualReturn}
                onChange={(e) => setAnnualReturn(Number(e.target.value))}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="years">Investment Period (Years)</Label>
              <Input
                id="years"
                type="number"
                min="1"
                max="50"
                value={years}
                onChange={(e) => setYears(Number(e.target.value))}
              />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-3 rounded-lg bg-accent/10 p-4">
            <div>
              <p className="text-sm text-muted-foreground">Total Invested</p>
              <p className="text-2xl font-bold text-foreground">₹{totalInvested.toLocaleString("en-IN")}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Total Returns</p>
              <p className="text-2xl font-bold text-accent">₹{gains.toLocaleString("en-IN")}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Total Value</p>
              <p className="text-2xl font-bold text-primary">₹{futureValue.toLocaleString("en-IN")}</p>
            </div>
          </div>

          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" label={{ value: "Years", position: "insideBottom", offset: -5 }} />
                <YAxis />
                <Tooltip
                  formatter={(value) => `₹${Number(value).toLocaleString("en-IN")}`}
                  contentStyle={{ backgroundColor: "var(--card)", border: "1px solid var(--border)" }}
                />
                <Legend />
                <Line type="monotone" dataKey="invested" stroke="var(--chart-1)" name="Amount Invested" />
                <Line type="monotone" dataKey="value" stroke="var(--chart-2)" name="Portfolio Value" />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
