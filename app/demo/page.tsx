import Navbar from "@/components/navbar"
import Footer from "@/components/footer"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { CheckCircle } from "lucide-react"

export const metadata = {
  title: "Book Demo - WiseWealth",
  description: "Schedule a personalized demo of WiseWealth. See how we can transform your finances.",
}

const demoFeatures = [
  "Personalized AI-driven financial recommendations",
  "Interactive expense tracking dashboard",
  "Goal-based investment planning",
  "Portfolio risk assessment",
  "Custom wealth-building strategy",
  "Q&A with our financial experts",
]

export default function DemoPage() {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      <section className="py-12 md:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12 text-center">
            <h1 className="text-4xl font-bold tracking-tight text-foreground">Book Your Demo</h1>
            <p className="mt-4 text-lg text-muted-foreground">
              Experience WiseWealth's AI-powered wealth management platform firsthand
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 mb-12">
            {demoFeatures.map((feature, index) => (
              <div key={index} className="flex gap-3">
                <CheckCircle className="w-6 h-6 text-accent flex-shrink-0 mt-1" />
                <p className="text-foreground">{feature}</p>
              </div>
            ))}
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <Card>
              <CardHeader>
                <CardTitle>Demo Details</CardTitle>
                <CardDescription>What to expect</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <h4 className="font-semibold text-foreground mb-2">Duration</h4>
                  <p className="text-muted-foreground">30-45 minutes</p>
                </div>
                <div>
                  <h4 className="font-semibold text-foreground mb-2">Format</h4>
                  <p className="text-muted-foreground">One-on-one video call with our team</p>
                </div>
                <div>
                  <h4 className="font-semibold text-foreground mb-2">What You'll See</h4>
                  <ul className="text-muted-foreground space-y-2">
                    <li>• Live dashboard walkthrough</li>
                    <li>• Personalized recommendations</li>
                    <li>• Goal tracking & planning</li>
                    <li>• Investment analysis tools</li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-semibold text-foreground mb-2">No Credit Card Required</h4>
                  <p className="text-muted-foreground">100% free, no obligations</p>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Schedule Demo</CardTitle>
                <CardDescription>Choose your preferred time</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="name-demo">Full Name</Label>
                  <Input id="name-demo" placeholder="Your name" />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email-demo">Email Address</Label>
                  <Input id="email-demo" type="email" placeholder="your@email.com" />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="phone-demo">Phone Number</Label>
                  <Input id="phone-demo" type="tel" placeholder="+91 XXXXXXXXXX" />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="date">Preferred Date</Label>
                  <Input id="date" type="date" />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="time">Preferred Time</Label>
                  <select
                    id="time"
                    className="w-full px-3 py-2 border border-border rounded-md bg-background text-foreground"
                  >
                    <option>10:00 AM - 10:30 AM</option>
                    <option>10:30 AM - 11:00 AM</option>
                    <option>2:00 PM - 2:30 PM</option>
                    <option>2:30 PM - 3:00 PM</option>
                    <option>4:00 PM - 4:30 PM</option>
                  </select>
                </div>

                <Button className="w-full bg-primary hover:bg-primary/90 text-primary-foreground py-6">
                  Confirm Demo Booking
                </Button>

                <p className="text-xs text-muted-foreground text-center">
                  We'll send you a meeting link via email 1 hour before the demo
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
      <Footer />
    </main>
  )
}
