"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import { Leaf, LayoutDashboard, Package, History, Settings, LogOut, Users, Search } from "lucide-react"
import { Button } from "@/components/ui/button"

interface SidebarProps {
  type: "producteur" | "association"
}

const producteurLinks = [
  { href: "/dashboard/producteur", label: "Tableau de bord", icon: LayoutDashboard },
  { href: "/dashboard/producteur/dons", label: "Mes dons", icon: Package },
  { href: "/dashboard/producteur/historique", label: "Historique", icon: History },
  { href: "/dashboard/producteur/parametres", label: "Paramètres", icon: Settings },
]

const associationLinks = [
  { href: "/dashboard/association", label: "Tableau de bord", icon: LayoutDashboard },
  { href: "/dashboard/association/recherche", label: "Rechercher des dons", icon: Search },
  { href: "/dashboard/association/reservations", label: "Mes réservations", icon: Package },
  { href: "/dashboard/association/historique", label: "Historique", icon: History },
  { href: "/dashboard/association/parametres", label: "Paramètres", icon: Settings },
]

export function Sidebar({ type }: SidebarProps) {
  const pathname = usePathname()
  const links = type === "producteur" ? producteurLinks : associationLinks

  return (
    <aside className="w-64 bg-card border-r border-border min-h-screen flex flex-col">
      <div className="p-4 border-b border-border">
        <Link href="/" className="flex items-center gap-2">
          <Leaf className="h-6 w-6 text-primary" />
          <span className="font-semibold">PartageLocal</span>
        </Link>
      </div>

      <div className="p-4">
        <div className="flex items-center gap-3 p-3 bg-muted rounded-lg">
          <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center">
            {type === "producteur" ? (
              <Leaf className="h-5 w-5 text-primary" />
            ) : (
              <Users className="h-5 w-5 text-primary" />
            )}
          </div>
          <div>
            <p className="font-medium text-sm">{type === "producteur" ? "Ferme du Soleil" : "Les Restos du Coeur"}</p>
            <p className="text-xs text-muted-foreground capitalize">{type}</p>
          </div>
        </div>
      </div>

      <nav className="flex-1 p-4">
        <ul className="space-y-1">
          {links.map((link) => {
            const isActive = pathname === link.href
            return (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className={cn(
                    "flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors",
                    isActive
                      ? "bg-primary text-primary-foreground"
                      : "text-muted-foreground hover:text-foreground hover:bg-muted",
                  )}
                >
                  <link.icon className="h-4 w-4" />
                  {link.label}
                </Link>
              </li>
            )
          })}
        </ul>
      </nav>

      <div className="p-4 border-t border-border">
        <Button variant="ghost" className="w-full justify-start text-muted-foreground" asChild>
          <Link href="/">
            <LogOut className="h-4 w-4 mr-2" />
            Retour au site
          </Link>
        </Button>
      </div>
    </aside>
  )
}
