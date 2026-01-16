"use client"

import { DashboardHeader } from "@/components/dashboard/dashboard-header"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Package, TrendingUp, Clock, Plus, ArrowRight } from "lucide-react"
import Link from "next/link"

const recentDons = [
  { id: 1, produit: "Pommes Golden", quantite: "120 kg", status: "disponible", reservations: 2 },
  { id: 2, produit: "Carottes", quantite: "80 kg", status: "partiellement réservé", reservations: 1 },
  { id: 3, produit: "Tomates", quantite: "45 kg", status: "récupéré", reservations: 1 },
]

export default function ProducteurDashboard() {
  return (
    <>
      <DashboardHeader title="Tableau de bord" />
      <main className="flex-1 p-4 lg:p-6 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold">Bonjour, Ferme du Soleil</h2>
            <p className="text-muted-foreground">Voici un aperçu de votre activité</p>
          </div>
          <Button asChild>
            <Link href="/dashboard/producteur/dons">
              <Plus className="h-4 w-4 mr-2" />
              Nouveau don
            </Link>
          </Button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Dons actifs</CardTitle>
              <Package className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">8</div>
              <p className="text-xs text-muted-foreground mt-1">+2 cette semaine</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Kg distribués ce mois</CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">342</div>
              <p className="text-xs text-primary mt-1">+15% vs mois dernier</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">En attente de récupération</CardTitle>
              <Clock className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">3</div>
              <p className="text-xs text-muted-foreground mt-1">réservations à honorer</p>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>Dons récents</CardTitle>
                <CardDescription>Vos dernières propositions de dons</CardDescription>
              </div>
              <Button variant="ghost" size="sm" asChild>
                <Link href="/dashboard/producteur/dons">
                  Voir tout
                  <ArrowRight className="h-4 w-4 ml-1" />
                </Link>
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentDons.map((don) => (
                <div key={don.id} className="flex items-center justify-between p-4 bg-muted/50 rounded-lg">
                  <div className="flex items-center gap-4">
                    <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center">
                      <Package className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <p className="font-medium">{don.produit}</p>
                      <p className="text-sm text-muted-foreground">{don.quantite}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <span
                      className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                        don.status === "disponible"
                          ? "bg-primary/10 text-primary"
                          : don.status === "partiellement réservé"
                            ? "bg-accent/20 text-accent-foreground"
                            : "bg-muted text-muted-foreground"
                      }`}
                    >
                      {don.status}
                    </span>
                    <p className="text-xs text-muted-foreground mt-1">{don.reservations} réservation(s)</p>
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
