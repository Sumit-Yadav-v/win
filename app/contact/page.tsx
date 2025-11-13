import Navbar from "@/components/navbar"
import Footer from "@/components/footer"
import { ContactForm } from "@/components/contact-form"
import { Button } from "@/components/ui/button"
import { MessageCircle, Mail, Phone, MapPin } from "lucide-react"

export const metadata = {
  title: "Contact Us - WiseWealth",
  description: "Get in touch with WiseWealth team. Demo booking, support, and inquiries.",
}

export default function ContactPage() {
  const whatsappMessage = "Hi WiseWealth! I'd like to know more about your platform and schedule a demo."
  const whatsappLink = `https://wa.me/919999999999?text=${encodeURIComponent(whatsappMessage)}`

  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      <section className="py-12 md:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12 text-center">
            <h1 className="text-4xl font-bold tracking-tight text-foreground">Get in Touch</h1>
            <p className="mt-4 text-lg text-muted-foreground">
              Have questions? We're here to help. Reach out through any channel convenient for you.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 mb-12">
            {/* Contact Methods */}
            <div className="space-y-6">
              <div className="bg-card rounded-lg p-6 border border-border">
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0">
                    <MessageCircle className="w-8 h-8 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-foreground mb-2">WhatsApp</h3>
                    <p className="text-muted-foreground mb-4">
                      Quick questions? Chat with us on WhatsApp for instant responses.
                    </p>
                    <a href={whatsappLink} target="_blank" rel="noopener noreferrer">
                      <Button className="bg-green-600 hover:bg-green-700 text-white">Chat on WhatsApp</Button>
                    </a>
                  </div>
                </div>
              </div>

              <div className="bg-card rounded-lg p-6 border border-border">
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0">
                    <Mail className="w-8 h-8 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-foreground mb-2">Email</h3>
                    <p className="text-muted-foreground mb-4">
                      For detailed inquiries, email us and we'll respond within 24 hours.
                    </p>
                    <a href="mailto:hello@wisewealth.com">
                      <Button variant="outline">hello@wisewealth.com</Button>
                    </a>
                  </div>
                </div>
              </div>

              <div className="bg-card rounded-lg p-6 border border-border">
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0">
                    <Phone className="w-8 h-8 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-foreground mb-2">Phone</h3>
                    <p className="text-muted-foreground mb-4">Call our team for enterprise partnerships and support.</p>
                    <a href="tel:+919999999999">
                      <Button variant="outline">+91-9999-999-999</Button>
                    </a>
                  </div>
                </div>
              </div>

              <div className="bg-card rounded-lg p-6 border border-border">
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0">
                    <MapPin className="w-8 h-8 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-foreground mb-2">Office</h3>
                    <p className="text-muted-foreground">
                      WiseWealth Inc.
                      <br />
                      Mumbai, India
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <ContactForm />
          </div>

          {/* Demo Booking CTA */}
          <div className="rounded-lg bg-gradient-to-r from-primary/10 to-accent/10 border border-primary/20 p-8">
            <div className="text-center">
              <h2 className="text-2xl font-bold text-foreground mb-4">Schedule a Personalized Demo</h2>
              <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
                See WiseWealth in action with a personalized demo tailored to your financial goals. Our team will walk
                you through key features and answer all your questions.
              </p>
              <Button className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-6 text-lg">
                Book a Demo Now
              </Button>
            </div>
          </div>
        </div>
      </section>
      <Footer />
    </main>
  )
}
