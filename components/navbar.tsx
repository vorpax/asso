"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Leaf, Menu, X } from "lucide-react"
import { useState } from "react"

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
      <nav className="container mx-auto px-4 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <Leaf className="h-6 w-6 text-primary" />
          <span className="font-semibold text-lg">PartageLocal</span>
        </Link>

        <div className="hidden md:flex items-center gap-8">
          <Link
            href="#comment-ca-marche"
            className="text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            Comment ça marche
          </Link>
          <Link href="#impact" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
            Notre impact
          </Link>
          <Link href="#contact" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
            Contact
          </Link>
        </div>

        <div className="hidden md:flex items-center gap-3">
          <Button variant="ghost" asChild>
            <Link href="/dashboard/producteur">Espace Producteur</Link>
          </Button>
          <Button asChild>
            <Link href="/dashboard/association">Espace Association</Link>
          </Button>
        </div>

        <button className="md:hidden p-2" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
          {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </nav>

      {mobileMenuOpen && (
        <div className="md:hidden bg-background border-b border-border">
          <div className="container mx-auto px-4 py-4 flex flex-col gap-4">
            <Link href="#comment-ca-marche" className="text-sm text-muted-foreground hover:text-foreground">
              Comment ça marche
            </Link>
            <Link href="#impact" className="text-sm text-muted-foreground hover:text-foreground">
              Notre impact
            </Link>
            <Link href="#contact" className="text-sm text-muted-foreground hover:text-foreground">
              Contact
            </Link>
            <hr className="border-border" />
            <Button variant="ghost" asChild className="justify-start">
              <Link href="/dashboard/producteur">Espace Producteur</Link>
            </Button>
            <Button asChild>
              <Link href="/dashboard/association">Espace Association</Link>
            </Button>
          </div>
        </div>
      )}
    </header>
  )
}
