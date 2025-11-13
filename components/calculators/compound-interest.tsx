"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts"

export function CompoundInterestCalculator() {
  const [principal, setPrincipal] = useState(100000)
  const [rate, setRate] = useState(7)
  const [years, setYears] = useState(20)
  const [compounding, setCompounding] = useState(12)

  const n = compounding
  const amount = principal * (1 + rate / 100 / n) ** (n * years)
  const ci = amount - principal

  const chartData = []
  for (let i = 0; i <= years; i++) {
    const val = principal * (1 + rate / 100 / n) ** (n * i)
    chartData.push({
      year: i,
      amount: val,
      interest: val - principal,
    })
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Compound Interest Calculator</CardTitle>
        <CardDescription>Watch your money grow with the power of compounding</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="grid gap-4 sm:grid-cols-4">
          <div className="space-y-2">
            <Label htmlFor="principal-ci">Principal Amount (₹)</Label>
            <Input
              id="principal-ci"
              type="number"
              min="1000"
              value={principal}
              onChange={(e) => setPrincipal(Number(e.target.value))}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="rate-ci">Rate of Interest (%)</Label>
            <Input
              id="rate-ci"
              type="number"
              min="0"
              max="50"
              step="0.1"
              value={rate}
              onChange={(e) => setRate(Number(e.target.value))}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="years-ci">Time Period (Years)</Label>
            <Input
              id="years-ci"
              type="number"
              min="1"
              max="50"
              value={years}
              onChange={(e) => setYears(Number(e.target.value))}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="compounding">Compounding (times/year)</Label>
            <Input
              id="compounding"
              type="number"
              min="1"
              max="365"
              value={compounding}
              onChange={(e) => setCompounding(Number(e.target.value))}
            />
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-3 rounded-lg bg-accent/10 p-4">
          <div>
            <p className="text-sm text-muted-foreground">Principal</p>
            <p className="text-2xl font-bold">₹{principal.toLocaleString("en-IN")}</p>
          </div>
          <div>
            <p className="text-sm text-muted-foreground">Compound Interest</p>
            <p className="text-2xl font-bold text-accent">
              ₹{ci.toLocaleString("en-IN", { maximumFractionDigits: 0 })}
            </p>
          </div>
          <div>
            <p className="text-sm text-muted-foreground">Total Amount</p>
            <p className="text-2xl font-bold text-primary">
              ₹{amount.toLocaleString("en-IN", { maximumFractionDigits: 0 })}
            </p>
          </div>
        </div>

        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="year" label={{ value: "Years", position: "insideBottom", offset: -5 }} />
              <YAxis />
              <Tooltip
                formatter={(value) => `₹${Number(value).toLocaleString("en-IN", { maximumFractionDigits: 0 })}`}
                contentStyle={{ backgroundColor: "var(--card)", border: "1px solid var(--border)" }}
              />
              <Legend />
              <Line type="monotone" dataKey="amount" stroke="var(--chart-2)" name="Total Amount" strokeWidth={2} />
              <Line type="monotone" dataKey="interest" stroke="var(--chart-1)" name="Interest Earned" />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  )
}
