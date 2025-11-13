import Navbar from "@/components/navbar"
import Footer from "@/components/footer"
import { BlogCard } from "@/components/blog-card"
import { Input } from "@/components/ui/input"

export const metadata = {
  title: "Blog - WiseWealth",
  description: "Learn about personal finance, investments, and wealth building strategies.",
}

const blogPosts = [
  {
    slug: "sip-vs-lumpsum",
    title: "SIP vs Lump Sum: Which Investment Strategy Is Right for You?",
    excerpt:
      "Discover the pros and cons of Systematic Investment Plans versus lump sum investments. Learn which strategy suits your financial goals and risk tolerance.",
    date: "Nov 10, 2024",
    author: "Ashrut Saxsena",
    category: "Investment Strategy",
    readTime: 5,
  },
  {
    slug: "emergency-fund-guide",
    title: "The Complete Guide to Building Your Emergency Fund",
    excerpt:
      "Learn how much you need to save, where to keep it, and why an emergency fund is the foundation of financial security.",
    date: "Nov 8, 2024",
    author: "Paulami Das",
    category: "Financial Planning",
    readTime: 6,
  },
  {
    slug: "stock-market-beginners",
    title: "Stock Market for Beginners: Everything You Need to Know",
    excerpt:
      "New to investing? This comprehensive guide covers the basics of stock market investing, common mistakes, and how to get started.",
    date: "Nov 5, 2024",
    author: "Tanmay Punetha",
    category: "Education",
    readTime: 8,
  },
  {
    slug: "debt-management-strategies",
    title: "Smart Debt Management: Strategies to Become Debt-Free",
    excerpt:
      "Explore proven strategies to manage, reduce, and eliminate debt. Learn about debt consolidation, negotiation techniques, and long-term planning.",
    date: "Oct 30, 2024",
    author: "Tanish Passi",
    category: "Debt Management",
    readTime: 7,
  },
  {
    slug: "mutual-fund-investing",
    title: "Mutual Funds Explained: A Beginner's Guide to Diversified Investing",
    excerpt:
      "Understand mutual funds, different types available in India, how to choose the right ones, and build a diversified portfolio.",
    date: "Oct 25, 2024",
    author: "Ashrut Saxsena",
    category: "Investment Strategy",
    readTime: 6,
  },
  {
    slug: "compound-interest-magic",
    title: "The Magic of Compound Interest: Start Early, Retire Rich",
    excerpt:
      "Understand how compound interest works and why starting early with small investments can lead to substantial wealth over time.",
    date: "Oct 20, 2024",
    author: "Paulami Das",
    category: "Investment Strategy",
    readTime: 5,
  },
]

export default function BlogPage() {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      <section className="py-12 md:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12 text-center">
            <h1 className="text-4xl font-bold tracking-tight text-foreground">WiseWealth Blog</h1>
            <p className="mt-4 text-lg text-muted-foreground">
              Expert insights on personal finance, investing, and wealth building
            </p>
          </div>

          <div className="mb-8 flex justify-center">
            <Input placeholder="Search articles..." className="max-w-md" />
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {blogPosts.map((post) => (
              <BlogCard key={post.slug} {...post} />
            ))}
          </div>
        </div>
      </section>
      <Footer />
    </main>
  )
}
