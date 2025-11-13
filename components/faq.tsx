"use client"

import { useState } from "react"
import { ChevronDown } from "lucide-react"

const faqs = [
  {
    question: "Is my financial data secure?",
    answer:
      "Yes, we use bank-level encryption (AES-256) and comply with GDPR and RBI regulations. Your data is never shared with third parties without your consent.",
  },
  {
    question: "How accurate are the AI recommendations?",
    answer:
      "Our AI model analyzes millions of data points and market trends. Recommendations are personalized based on your goals, risk profile, and financial situation.",
  },
  {
    question: "Can I cancel my premium subscription anytime?",
    answer: "You can cancel your subscription at any time with no hidden fees or penalties.",
  },
  {
    question: "What investment options are available?",
    answer:
      "We support mutual funds, stocks, bonds, gold, and structured products. You can diversify your portfolio based on your risk profile.",
  },
  {
    question: "Do you charge brokerage fees?",
    answer:
      "No brokerage fees! We earn through partner commissions only. Our premium users get access to exclusive deals and partnerships.",
  },
  {
    question: "How do I get expert consultation?",
    answer:
      "Professional and Premium members get access to expert consultations. You can book a session through your dashboard.",
  },
]

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  return (
    <section className="py-20 bg-background">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-foreground mb-4">Frequently Asked Questions</h2>
          <p className="text-lg text-muted-foreground">Find answers to common questions about WiseWealth</p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="border border-border rounded-lg overflow-hidden hover:border-primary/50 transition-colors"
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full px-6 py-4 flex items-center justify-between bg-card hover:bg-muted/50 transition-colors"
              >
                <h3 className="text-lg font-semibold text-foreground text-left">{faq.question}</h3>
                <ChevronDown
                  className={`w-5 h-5 text-primary transition-transform flex-shrink-0 ${
                    openIndex === index ? "rotate-180" : ""
                  }`}
                />
              </button>
              {openIndex === index && (
                <div className="px-6 py-4 border-t border-border bg-muted/30">
                  <p className="text-foreground leading-relaxed">{faq.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="mt-12 p-8 bg-primary/5 rounded-lg border border-primary/20 text-center">
          <p className="text-foreground font-semibold mb-2">Still have questions?</p>
          <p className="text-muted-foreground">
            Our support team is available 24/7 to help you. Email us at support@wisewealth.com
          </p>
        </div>
      </div>
    </section>
  )
}
