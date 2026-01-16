import { Package, Search, HandHeart, Check } from "lucide-react"

const steps = [
  {
    icon: Package,
    title: "Le producteur propose",
    description: "Un agriculteur ajoute ses surplus de fruits et légumes disponibles au don sur la plateforme.",
  },
  {
    icon: Search,
    title: "L'association découvre",
    description: "Les associations parcourent les dons disponibles près de chez elles en temps réel.",
  },
  {
    icon: HandHeart,
    title: "Réservation du don",
    description: "L'association réserve la quantité souhaitée selon ses besoins et capacités.",
  },
  {
    icon: Check,
    title: "Récupération",
    description: "Le don est récupéré directement chez le producteur ou à un point de collecte convenu.",
  },
]

export function HowItWorksSection() {
  return (
    <section id="comment-ca-marche" className="py-24 bg-muted/50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <p className="text-primary font-medium mb-2">Simple et efficace</p>
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-balance">Comment ça marche</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Une plateforme pensée pour simplifier la mise en relation et maximiser l'impact solidaire.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <div key={index} className="relative">
              <div className="bg-card border border-border rounded-xl p-6 h-full">
                <div className="flex items-center justify-between mb-4">
                  <div className="p-3 bg-primary/10 rounded-lg">
                    <step.icon className="h-6 w-6 text-primary" />
                  </div>
                  <span className="text-4xl font-bold text-muted-foreground/30">{index + 1}</span>
                </div>
                <h3 className="text-lg font-semibold mb-2">{step.title}</h3>
                <p className="text-sm text-muted-foreground">{step.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
