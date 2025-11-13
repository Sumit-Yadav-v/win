import Navbar from "@/components/navbar"
import Footer from "@/components/footer"
import { Card, CardContent } from "@/components/ui/card"
import { notFound } from "next/navigation"

const blogContent: Record<string, any> = {
  "sip-vs-lumpsum": {
    title: "SIP vs Lump Sum: Which Investment Strategy Is Right for You?",
    author: "Ashrut Saxsena",
    date: "Nov 10, 2024",
    category: "Investment Strategy",
    content: `
      <h2>Introduction</h2>
      <p>When it comes to investing, one of the most fundamental decisions you'll face is whether to invest in a lump sum or through Systematic Investment Plans (SIPs). Both strategies have their merits, and the best choice depends on your financial situation, goals, and risk tolerance.</p>

      <h2>What is SIP?</h2>
      <p>A Systematic Investment Plan (SIP) is a disciplined approach to investing where you invest a fixed amount at regular intervals—typically monthly. This strategy leverages rupee cost averaging, which means you buy more units when prices are low and fewer when prices are high, potentially reducing the average cost per unit.</p>

      <h2>What is Lump Sum Investment?</h2>
      <p>Lump sum investing is when you invest a large amount of money all at once. This approach works well when you have a significant amount available and believe it's a good time to enter the market.</p>

      <h2>SIP Advantages</h2>
      <ul>
        <li>Reduces emotional decision-making</li>
        <li>Averages out market volatility</li>
        <li>Develops disciplined investing habits</li>
        <li>Requires smaller capital to get started</li>
      </ul>

      <h2>Lump Sum Advantages</h2>
      <ul>
        <li>Full amount deployed to generate returns</li>
        <li>No timing risk if market goes up</li>
        <li>Lower transaction costs</li>
        <li>Simpler to manage</li>
      </ul>

      <h2>Conclusion</h2>
      <p>The choice between SIP and lump sum depends on your circumstances. If you have a regular income and want to reduce market timing risk, SIP is ideal. If you have a large sum and believe in the market's long-term growth, lump sum may work better.</p>
    `,
  },
  "emergency-fund-guide": {
    title: "The Complete Guide to Building Your Emergency Fund",
    author: "Paulami Das",
    date: "Nov 8, 2024",
    category: "Financial Planning",
    content: `
      <h2>Why an Emergency Fund Matters</h2>
      <p>An emergency fund is the foundation of financial security. It protects you from unexpected expenses and income loss without derailing your long-term financial goals.</p>

      <h2>How Much Should You Save?</h2>
      <p>Financial experts recommend having 3-6 months of living expenses in your emergency fund. This ensures you can handle most unexpected situations without taking loans or debt.</p>

      <h2>Where to Keep Your Emergency Fund</h2>
      <p>Your emergency fund should be easily accessible but separate from your regular checking account. Consider high-yield savings accounts, money market accounts, or liquid funds.</p>

      <h2>Building Your Emergency Fund</h2>
      <p>Start small and automate your savings. Even ₹1,000 per month adds up to ₹12,000 in a year. Make it a priority to build this fund before investing in stocks or other instruments.</p>

      <h2>Key Takeaways</h2>
      <ul>
        <li>Emergency funds provide financial security</li>
        <li>Aim for 3-6 months of expenses</li>
        <li>Keep it liquid and easily accessible</li>
        <li>Automate your savings</li>
      </ul>
    `,
  },
  "stock-market-beginners": {
    title: "Stock Market for Beginners: Everything You Need to Know",
    author: "Tanmay Punetha",
    date: "Nov 5, 2024",
    category: "Education",
    content: `
      <h2>Understanding the Stock Market</h2>
      <p>The stock market is where shares of publicly listed companies are bought and sold. When you buy a stock, you become a partial owner of that company.</p>

      <h2>How to Get Started</h2>
      <p>To start investing in stocks, you need a Demat account (Dematerialized account) and a Trading account. Open these with your preferred broker and you're ready to invest.</p>

      <h2>Common Beginner Mistakes</h2>
      <ul>
        <li>Not doing proper research before investing</li>
        <li>Trying to time the market</li>
        <li>Investing without an emergency fund</li>
        <li>Letting emotions drive investment decisions</li>
      </ul>

      <h2>Building Your First Portfolio</h2>
      <p>Start with blue-chip stocks or index funds. Diversify across sectors and avoid putting all your money in one stock. Remember, patience is key in stock market investing.</p>
    `,
  },
  "debt-management-strategies": {
    title: "Smart Debt Management: Strategies to Become Debt-Free",
    author: "Tanish Passi",
    date: "Oct 30, 2024",
    category: "Debt Management",
    content: `
      <h2>Understanding Your Debt</h2>
      <p>The first step in managing debt is to list all your debts—credit cards, loans, mortgages—and understand their interest rates and terms.</p>

      <h2>Popular Debt Repayment Strategies</h2>
      
      <h3>The Snowball Method</h3>
      <p>Pay off the smallest debts first for quick wins and motivation.</p>

      <h3>The Avalanche Method</h3>
      <p>Focus on debts with the highest interest rates first to save on total interest.</p>

      <h2>Debt Consolidation</h2>
      <p>Consider consolidating multiple debts into a single lower-interest loan. This simplifies payments and can reduce your overall interest burden.</p>

      <h2>Prevention is Key</h2>
      <p>After becoming debt-free, establish an emergency fund and follow a budget to prevent future debt accumulation.</p>
    `,
  },
  "mutual-fund-investing": {
    title: "Mutual Funds Explained: A Beginner's Guide to Diversified Investing",
    author: "Ashrut Saxsena",
    date: "Oct 25, 2024",
    category: "Investment Strategy",
    content: `
      <h2>What are Mutual Funds?</h2>
      <p>Mutual funds pool money from many investors to purchase a diversified portfolio of stocks, bonds, or other securities. A professional fund manager handles the buying and selling.</p>

      <h2>Types of Mutual Funds in India</h2>
      <ul>
        <li><strong>Equity Funds:</strong> Invest primarily in stocks</li>
        <li><strong>Debt Funds:</strong> Focus on fixed-income securities</li>
        <li><strong>Hybrid Funds:</strong> Mix of equity and debt</li>
        <li><strong>Index Funds:</strong> Track market indices like Sensex or Nifty</li>
      </ul>

      <h2>Advantages of Mutual Funds</h2>
      <ul>
        <li>Instant diversification</li>
        <li>Professional management</li>
        <li>Low entry barrier</li>
        <li>Liquidity</li>
      </ul>

      <h2>Choosing the Right Fund</h2>
      <p>Consider your investment horizon, risk tolerance, and financial goals. Compare fund performance, fees, and the track record of fund managers.</p>
    `,
  },
  "compound-interest-magic": {
    title: "The Magic of Compound Interest: Start Early, Retire Rich",
    author: "Paulami Das",
    date: "Oct 20, 2024",
    category: "Investment Strategy",
    content: `
      <h2>What is Compound Interest?</h2>
      <p>Compound interest is the interest earned on both the principal amount and accumulated interest. It's often called "the eighth wonder of the world" because of its powerful effect on wealth building.</p>

      <h2>The Power of Time</h2>
      <p>The earlier you start investing, the more time your money has to compound. Even small amounts invested early can grow significantly over decades.</p>

      <h2>Example</h2>
      <p>If you invest ₹5,000 monthly starting at age 25 with an average 10% annual return, by age 60 you'll have over ₹1 crore. Starting even 5 years later significantly reduces this amount.</p>

      <h2>Practical Tips</h2>
      <ul>
        <li>Start investing as early as possible</li>
        <li>Invest consistently through SIPs</li>
        <li>Reinvest dividends and returns</li>
        <li>Avoid withdrawing prematurely</li>
      </ul>

      <h2>Final Thoughts</h2>
      <p>Time is your greatest asset in investing. Don't delay starting your investment journey—the power of compound interest can transform your financial future.</p>
    `,
  },
}

