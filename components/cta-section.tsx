import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"
import Link from "next/link"

export function CTASection() {
  return (
    <section id="contact" className="py-24">
      <div className="container mx-auto px-4">
        <div className="bg-primary rounded-2xl p-8 md:p-16 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-primary-foreground mb-4 text-balance">
            Rejoignez le mouvement solidaire et éco-responsable
          </h2>
          <p className="text-primary-foreground/80 max-w-2xl mx-auto mb-8">
            Que vous soyez producteur avec des surplus ou association cherchant à nourrir ceux qui en ont besoin,
            FoodShare vous connecte.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" variant="secondary" asChild>
              <Link href="/dashboard/producteur">
                Devenir Producteur Partenaire
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="bg-transparent border-primary-foreground text-primary-foreground hover:bg-primary-foreground/10"
              asChild
            >
              <Link href="/dashboard/association">Inscrire mon Association</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
