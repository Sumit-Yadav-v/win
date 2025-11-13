import Navbar from "@/components/navbar"
import Footer from "@/components/footer"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { CheckCircle, BarChart3, Users, Zap } from "lucide-react"

export const metadata = {
  title: "Enterprise Solutions - WiseWealth",
  description: "Corporate partnerships, HR integrations, and enterprise wealth management solutions.",
}

const enterpriseFeatures = [
  {
    icon: Users,
    title: "Employee Engagement",
    description: "Boost employee satisfaction with financial wellness programs",
  },
  {
    icon: Zap,
    title: "Seamless Integration",
    description: "Easy integration with your HR and payroll systems",
  },
  {
    icon: BarChart3,
    title: "Analytics Dashboard",
    description: "Track employee financial health and engagement metrics",
  },
]

const benefits = [
  "Improved employee retention and satisfaction",
  "Reduced financial stress-related absenteeism",
  "Enhanced employer brand and benefits package",
  "Customizable financial wellness programs",
  "White-label solutions available",
  "Dedicated enterprise support",
]

export default function EnterprisePage() {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      <section className="py-12 md:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12 text-center">
            <h1 className="text-4xl font-bold tracking-tight text-foreground">Enterprise Solutions</h1>
            <p className="mt-4 text-lg text-muted-foreground">
              Empower your employees with AI-driven financial wellness programs
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 mb-16">
            {enterpriseFeatures.map((feature, index) => {
              const IconComponent = feature.icon
              return (
                <Card key={index}>
                  <CardContent className="pt-6">
                    <div className="mb-4">
                      <IconComponent className="w-12 h-12 text-primary" />
                    </div>
                    <h3 className="text-lg font-semibold text-foreground mb-2">{feature.title}</h3>
                    <p className="text-muted-foreground">{feature.description}</p>
                  </CardContent>
                </Card>
              )
            })}
          </div>

          <div className="grid md:grid-cols-2 gap-8 mb-16">
            <div>
              <h2 className="text-3xl font-bold text-foreground mb-6">Why Choose WiseWealth for Your Organization?</h2>
              <div className="space-y-4">
                {benefits.map((benefit, index) => (
                  <div key={index} className="flex gap-3">
                    <CheckCircle className="w-6 h-6 text-accent flex-shrink-0 mt-0.5" />
                    <p className="text-foreground">{benefit}</p>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <Card>
                <CardHeader>
                  <CardTitle>Enterprise Inquiry</CardTitle>
                  <CardDescription>Get in touch for custom solutions</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="company">Company Name</Label>
                    <Input id="company" placeholder="Your company" />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="contact-name">Contact Person</Label>
                    <Input id="contact-name" placeholder="Full name" />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="contact-email">Email</Label>
                    <Input id="contact-email" type="email" placeholder="your@company.com" />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="employees">Number of Employees</Label>
                    <select
                      id="employees"
                      className="w-full px-3 py-2 border border-border rounded-md bg-background text-foreground"
                    >
                      <option>50-100</option>
                      <option>100-500</option>
                      <option>500-1000</option>
                      <option>1000+</option>
                    </select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="interest">Area of Interest</Label>
                    <select
                      id="interest"
                      className="w-full px-3 py-2 border border-border rounded-md bg-background text-foreground"
                    >
                      <option>Employee Benefits</option>
                      <option>HR Integration</option>
                      <option>Financial Wellness</option>
                      <option>Retirement Planning</option>
                      <option>Custom Solution</option>
                    </select>
                  </div>

                  <Button className="w-full bg-primary hover:bg-primary/90 text-primary-foreground py-6">
                    Request Enterprise Demo
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>

          <div className="rounded-lg bg-gradient-to-r from-primary/10 to-accent/10 border border-primary/20 p-8 text-center">
            <h2 className="text-2xl font-bold text-foreground mb-4">Ready to Transform Employee Financial Wellness?</h2>
            <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
              Our enterprise team is ready to discuss how WiseWealth can benefit your organization with custom solutions
              and dedicated support.
            </p>
            <Button className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-6 text-lg">
              Schedule Enterprise Meeting
            </Button>
          </div>
        </div>
      </section>
      <Footer />
    </main>
  )
}
