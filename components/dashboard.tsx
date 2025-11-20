"use client"

import { useState } from "react"
import Sidebar from "./sidebar"
import MainContent from "./main-content"

export default function Dashboard() {
  const [currentSection, setCurrentSection] = useState("overview")

  return (
    <div className="flex h-screen bg-background text-foreground">
      <Sidebar currentSection={currentSection} onSectionChange={setCurrentSection} />
      <MainContent currentSection={currentSection} />
    </div>
  )
}
