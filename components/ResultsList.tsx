'use client'

import type { POIFeature } from '@/lib/types'

interface Props {
  features: POIFeature[]
  selectedId: string | null
  onSelect: (id: string) => void
  loading: boolean
}

export default function ResultsList({ features, selectedId, onSelect, loading }: Props) {
  if (loading) {
    return (
      <div className="p-4 text-zinc-400 text-sm flex items-center gap-2">
        <span className="animate-pulse">Searching…</span>
      </div>
    )
  }

  if (!features.length) return null

  return (
    <div className="overflow-y-auto flex-1">
      <div className="px-4 py-2 text-xs text-zinc-500 border-b border-zinc-800">
        {features.length} result{features.length !== 1 ? 's' : ''}
      </div>
      {features.map(f => {
        const name = f.properties.name ?? f.properties.name_preferred ?? 'Unknown'
        const sub = f.properties.place_formatted ?? f.properties.full_address ?? f.properties.feature_type ?? ''
        const isSelected = f.id === selectedId

        return (
          <button
            key={f.id}
            onClick={() => onSelect(f.id)}
            className={`w-full text-left px-4 py-3 border-b border-zinc-800/70 transition-colors ${
              isSelected ? 'bg-zinc-800' : 'hover:bg-zinc-800/50'
            }`}
          >
            <div className="text-sm font-medium text-zinc-100 truncate">{name}</div>
            {sub && (
              <div className="text-xs text-zinc-400 truncate mt-0.5">{sub}</div>
            )}
          </button>
        )
      })}
    </div>
  )
}
