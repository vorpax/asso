import Link from "next/link"
import { Leaf } from "lucide-react"

export function Footer() {
  return (
    <footer className="border-t border-border py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="md:col-span-2">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <Leaf className="h-6 w-6 text-primary" />
              <span className="font-semibold text-lg">PartageLocal</span>
            </Link>
            <p className="text-sm text-muted-foreground max-w-md">
              PartageLocal connecte producteurs agricoles et associations caritatives pour redistribuer les surplus
              alimentaires et lutter contre le gaspillage.
            </p>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Navigation</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <Link href="#comment-ca-marche" className="hover:text-foreground transition-colors">
                  Comment ça marche
                </Link>
              </li>
              <li>
                <Link href="#impact" className="hover:text-foreground transition-colors">
                  Notre impact
                </Link>
              </li>
              <li>
                <Link href="#contact" className="hover:text-foreground transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Espaces</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <Link href="/dashboard/producteur" className="hover:text-foreground transition-colors">
                  Espace Producteur
                </Link>
              </li>
              <li>
                <Link href="/dashboard/association" className="hover:text-foreground transition-colors">
                  Espace Association
                </Link>
              </li>
            </ul>
          </div>
        </div>
        <div className="border-t border-border mt-8 pt-8 text-center text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} PartageLocal. Tous droits réservés.</p>
        </div>
      </div>
    </footer>
  )
}