export async function generateStaticParams() {
  return Object.keys(blogContent).map((slug) => ({ slug }))
}

export function generateMetadata({ params }: { params: { slug: string } }) {
  const post = blogContent[params.slug]
  if (!post) return {}
  return {
    title: `${post.title} - WiseWealth Blog`,
    description: post.content.substring(0, 160),
  }
}

export default function BlogPostPage({ params }: { params: { slug: string } }) {
  const post = blogContent[params.slug]

  if (!post) {
    notFound()
  }

  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      <article className="py-12 md:py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <div className="mb-4 flex items-center gap-4">
              <span className="inline-block rounded-full bg-accent/20 px-3 py-1 text-sm font-semibold text-accent">
                {post.category}
              </span>
              <span className="text-sm text-muted-foreground">{post.date}</span>
            </div>
            <h1 className="mb-4 text-4xl font-bold text-foreground">{post.title}</h1>
            <p className="text-lg text-muted-foreground">By {post.author}</p>
          </div>

          <Card className="border-0 shadow-none">
            <CardContent className="prose prose-sm max-w-none pt-6">
              <div dangerouslySetInnerHTML={{ __html: post.content }} />
            </CardContent>
          </Card>

          <div className="mt-12 border-t pt-8">
            <h3 className="mb-4 text-lg font-semibold">About the Author</h3>
            <p className="text-muted-foreground">
              {post.author} is a financial expert at WiseWealth committed to helping young professionals and families
              build long-term wealth through smart financial planning and investment strategies.
            </p>
          </div>
        </div>
      </article>
      <Footer />
    </main>
  )
}
