"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Search } from "lucide-react"

export default function GlobalSearch() {
  const [searchTerm, setSearchTerm] = useState("")
  const router = useRouter()

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    if (searchTerm.trim()) {
      // In a real application, this would navigate to a dedicated search results page
      // or trigger a global search API. For now, we'll simulate a search.
      alert(`Simulating global search for: "${searchTerm}"`)
      // Example: router.push(`/search?q=${encodeURIComponent(searchTerm)}`);
    }
  }

  return (
    <form onSubmit={handleSearch} className="relative flex items-center w-full max-w-xs">
      <Input
        type="text"
        placeholder="Search SafeSpace..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        className="pr-10"
      />
      <Button type="submit" variant="ghost" size="icon" className="absolute right-1 h-8 w-8">
        <Search className="h-4 w-4" />
        <span className="sr-only">Search</span>
      </Button>
    </form>
  )
}
