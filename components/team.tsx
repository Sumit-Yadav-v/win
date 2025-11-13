'use client';
export default function Team() {
  const teamMembers = [
    {
      id: 1,
      name: "Ashrut Saxsena",
      title: "Chief Investment Officer",
      description: "Leading investment strategy and identifying opportunities to maximize returns for our clients",
      image: "/images/team-member-1.jpg",
    },
    {
      id: 2,
      name: "Tanmay Punetha",
      title: "Portfolio Manager & Head of Trading",
      description:
        "Managing client portfolios and executing trading strategies to deliver exceptional market performance",
      image: "/images/team-member-2.jpg",
    },
    {
      id: 3,
      name: "Paulami Das",
      title: "Chief Operating Officer",
      description: "Overseeing operations and strategic initiatives to drive organizational excellence and growth",
      image: "/images/team-member-3.jpg",
    },
    {
      id: 4,
      name: "Tanish Passi",
      title: "Chief Financial Officer",
      description:
        "Managing financial operations and ensuring sustainable growth and profitability across the organization",
      image: "/images/team-member-4.jpg",
    },
    {
      id: 5,
      name: "Madhuri Jadon",
      title: "Managing Director",
      description:
        "Guiding the overall vision and strategic direction of WiseWealth to build a trusted financial platform for millions",
      image: "/images/team-member-5.jpg",
    },
  ]

  return (
    <section className="py-16 md:py-24 bg-muted/50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-primary mb-4">Meet Our Team</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Expert professionals dedicated to helping you build and grow your wealth
          </p>
        </div>

        {/* Team Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 max-w-full mx-auto">
          {teamMembers.map((member) => (
            <div
              key={member.id}
              className="bg-card rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300"
            >
              {/* Team Member Image */}
              <div className="relative h-80 bg-muted overflow-hidden flex items-center justify-center">
                <img
                  src={member.image || "/placeholder.svg"}
                  alt={member.name}
                  className="w-full h-full object-contain"
                />
              </div>

              {/* Team Member Info */}
              <div className="p-6">
                <h3 className="text-2xl font-bold text-foreground mb-1">{member.name}</h3>
                <p className="text-accent font-semibold text-sm mb-3">{member.title}</p>
                <p className="text-muted-foreground text-sm leading-relaxed">{member.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
