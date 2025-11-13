'use client';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts"

interface CaseStudyCardProps {
  name: string
  role: string
  challenge: string
  solution: string
  results: Array<{ label: string; before: number; after: number }>
  achievement: string
  roi: string
}

export function CaseStudyCard({ name, role, challenge, solution, results, achievement, roi }: CaseStudyCardProps) {
  return (
    <Card className="flex flex-col">
      <CardHeader>
        <div className="mb-4">
          <CardTitle className="text-xl">{name}</CardTitle>
          <p className="text-sm text-muted-foreground">{role}</p>
        </div>
      </CardHeader>
      <CardContent className="space-y-6 flex-1">
        <div>
          <h4 className="mb-2 font-semibold text-sm">Challenge</h4>
          <p className="text-sm text-muted-foreground">{challenge}</p>
        </div>

        <div>
          <h4 className="mb-2 font-semibold text-sm">Solution</h4>
          <p className="text-sm text-muted-foreground">{solution}</p>
        </div>

        <div className="h-48">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={results}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="label" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="before" fill="var(--chart-1)" name="Before" />
              <Bar dataKey="after" fill="var(--chart-2)" name="After" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="rounded-lg bg-accent/10 p-4">
          <p className="text-sm font-semibold text-accent">{achievement}</p>
          <p className="text-2xl font-bold text-primary">{roi}</p>
        </div>
      </CardContent>
    </Card>
  )
}
