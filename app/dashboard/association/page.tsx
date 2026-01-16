"use client"

import { DashboardHeader } from "@/components/dashboard/dashboard-header"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Package, TrendingUp, Clock, Search, ArrowRight, MapPin } from "lucide-react"
import Link from "next/link"

const reservationsRecentes = [
  {
    id: 1,
    produit: "Pommes Golden",
    producteur: "Ferme du Soleil",
    quantite: "50 kg",
    status: "confirmé",
    date: "2026-01-18",
  },
  {
    id: 2,
    produit: "Courgettes",
    producteur: "Jardin Bio Martin",
    quantite: "30 kg",
    status: "en attente",
    date: "2026-01-19",
  },
  {
    id: 3,
    produit: "Poires Williams",
    producteur: "Verger de la Colline",
    quantite: "25 kg",
    status: "récupéré",
    date: "2026-01-15",
  },
]

export default function AssociationDashboard() {
  return (
    <>
      <DashboardHeader title="Tableau de bord" />
      <main className="flex-1 p-4 lg:p-6 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold">Bonjour, Les Restos du Coeur</h2>
            <p className="text-muted-foreground">Découvrez les dons disponibles près de chez vous</p>
          </div>
          <Button asChild>
            <Link href="/dashboard/association/recherche">
              <Search className="h-4 w-4 mr-2" />
              Rechercher des dons
            </Link>
          </Button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Réservations actives</CardTitle>
              <Package className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">5</div>
              <p className="text-xs text-muted-foreground mt-1">à récupérer cette semaine</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Kg récupérés ce mois</CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">187</div>
              <p className="text-xs text-primary mt-1">+23% vs mois dernier</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Dons disponibles</CardTitle>
              <Clock className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">12</div>
              <p className="text-xs text-muted-foreground mt-1">dans un rayon de 30 km</p>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>Réservations récentes</CardTitle>
                <CardDescription>Vos dernières réservations de dons</CardDescription>
              </div>
              <Button variant="ghost" size="sm" asChild>
                <Link href="/dashboard/association/reservations">
                  Voir tout
                  <ArrowRight className="h-4 w-4 ml-1" />
                </Link>
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {reservationsRecentes.map((reservation) => (
                <div key={reservation.id} className="flex items-center justify-between p-4 bg-muted/50 rounded-lg">
                  <div className="flex items-center gap-4">
                    <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center">
                      <Package className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <p className="font-medium">{reservation.produit}</p>
                      <p className="text-sm text-muted-foreground flex items-center gap-1">
                        <MapPin className="h-3 w-3" />
                        {reservation.producteur} · {reservation.quantite}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <span
                      className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                        reservation.status === "confirmé"
                          ? "bg-primary/10 text-primary"
                          : reservation.status === "en attente"
                            ? "bg-accent/20 text-accent-foreground"
                            : "bg-muted text-muted-foreground"
                      }`}
                    >
                      {reservation.status}
                    </span>
                    <p className="text-xs text-muted-foreground mt-1">
                      {new Date(reservation.date).toLocaleDateString("fr-FR")}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </main>
    </>
  )
}
