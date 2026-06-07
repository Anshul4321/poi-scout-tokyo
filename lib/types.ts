export interface POIFeature {
  id: string
  type: 'Feature'
  geometry: {
    type: 'Point'
    coordinates: [number, number]
  }
  properties: {
    name?: string
    name_preferred?: string
    place_formatted?: string
    full_address?: string
    feature_type?: string
    mapbox_id?: string
    context?: Record<string, unknown>
  }
}
