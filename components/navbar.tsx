"use client"

import { useState } from "react"
import { Menu, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <nav className="sticky top-0 z-50 bg-primary text-primary-foreground border-b border-primary/20 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-lg bg-accent/20 flex items-center justify-center">
              <span className="text-accent font-bold text-lg">W</span>
            </div>
            <span className="text-xl font-bold hidden sm:inline">WiseWealth</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            <a href="/#features" className="hover:text-accent transition text-sm font-medium">
              Features
            </a>
            <Link href="/calculators" className="hover:text-accent transition text-sm font-medium">
              Calculators
            </Link>
            <Link href="/blog" className="hover:text-accent transition text-sm font-medium">
              Blog
            </Link>
            <Link href="/case-studies" className="hover:text-accent transition text-sm font-medium">
              Case Studies
            </Link>
            <a href="/#pricing" className="hover:text-accent transition text-sm font-medium">
              Pricing
            </a>
          </div>

          {/* Auth & CTA Buttons */}
          <div className="hidden md:flex items-center gap-3">
            <Link href="/contact">
              <Button
                variant="outline"
                className="text-primary-foreground border-primary-foreground/30 hover:bg-primary-foreground/10 bg-transparent"
              >
                Contact
              </Button>
            </Link>
            <Link href="/demo">
              <Button className="bg-accent hover:bg-accent/90 text-primary font-semibold">Book Demo</Button>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button className="md:hidden p-2" onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden pb-4 space-y-3 border-t border-primary-foreground/10">
            <a href="/#features" className="block py-2 hover:text-accent text-sm font-medium">
              Features
            </a>
            <Link href="/calculators" className="block py-2 hover:text-accent text-sm font-medium">
              Calculators
            </Link>
            <Link href="/blog" className="block py-2 hover:text-accent text-sm font-medium">
              Blog
            </Link>
            <Link href="/case-studies" className="block py-2 hover:text-accent text-sm font-medium">
              Case Studies
            </Link>
            <a href="/#pricing" className="block py-2 hover:text-accent text-sm font-medium">
              Pricing
            </a>
            <Link href="/contact" className="block py-2 hover:text-accent text-sm font-medium">
              Contact
            </Link>
            <Link href="/enterprise" className="block py-2 hover:text-accent text-sm font-medium">
              Enterprise
            </Link>
            <div className="flex gap-2 mt-4">
              <Link href="/dashboard" className="flex-1">
                <Button
                  variant="outline"
                  className="w-full text-primary-foreground border-primary-foreground/30 bg-transparent"
                >
                  Dashboard
                </Button>
              </Link>
              <Link href="/demo" className="flex-1">
                <Button className="w-full bg-accent hover:bg-accent/90 text-primary">Book Demo</Button>
              </Link>
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}
