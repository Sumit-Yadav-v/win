'use client';
import { Github, Twitter, Linkedin } from "lucide-react"

export default function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Footer Content */}
        <div className="grid md:grid-cols-5 gap-8 py-16">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-accent/20 flex items-center justify-center">
                <span className="text-accent font-bold">W</span>
              </div>
              <h3 className="text-xl font-bold">WiseWealth</h3>
            </div>
            <p className="text-primary-foreground/70 text-sm">
              AI-powered personal finance platform helping millions build wealth.
            </p>
          </div>

          <div>
            <h4 className="font-semibold mb-4 text-sm">Product</h4>
            <ul className="space-y-2 text-primary-foreground/70 text-sm">
              <li>
                <a href="#" className="hover:text-accent transition">
                  Features
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-accent transition">
                  Pricing
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-accent transition">
                  Security
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-accent transition">
                  Mobile App
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4 text-sm">Resources</h4>
            <ul className="space-y-2 text-primary-foreground/70 text-sm">
              <li>
                <a href="#" className="hover:text-accent transition">
                  Blog
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-accent transition">
                  Guides
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-accent transition">
                  API Docs
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-accent transition">
                  Support
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4 text-sm">Company</h4>
            <ul className="space-y-2 text-primary-foreground/70 text-sm">
              <li>
                <a href="#" className="hover:text-accent transition">
                  About Us
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-accent transition">
                  Careers
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-accent transition">
                  Press
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-accent transition">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4 text-sm">Follow Us</h4>
            <div className="flex gap-4">
              <a href="#" className="text-primary-foreground/70 hover:text-accent transition">
                <Twitter size={20} />
              </a>
              <a href="#" className="text-primary-foreground/70 hover:text-accent transition">
                <Linkedin size={20} />
              </a>
              <a href="#" className="text-primary-foreground/70 hover:text-accent transition">
                <Github size={20} />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="border-t border-primary-foreground/10 py-8 flex flex-col md:flex-row justify-between items-center text-primary-foreground/70 text-sm">
          <p>&copy; 2025 WiseWealth. All rights reserved.</p>
          <div className="flex gap-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-accent transition">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-accent transition">
              Terms of Service
            </a>
            <a href="#" className="hover:text-accent transition">
              Compliance
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
