import { Button } from "@/components/ui/button"
import { ArrowRight, Heart, Truck, Users } from "lucide-react"
import Link from "next/link"

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center pt-16">
      <div className="absolute inset-0 -z-10">
        <img
          src="/fresh-vegetables-and-fruits-in-wooden-crates-at-a-.jpg"
          alt="Fruits et légumes frais"
          className="w-full h-full object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background via-background/90 to-background" />
      </div>

      <div className="container mx-auto px-4 py-20">
        <div className="max-w-3xl">
          <p className="text-primary font-medium mb-4">Plateforme solidaire anti-gaspillage</p>
          <h1 className="text-4xl md:text-6xl font-bold leading-tight text-balance mb-6">
            Connecter les producteurs aux associations pour une alimentation solidaire
          </h1>
          <p className="text-lg text-muted-foreground mb-8 max-w-2xl text-pretty">
            PartageLocal facilite le don de fruits et légumes frais entre producteurs agricoles et associations
            caritatives. Ensemble, luttons contre le gaspillage alimentaire.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 mb-16">
            <Button size="lg" asChild>
              <Link href="/dashboard/producteur">
                Je suis producteur
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <Link href="/dashboard/association">Je suis une association</Link>
            </Button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            <div className="flex items-center gap-4 p-4 bg-card rounded-lg border border-border">
              <div className="p-3 bg-primary/10 rounded-full">
                <Heart className="h-5 w-5 text-primary" />
              </div>
              <div>
                <p className="text-2xl font-bold">12,500</p>
                <p className="text-sm text-muted-foreground">kg distribués</p>
              </div>
            </div>
            <div className="flex items-center gap-4 p-4 bg-card rounded-lg border border-border">
              <div className="p-3 bg-primary/10 rounded-full">
                <Users className="h-5 w-5 text-primary" />
              </div>
              <div>
                <p className="text-2xl font-bold">84</p>
                <p className="text-sm text-muted-foreground">associations</p>
              </div>
            </div>
            <div className="flex items-center gap-4 p-4 bg-card rounded-lg border border-border">
              <div className="p-3 bg-primary/10 rounded-full">
                <Truck className="h-5 w-5 text-primary" />
              </div>
              <div>
                <p className="text-2xl font-bold">156</p>
                <p className="text-sm text-muted-foreground">producteurs</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
