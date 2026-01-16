"use client"

import { useState } from "react"
import { DashboardHeader } from "@/components/dashboard/dashboard-header"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Slider } from "@/components/ui/slider"
import { Package, MapPin, Calendar, Search } from "lucide-react"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"

interface Don {
  id: number
  produit: string
  categorie: string
  quantite: number
  quantiteDisponible: number
  unite: string
  producteur: string
  localisation: string
  distance: number
  dateExpiration: string
  description: string
}

const donsDisponibles: Don[] = [
  {
    id: 1,
    produit: "Pommes Golden",
    categorie: "fruits",
    quantite: 120,
    quantiteDisponible: 70,
    unite: "kg",
    producteur: "Ferme du Soleil",
    localisation: "Saint-Rémy-de-Provence",
    distance: 8,
    dateExpiration: "2026-01-25",
    description: "Pommes de notre verger, légèrement abîmées mais excellentes pour compotes ou jus",
  },
  {
    id: 2,
    produit: "Carottes bio",
    categorie: "legumes",
    quantite: 80,
    quantiteDisponible: 80,
    unite: "kg",
    producteur: "Jardin Bio Martin",
    localisation: "Arles",
    distance: 15,
    dateExpiration: "2026-01-22",
    description: "Carottes bio de plein champ, diverses tailles",
  },
  {
    id: 3,
    produit: "Courgettes",
    categorie: "legumes",
    quantite: 50,
    quantiteDisponible: 50,
    unite: "kg",
    producteur: "Mas de la Fontaine",
    localisation: "Maussane-les-Alpilles",
    distance: 12,
    dateExpiration: "2026-01-20",
    description: "Dernières courgettes de la saison, parfaites pour ratatouille",
  },
  {
    id: 4,
    produit: "Poires Williams",
    categorie: "fruits",
    quantite: 35,
    quantiteDisponible: 35,
    unite: "kg",
    producteur: "Verger de la Colline",
    localisation: "Eygalières",
    distance: 6,
    dateExpiration: "2026-01-23",
    description: "Poires mûres à consommer rapidement",
  },
  {
    id: 5,
    produit: "Salades variées",
    categorie: "legumes",
    quantite: 100,
    quantiteDisponible: 60,
    unite: "unités",
    producteur: "Les Jardins de Lou",
    localisation: "Tarascon",
    distance: 22,
    dateExpiration: "2026-01-19",
    description: "Mix de salades: laitue, frisée, batavia",
  },
  {
    id: 6,
    produit: "Pommes de terre",
    categorie: "legumes",
    quantite: 200,
    quantiteDisponible: 200,
    unite: "kg",
    producteur: "Ferme du Soleil",
    localisation: "Saint-Rémy-de-Provence",
    distance: 8,
    dateExpiration: "2026-02-15",
    description: "Pommes de terre de conservation, excellente qualité",
  },
]

