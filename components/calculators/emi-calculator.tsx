"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts"

export function EMICalculator() {
  const [principal, setPrincipal] = useState(500000)
  const [ratePerAnnum, setRatePerAnnum] = useState(8.5)
  const [tenure, setTenure] = useState(15)

  const monthlyRate = ratePerAnnum / 12 / 100
  const months = tenure * 12

  const emi = (principal * monthlyRate * (1 + monthlyRate) ** months) / ((1 + monthlyRate) ** months - 1)
  const totalPayable = emi * months
  const totalInterest = totalPayable - principal

  const amortizationData = []
  let balance = principal
  for (let i = 1; i <= months; i += months / 12) {
    const monthInt = Math.round(i)
    const interestPayment = balance * monthlyRate
    const principalPayment = emi - interestPayment
    balance -= principalPayment
    amortizationData.push({
      month: monthInt,
      interest: interestPayment,
      principal: principalPayment,
    })
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>EMI Calculator</CardTitle>
        <CardDescription>Calculate your Equated Monthly Installment</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="grid gap-4 sm:grid-cols-3">
          <div className="space-y-2">
            <Label htmlFor="principal">Loan Amount (₹)</Label>
            <Input
              id="principal"
              type="number"
              min="100000"
              max="10000000"
              value={principal}
              onChange={(e) => setPrincipal(Number(e.target.value))}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="rate">Rate of Interest (% p.a.)</Label>
            <Input
              id="rate"
              type="number"
              min="1"
              max="25"
              step="0.1"
              value={ratePerAnnum}
              onChange={(e) => setRatePerAnnum(Number(e.target.value))}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="tenure">Tenure (Years)</Label>
            <Input
              id="tenure"
              type="number"
              min="1"
              max="30"
              value={tenure}
              onChange={(e) => setTenure(Number(e.target.value))}
            />
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-4 rounded-lg bg-accent/10 p-4">
          <div>
            <p className="text-sm text-muted-foreground">Monthly EMI</p>
            <p className="text-2xl font-bold text-primary">₹{Math.round(emi).toLocaleString("en-IN")}</p>
          </div>
          <div>
            <p className="text-sm text-muted-foreground">Total Interest</p>
            <p className="text-2xl font-bold text-destructive">₹{Math.round(totalInterest).toLocaleString("en-IN")}</p>
          </div>
          <div>
            <p className="text-sm text-muted-foreground">Total Payable</p>
            <p className="text-2xl font-bold">₹{Math.round(totalPayable).toLocaleString("en-IN")}</p>
          </div>
          <div>
            <p className="text-sm text-muted-foreground">Tenure</p>
            <p className="text-2xl font-bold">{months} months</p>
          </div>
        </div>

        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={amortizationData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip
                formatter={(value) => `₹${Math.round(value).toLocaleString("en-IN")}`}
                contentStyle={{ backgroundColor: "var(--card)", border: "1px solid var(--border)" }}
              />
              <Legend />
              <Bar dataKey="principal" stackId="a" fill="var(--chart-2)" name="Principal" />
              <Bar dataKey="interest" stackId="a" fill="var(--chart-1)" name="Interest" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  )
}
