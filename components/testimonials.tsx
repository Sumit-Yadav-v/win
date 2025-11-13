
import { Star } from "lucide-react"

const testimonials = [
  {
    name: "Priya Sharma",
    role: "Freelance Designer",
    content:
      "WiseWealth helped me go from paycheck-to-paycheck to having a solid emergency fund. The AI recommendations are spot-on!",
    rating: 5,
  },
  {
    name: "Rahul Patel",
    role: "Software Engineer",
    content:
      "Finally, an investment platform that understands my goals. The goal-based planning feature is a game-changer.",
    rating: 5,
  },
  {
    name: "Anjali Verma",
    role: "Small Business Owner",
    content:
      "Managing business finances is complex, but WiseWealth makes it simple. Best investment I've made this year.",
    rating: 5,
  },
  {
    name: "Arjun Singh",
    role: "Young Professional",
    content: "The expense tracking is so easy, and the insights help me save more each month. Highly recommended!",
    rating: 5,
  },
]

export default function Testimonials() {
  return (
    <section className="py-20 bg-muted/50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-foreground mb-4">Trusted by Thousands</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            See how WiseWealth is transforming financial lives across India
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="bg-card rounded-lg border border-border p-8 hover:shadow-lg transition-shadow">
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-primary text-primary" />
                ))}
              </div>
              <p className="text-foreground mb-6 leading-relaxed">{`"${testimonial.content}"`}</p>
              <div>
                <p className="font-semibold text-foreground">{testimonial.name}</p>
                <p className="text-sm text-muted-foreground">{testimonial.role}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 grid grid-cols-3 gap-8 text-center">
          <div>
            <p className="text-4xl font-bold text-primary">50K+</p>
            <p className="text-muted-foreground mt-2">Active Users</p>
          </div>
          <div>
            <p className="text-4xl font-bold text-primary">₹500Cr+</p>
            <p className="text-muted-foreground mt-2">Assets Managed</p>
          </div>
          <div>
            <p className="text-4xl font-bold text-primary">4.8★</p>
            <p className="text-muted-foreground mt-2">App Rating</p>
          </div>
        </div>
      </div>
    </section>
  )
}
