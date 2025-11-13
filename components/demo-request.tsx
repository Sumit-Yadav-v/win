'use client';
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"

export default function DemoRequest() {
  return (
    <section className="py-20 bg-primary text-primary-foreground">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-4xl font-bold mb-6">Ready to Transform Your Finances?</h2>
            <p className="text-lg opacity-90 mb-8">
              Schedule a personalized demo with our experts to see how WiseWealth can help you achieve your financial
              goals.
            </p>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <div className="w-6 h-6 rounded-full bg-primary-foreground/20 flex items-center justify-center mt-1 flex-shrink-0">
                  <span className="text-sm font-semibold">✓</span>
                </div>
                <span>15-minute personalized demo</span>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-6 h-6 rounded-full bg-primary-foreground/20 flex items-center justify-center mt-1 flex-shrink-0">
                  <span className="text-sm font-semibold">✓</span>
                </div>
                <span>No credit card required</span>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-6 h-6 rounded-full bg-primary-foreground/20 flex items-center justify-center mt-1 flex-shrink-0">
                  <span className="text-sm font-semibold">✓</span>
                </div>
                <span>Expert guidance tailored to your needs</span>
              </div>
            </div>
          </div>

          <div className="bg-card text-foreground rounded-lg p-8">
            <form className="space-y-4">
              <div>
                <label className="text-sm font-medium mb-2 block">Full Name</label>
                <Input placeholder="Your name" />
              </div>
              <div>
                <label className="text-sm font-medium mb-2 block">Email</label>
                <Input type="email" placeholder="your@email.com" />
              </div>
              <div>
                <label className="text-sm font-medium mb-2 block">Phone (Optional)</label>
                <Input type="tel" placeholder="+91 XXXXX XXXXX" />
              </div>
              <div>
                <label className="text-sm font-medium mb-2 block">Tell us about your goals</label>
                <Textarea placeholder="What are your financial goals?" rows={4} />
              </div>
              <Button className="w-full bg-primary-foreground text-primary hover:bg-primary-foreground/90">
                Schedule Demo
              </Button>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
