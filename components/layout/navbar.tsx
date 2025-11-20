import Link from "next/link"
import { Button } from "@/components/ui/button"
import { LayoutDashboard, BookOpen, Home, Plus, Sparkles } from "lucide-react"

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-white/80 backdrop-blur-sm">
      <div className="container mx-auto flex h-16 items-center justify-between px-4 max-w-5xl">
        <div className="flex items-center gap-2">
          <div className="h-8 w-8 rounded-lg bg-primary flex items-center justify-center">
            <span className="text-white font-bold text-lg">M</span>
          </div>
          <span className="text-xl font-bold tracking-tight text-gray-900">MangoNote AI</span>
        </div>

        <nav className="hidden md:flex items-center gap-6">
          <Link
            href="/"
            className="text-sm font-medium text-gray-600 hover:text-primary transition-colors flex items-center gap-2"
          >
            <Home className="h-4 w-4" />
            Home
          </Link>
          <Link
            href="/dashboard"
            className="text-sm font-medium text-gray-600 hover:text-primary transition-colors flex items-center gap-2"
          >
            <LayoutDashboard className="h-4 w-4" />
            Dashboard
          </Link>
          <Link
            href="/notes"
            className="text-sm font-medium text-gray-600 hover:text-primary transition-colors flex items-center gap-2"
          >
            <BookOpen className="h-4 w-4" />
            Library
          </Link>
          <Link
            href="/pricing"
            className="text-sm font-medium text-primary hover:text-primary/80 transition-colors flex items-center gap-2"
          >
            <Sparkles className="h-4 w-4" />
            Upgrade
          </Link>
        </nav>

        <div className="flex items-center gap-4">
          <Button size="sm" className="hidden sm:flex gap-2">
            <Plus className="h-4 w-4" />
            New Note
          </Button>
          <div className="h-8 w-8 rounded-full bg-secondary flex items-center justify-center text-secondary-foreground font-medium">
            JD
          </div>
        </div>
      </div>
    </header>
  )
}
