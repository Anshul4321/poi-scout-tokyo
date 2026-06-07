'use client'

import { useState } from 'react'
import Map from './Map'
import SearchBar from './SearchBar'
import ResultsList from './ResultsList'
import type { POIFeature } from '@/lib/types'

export default function AppShell() {
  const [features, setFeatures] = useState<POIFeature[]>([])
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)
  const [hasSearched, setHasSearched] = useState(false)

  async function handleSearch(query: string) {
    setLoading(true)
    setSelectedId(null)
    setHasSearched(true)
    try {
      const res = await fetch(`/api/search?q=${encodeURIComponent(query)}`)
      const data = await res.json()
      setFeatures(data.features ?? [])
    } catch {
      setFeatures([])
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="flex h-full">
      <aside className="w-80 shrink-0 flex flex-col border-r border-zinc-800 bg-zinc-900">
        <div className="p-4 border-b border-zinc-800">
          <div className="flex items-center gap-2 mb-3">
            <span className="text-orange-500 text-lg">📍</span>
            <h1 className="text-base font-semibold text-zinc-100 tracking-tight">
              POI Scout Tokyo
            </h1>
          </div>
          <SearchBar onSearch={handleSearch} loading={loading} />
        </div>

        <ResultsList
          features={features}
          selectedId={selectedId}
          onSelect={setSelectedId}
          loading={loading}
        />

        {!loading && hasSearched && features.length === 0 && (
          <div className="p-4 text-zinc-500 text-sm">No results found.</div>
        )}

        {!loading && !hasSearched && (
          <div className="p-4 text-zinc-600 text-xs leading-relaxed">
            Search for any place, restaurant, or landmark in Tokyo.
          </div>
        )}
      </aside>

      <main className="flex-1">
        <Map features={features} selectedId={selectedId} />
      </main>
    </div>
  )
}
