"use client"

import { useState } from "react"
import { DashboardHeader } from "@/components/dashboard/dashboard-header"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Package, Plus, Trash2, Edit2 } from "lucide-react"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"

interface Don {
  id: number
  produit: string
  categorie: string
  quantite: number
  unite: string
  dateExpiration: string
  description: string
  status: string
}

const initialDons: Don[] = [
  {
    id: 1,
    produit: "Pommes Golden",
    categorie: "fruits",
    quantite: 120,
    unite: "kg",
    dateExpiration: "2026-01-25",
    description: "Pommes de notre verger, légèrement abîmées mais excellentes",
    status: "disponible",
  },
  {
    id: 2,
    produit: "Carottes",
    categorie: "legumes",
    quantite: 80,
    unite: "kg",
    dateExpiration: "2026-01-22",
    description: "Carottes bio de plein champ",
    status: "partiellement réservé",
  },
  {
    id: 3,
    produit: "Courgettes",
    categorie: "legumes",
    quantite: 50,
    unite: "kg",
    dateExpiration: "2026-01-20",
    description: "Dernières courgettes de la saison",
    status: "disponible",
  },
  {
    id: 4,
    produit: "Poires Williams",
    categorie: "fruits",
    quantite: 35,
    unite: "kg",
    dateExpiration: "2026-01-23",
    description: "Poires mûres à consommer rapidement",
    status: "disponible",
  },
]

export default function ProducteurDonsPage() {
  const [dons, setDons] = useState<Don[]>(initialDons)
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [newDon, setNewDon] = useState({
    produit: "",
    categorie: "",
    quantite: "",
    unite: "kg",
    dateExpiration: "",
    description: "",
  })

  const handleAddDon = () => {
    if (!newDon.produit || !newDon.categorie || !newDon.quantite) return

    const don: Don = {
      id: Date.now(),
      produit: newDon.produit,
      categorie: newDon.categorie,
      quantite: Number.parseInt(newDon.quantite),
      unite: newDon.unite,
      dateExpiration: newDon.dateExpiration,
      description: newDon.description,
      status: "disponible",
    }

    setDons([don, ...dons])
    setNewDon({ produit: "", categorie: "", quantite: "", unite: "kg", dateExpiration: "", description: "" })
    setIsDialogOpen(false)
  }

  const handleDeleteDon = (id: number) => {
    setDons(dons.filter((d) => d.id !== id))
  }

  return (
    <>
      <DashboardHeader title="Mes dons" />
      <main className="flex-1 p-4 lg:p-6 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold">Gérer vos dons</h2>
            <p className="text-muted-foreground">Proposez vos surplus aux associations partenaires</p>
          </div>
          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger asChild>
              <Button>
                <Plus className="h-4 w-4 mr-2" />
                Nouveau don
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[500px]">
              <DialogHeader>
                <DialogTitle>Proposer un nouveau don</DialogTitle>
                <DialogDescription>Décrivez les produits que vous souhaitez donner aux associations.</DialogDescription>
              </DialogHeader>
              <div className="grid gap-4 py-4">
                <div className="grid gap-2">
                  <Label htmlFor="produit">Nom du produit</Label>
                  <Input
                    id="produit"
                    placeholder="Ex: Pommes Golden"
                    value={newDon.produit}
                    onChange={(e) => setNewDon({ ...newDon, produit: e.target.value })}
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="grid gap-2">
                    <Label htmlFor="categorie">Catégorie</Label>
                    <Select value={newDon.categorie} onValueChange={(v) => setNewDon({ ...newDon, categorie: v })}>
                      <SelectTrigger>
                        <SelectValue placeholder="Sélectionner" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="fruits">Fruits</SelectItem>
                        <SelectItem value="legumes">Légumes</SelectItem>
                        <SelectItem value="herbes">Herbes aromatiques</SelectItem>
                        <SelectItem value="autre">Autre</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="quantite">Quantité</Label>
                    <div className="flex gap-2">
                      <Input
                        id="quantite"
                        type="number"
                        placeholder="100"
                        value={newDon.quantite}
                        onChange={(e) => setNewDon({ ...newDon, quantite: e.target.value })}
                      />
                      <Select value={newDon.unite} onValueChange={(v) => setNewDon({ ...newDon, unite: v })}>
                        <SelectTrigger className="w-24">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="kg">kg</SelectItem>
                          <SelectItem value="unites">unités</SelectItem>
                          <SelectItem value="caisses">caisses</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="dateExpiration">Date limite de récupération</Label>
                  <Input
                    id="dateExpiration"
                    type="date"
                    value={newDon.dateExpiration}
                    onChange={(e) => setNewDon({ ...newDon, dateExpiration: e.target.value })}
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="description">Description (optionnel)</Label>
                  <Textarea
                    id="description"
                    placeholder="Décrivez l'état des produits, les conditions de récupération..."
                    value={newDon.description}
                    onChange={(e) => setNewDon({ ...newDon, description: e.target.value })}
                  />
                </div>
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={() => setIsDialogOpen(false)}>
                  Annuler
                </Button>
                <Button onClick={handleAddDon}>Publier le don</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>

        <div className="grid gap-4">
          {dons.map((don) => (
            <Card key={don.id}>
              <CardContent className="p-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex items-start gap-4">
                    <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                      <Package className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2 flex-wrap">
                        <h3 className="font-semibold">{don.produit}</h3>
                        <span
                          className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${
                            don.status === "disponible"
                              ? "bg-primary/10 text-primary"
                              : don.status === "partiellement réservé"
                                ? "bg-accent/20 text-accent-foreground"
                                : "bg-muted text-muted-foreground"
                          }`}
                        >
                          {don.status}
                        </span>
                      </div>
                      <p className="text-sm text-muted-foreground">
                        {don.quantite} {don.unite} · {don.categorie} · Expire le{" "}
                        {new Date(don.dateExpiration).toLocaleDateString("fr-FR")}
                      </p>
                      {don.description && <p className="text-sm text-muted-foreground mt-1">{don.description}</p>}
                    </div>
                  </div>
                  <div className="flex items-center gap-2 sm:shrink-0">
                    <Button variant="outline" size="sm">
                      <Edit2 className="h-4 w-4 mr-1" />
                      Modifier
                    </Button>
                    <Button variant="outline" size="sm" onClick={() => handleDeleteDon(don.id)}>
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </main>
    </>
  )
}
