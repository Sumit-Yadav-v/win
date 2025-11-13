'use client';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Link from "next/link"

interface BlogCardProps {
  slug: string
  title: string
  excerpt: string
  date: string
  author: string
  category: string
  readTime: number
}

export function BlogCard({ slug, title, excerpt, date, author, category, readTime }: BlogCardProps) {
  return (
    <Card className="flex h-full flex-col hover:shadow-lg transition-shadow">
      <CardHeader>
        <div className="mb-2 flex items-center gap-2">
          <span className="inline-block rounded-full bg-accent/20 px-3 py-1 text-xs font-semibold text-accent">
            {category}
          </span>
          <span className="text-xs text-muted-foreground">{readTime} min read</span>
        </div>
        <CardTitle className="line-clamp-2">{title}</CardTitle>
        <CardDescription>{date}</CardDescription>
      </CardHeader>
      <CardContent className="flex flex-1 flex-col justify-between">
        <p className="mb-4 line-clamp-3 text-sm text-foreground">{excerpt}</p>
        <div className="flex items-center justify-between">
          <span className="text-xs text-muted-foreground">By {author}</span>
          <Link href={`/blog/${slug}`}>
            <Button variant="outline" size="sm">
              Read More
            </Button>
          </Link>
        </div>
      </CardContent>
    </Card>
  )
}
