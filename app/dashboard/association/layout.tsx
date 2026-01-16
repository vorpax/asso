"use client"

import type React from "react"

import { Sidebar } from "@/components/dashboard/sidebar"
import { useState } from "react"

export default function AssociationLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const [sidebarOpen, setSidebarOpen] = useState(false)

  return (
    <div className="flex min-h-screen">
      <div className={`fixed inset-0 z-40 lg:hidden ${sidebarOpen ? "block" : "hidden"}`}>
        <div className="absolute inset-0 bg-background/80" onClick={() => setSidebarOpen(false)} />
        <div className="absolute left-0 top-0 h-full">
          <Sidebar type="association" />
        </div>
      </div>
      <div className="hidden lg:block">
        <Sidebar type="association" />
      </div>
      <div className="flex-1 flex flex-col">{children}</div>
    </div>
  )
}