export default function RechercherDonsPage() {
  const [filtreCategorie, setFiltreCategorie] = useState<string>("tous")
  const [filtreDistance, setFiltreDistance] = useState([30])
  const [recherche, setRecherche] = useState("")
  const [selectedDon, setSelectedDon] = useState<Don | null>(null)
  const [quantiteReservee, setQuantiteReservee] = useState("")

  const donsFiltres = donsDisponibles.filter((don) => {
    const matchCategorie = filtreCategorie === "tous" || don.categorie === filtreCategorie
    const matchDistance = don.distance <= filtreDistance[0]
    const matchRecherche =
      don.produit.toLowerCase().includes(recherche.toLowerCase()) ||
      don.producteur.toLowerCase().includes(recherche.toLowerCase())
    return matchCategorie && matchDistance && matchRecherche
  })

  const handleReserver = () => {
    if (!selectedDon || !quantiteReservee) return
    // Simulation de réservation
    alert(`Réservation de ${quantiteReservee} ${selectedDon.unite} de ${selectedDon.produit} confirmée !`)
    setSelectedDon(null)
    setQuantiteReservee("")
  }

  return (
    <>
      <DashboardHeader title="Rechercher des dons" />
      <main className="flex-1 p-4 lg:p-6 space-y-6">
        <div>
          <h2 className="text-2xl font-bold">Dons disponibles</h2>
          <p className="text-muted-foreground">Trouvez et réservez les dons près de votre association</p>
        </div>

        <Card>
          <CardContent className="p-4">
            <div className="flex flex-col lg:flex-row gap-4">
              <div className="flex-1">
                <Label htmlFor="recherche" className="sr-only">
                  Rechercher
                </Label>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    id="recherche"
                    placeholder="Rechercher un produit ou producteur..."
                    className="pl-10"
                    value={recherche}
                    onChange={(e) => setRecherche(e.target.value)}
                  />
                </div>
              </div>
              <div className="flex flex-col sm:flex-row gap-4">
                <div className="w-full sm:w-40">
                  <Label htmlFor="categorie" className="sr-only">
                    Catégorie
                  </Label>
                  <Select value={filtreCategorie} onValueChange={setFiltreCategorie}>
                    <SelectTrigger>
                      <SelectValue placeholder="Catégorie" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="tous">Toutes catégories</SelectItem>
                      <SelectItem value="fruits">Fruits</SelectItem>
                      <SelectItem value="legumes">Légumes</SelectItem>
                      <SelectItem value="herbes">Herbes</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="w-full sm:w-48">
                  <Label className="text-xs text-muted-foreground mb-2 block">
                    Distance max: {filtreDistance[0]} km
                  </Label>
                  <Slider
                    value={filtreDistance}
                    onValueChange={setFiltreDistance}
                    max={50}
                    min={5}
                    step={5}
                    className="mt-2"
                  />
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="grid gap-4">
          {donsFiltres.length === 0 ? (
            <Card>
              <CardContent className="p-8 text-center">
                <Package className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                <h3 className="font-semibold mb-2">Aucun don trouvé</h3>
                <p className="text-sm text-muted-foreground">Essayez d'élargir vos critères de recherche</p>
              </CardContent>
            </Card>
          ) : (
            donsFiltres.map((don) => (
              <Card key={don.id} className="overflow-hidden">
                <CardContent className="p-0">
                  <div className="flex flex-col lg:flex-row">
                    <div className="lg:w-48 h-32 lg:h-auto bg-muted flex items-center justify-center">
                      <img
                        src={`/.jpg?height=150&width=200&query=${don.produit} fresh produce`}
                        alt={don.produit}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex-1 p-4">
                      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
                        <div>
                          <div className="flex items-center gap-2 mb-1">
                            <h3 className="font-semibold text-lg">{don.produit}</h3>
                            <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-primary/10 text-primary capitalize">
                              {don.categorie}
                            </span>
                          </div>
                          <p className="text-sm text-muted-foreground flex items-center gap-1 mb-2">
                            <MapPin className="h-3 w-3" />
                            {don.producteur} · {don.localisation} · {don.distance} km
                          </p>
                          <p className="text-sm text-muted-foreground mb-2">{don.description}</p>
                          <div className="flex items-center gap-4 text-sm">
                            <span className="flex items-center gap-1">
                              <Package className="h-4 w-4 text-muted-foreground" />
                              <strong>{don.quantiteDisponible}</strong>/{don.quantite} {don.unite} disponibles
                            </span>
                            <span className="flex items-center gap-1">
                              <Calendar className="h-4 w-4 text-muted-foreground" />
                              Avant le {new Date(don.dateExpiration).toLocaleDateString("fr-FR")}
                            </span>
                          </div>
                        </div>
                        <Button onClick={() => setSelectedDon(don)} className="shrink-0">
                          Réserver
                        </Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))
          )}
        </div>

        <Dialog open={!!selectedDon} onOpenChange={(open) => !open && setSelectedDon(null)}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Réserver ce don</DialogTitle>
              <DialogDescription>Indiquez la quantité que vous souhaitez récupérer</DialogDescription>
            </DialogHeader>
            {selectedDon && (
              <div className="py-4">
                <div className="bg-muted/50 rounded-lg p-4 mb-4">
                  <h4 className="font-semibold">{selectedDon.produit}</h4>
                  <p className="text-sm text-muted-foreground">
                    {selectedDon.producteur} · {selectedDon.localisation}
                  </p>
                  <p className="text-sm mt-2">
                    <strong>{selectedDon.quantiteDisponible}</strong> {selectedDon.unite} disponibles
                  </p>
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="quantite">Quantité souhaitée ({selectedDon.unite})</Label>
                  <Input
                    id="quantite"
                    type="number"
                    placeholder={`Max: ${selectedDon.quantiteDisponible}`}
                    max={selectedDon.quantiteDisponible}
                    min={1}
                    value={quantiteReservee}
                    onChange={(e) => setQuantiteReservee(e.target.value)}
                  />
                  <p className="text-xs text-muted-foreground">
                    Vous pourrez convenir des modalités de récupération avec le producteur
                  </p>
                </div>
              </div>
            )}
            <DialogFooter>
              <Button variant="outline" onClick={() => setSelectedDon(null)}>
                Annuler
              </Button>
              <Button onClick={handleReserver} disabled={!quantiteReservee}>
                Confirmer la réservation
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </main>
    </>
  )
}
