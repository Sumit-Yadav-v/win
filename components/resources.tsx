'use client';
import { BookOpen, Video, MessageSquare } from "lucide-react"

export default function Resources() {
  const resources = [
    {
      icon: BookOpen,
      title: "Educational Content",
      description: "Learn investing fundamentals and advanced strategies from expert instructors.",
    },
    {
      icon: Video,
      title: "Video Tutorials",
      description: "Step-by-step video guides to help you navigate the platform and master features.",
    },
    {
      icon: MessageSquare,
      title: "Expert Support",
      description: "Get answers from our team of financial professionals and community experts.",
    },
  ]

  return (
    <section className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">Learn and Grow</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Access comprehensive resources to enhance your investment knowledge and skills.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {resources.map((resource, idx) => {
            const Icon = resource.icon
            return (
              <div key={idx} className="group">
                <div className="bg-card p-8 rounded-xl border border-border hover:border-accent hover:shadow-lg transition-all">
                  <div className="mb-6 inline-block p-4 bg-navy/10 group-hover:bg-accent/10 rounded-xl transition-colors">
                    <Icon className="w-6 h-6 text-navy group-hover:text-accent transition-colors" />
                  </div>
                  <h3 className="text-xl font-bold text-card-foreground mb-3 group-hover:text-navy transition-colors">
                    {resource.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">{resource.description}</p>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
