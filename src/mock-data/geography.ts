// Geographic mock data for hubs, routes, drivers, and risk zones

export interface Hub {
  id: string
  name: string
  city: string
  state: string
  lat: number
  lon: number
  claimsCount: number
  claimsRate: number
  avgRate: number
  primaryIssue?: string
}

export interface Route {
  id: string
  name: string
  originHubId: string
  destinationHubId: string
  claimsCount: number
  claimsRate: number
  avgRate: number
  primaryIssue?: string
}

export interface Driver {
  id: string
  name: string
  hubId: string
  locale: string
  deliveryCount: number
  claimsCount: number
  claimsRate: number
  avgRate: number
  primaryIssue?: string
}

export interface PorchPiracyZone {
  id: string
  region: string
  state: string
  riskLevel: 'low' | 'medium' | 'high'
  incidentRate: number
  avgRate: number
}

export interface ShipperRisk {
  id: string
  name: string
  packagingFlagRate: number
  avgRate: number
  packagingIssues: string[]
}

// US Hubs with coordinates for map
export const hubs: Hub[] = [
  {
    id: 'hub-denver',
    name: 'Denver Hub',
    city: 'Denver',
    state: 'CO',
    lat: 39.7392,
    lon: -104.9903,
    claimsCount: 45,
    claimsRate: 18.2,
    avgRate: 10.5,
    primaryIssue: 'Conveyor belt damage incidents'
  },
  {
    id: 'hub-memphis',
    name: 'Memphis Hub',
    city: 'Memphis',
    state: 'TN',
    lat: 35.1495,
    lon: -90.0490,
    claimsCount: 32,
    claimsRate: 11.4,
    avgRate: 10.5,
    primaryIssue: 'Overnight sort delays'
  },
  {
    id: 'hub-newark',
    name: 'Newark Hub',
    city: 'Newark',
    state: 'NJ',
    lat: 40.7357,
    lon: -74.1724,
    claimsCount: 28,
    claimsRate: 14.2,
    avgRate: 10.5,
    primaryIssue: 'High loss rate in transfer zone'
  },
  {
    id: 'hub-lax',
    name: 'Los Angeles Hub',
    city: 'Los Angeles',
    state: 'CA',
    lat: 33.9425,
    lon: -118.4081,
    claimsCount: 22,
    claimsRate: 9.8,
    avgRate: 10.5
  },
  {
    id: 'hub-chicago',
    name: 'Chicago Hub',
    city: 'Chicago',
    state: 'IL',
    lat: 41.8781,
    lon: -87.6298,
    claimsCount: 18,
    claimsRate: 8.9,
    avgRate: 10.5
  },
  {
    id: 'hub-dallas',
    name: 'Dallas Hub',
    city: 'Dallas',
    state: 'TX',
    lat: 32.7767,
    lon: -96.7970,
    claimsCount: 15,
    claimsRate: 7.2,
    avgRate: 10.5
  },
  {
    id: 'hub-atlanta',
    name: 'Atlanta Hub',
    city: 'Atlanta',
    state: 'GA',
    lat: 33.7490,
    lon: -84.3880,
    claimsCount: 20,
    claimsRate: 10.1,
    avgRate: 10.5
  },
  {
    id: 'hub-seattle',
    name: 'Seattle Hub',
    city: 'Seattle',
    state: 'WA',
    lat: 47.6062,
    lon: -122.3321,
    claimsCount: 12,
    claimsRate: 8.5,
    avgRate: 10.5
  },
  {
    id: 'hub-nyc',
    name: 'New York Hub',
    city: 'New York',
    state: 'NY',
    lat: 40.7128,
    lon: -74.0060,
    claimsCount: 35,
    claimsRate: 12.8,
    avgRate: 10.5,
    primaryIssue: 'Urban delivery challenges'
  },
  {
    id: 'hub-phoenix',
    name: 'Phoenix Hub',
    city: 'Phoenix',
    state: 'AZ',
    lat: 33.4484,
    lon: -112.0740,
    claimsCount: 14,
    claimsRate: 9.2,
    avgRate: 10.5
  }
]

export const routes: Route[] = [
  {
    id: 'route-atl-bos',
    name: 'ATL → BOS',
    originHubId: 'hub-atlanta',
    destinationHubId: 'hub-newark',
    claimsCount: 22,
    claimsRate: 15.8,
    avgRate: 10.5,
    primaryIssue: 'High loss rate during overnight transfers'
  },
  {
    id: 'route-sea-dfw',
    name: 'SEA → DFW',
    originHubId: 'hub-seattle',
    destinationHubId: 'hub-dallas',
    claimsCount: 18,
    claimsRate: 13.2,
    avgRate: 10.5,
    primaryIssue: 'Weather-related delays and handling issues'
  },
  {
    id: 'route-lax-nyc',
    name: 'LAX → NYC',
    originHubId: 'hub-lax',
    destinationHubId: 'hub-nyc',
    claimsCount: 15,
    claimsRate: 8.4,
    avgRate: 10.5
  },
  {
    id: 'route-chi-mia',
    name: 'CHI → MIA',
    originHubId: 'hub-chicago',
    destinationHubId: 'hub-atlanta',
    claimsCount: 12,
    claimsRate: 7.1,
    avgRate: 10.5
  },
  {
    id: 'route-den-phx',
    name: 'DEN → PHX',
    originHubId: 'hub-denver',
    destinationHubId: 'hub-phoenix',
    claimsCount: 8,
    claimsRate: 11.5,
    avgRate: 10.5,
    primaryIssue: 'Temperature excursion in summer'
  }
]

export const drivers: Driver[] = [
  {
    id: 'driver-101',
    name: 'Mike Johnson',
    hubId: 'hub-nyc',
    locale: 'NY',
    deliveryCount: 2450,
    claimsCount: 8,
    claimsRate: 0.33,
    avgRate: 0.25
  },
  {
    id: 'driver-102',
    name: 'Sarah Chen',
    hubId: 'hub-nyc',
    locale: 'NY',
    deliveryCount: 3200,
    claimsCount: 15,
    claimsRate: 0.47,
    avgRate: 0.25,
    primaryIssue: 'Above-average non-receipt claims'
  },
  {
    id: 'driver-103',
    name: 'James Wilson',
    hubId: 'hub-newark',
    locale: 'NJ',
    deliveryCount: 2100,
    claimsCount: 4,
    claimsRate: 0.19,
    avgRate: 0.25
  },
  {
    id: 'driver-104',
    name: 'Maria Garcia',
    hubId: 'hub-lax',
    locale: 'CA',
    deliveryCount: 2800,
    claimsCount: 6,
    claimsRate: 0.21,
    avgRate: 0.25
  },
  {
    id: 'driver-105',
    name: 'David Lee',
    hubId: 'hub-denver',
    locale: 'CO',
    deliveryCount: 1900,
    claimsCount: 9,
    claimsRate: 0.47,
    avgRate: 0.25,
    primaryIssue: 'Handling damage reports'
  }
]

export const porchPiracyZones: PorchPiracyZone[] = [
  {
    id: 'zone-sf',
    region: 'San Francisco Bay Area',
    state: 'CA',
    riskLevel: 'high',
    incidentRate: 4.2,
    avgRate: 1.8
  },
  {
    id: 'zone-nyc',
    region: 'New York Metro',
    state: 'NY',
    riskLevel: 'high',
    incidentRate: 3.8,
    avgRate: 1.8
  },
  {
    id: 'zone-chicago',
    region: 'Chicago Metro',
    state: 'IL',
    riskLevel: 'medium',
    incidentRate: 2.4,
    avgRate: 1.8
  },
  {
    id: 'zone-la',
    region: 'Los Angeles Metro',
    state: 'CA',
    riskLevel: 'high',
    incidentRate: 3.5,
    avgRate: 1.8
  },
  {
    id: 'zone-denver',
    region: 'Denver Metro',
    state: 'CO',
    riskLevel: 'low',
    incidentRate: 1.2,
    avgRate: 1.8
  }
]

export const shipperRisks: ShipperRisk[] = [
  {
    id: 'shipper-1',
    name: 'TechFlow Electronics',
    packagingFlagRate: 8.2,
    avgRate: 12.4,
    packagingIssues: []
  },
  {
    id: 'shipper-2',
    name: 'HomeGoods Direct',
    packagingFlagRate: 15.8,
    avgRate: 12.4,
    packagingIssues: ['Insufficient cushioning for fragile items']
  },
  {
    id: 'shipper-4',
    name: 'AutoParts Express',
    packagingFlagRate: 24.3,
    avgRate: 12.4,
    packagingIssues: ['Heavy items in thin cardboard', 'Missing void fill', 'Oversized boxes']
  },
  {
    id: 'shipper-3',
    name: 'Fashion Forward Co',
    packagingFlagRate: 5.2,
    avgRate: 12.4,
    packagingIssues: []
  },
  {
    id: 'shipper-5',
    name: 'Wellness Warehouse',
    packagingFlagRate: 11.5,
    avgRate: 12.4,
    packagingIssues: ['Liquid items need better sealing']
  }
]

// Helper functions
export function getHubById(id: string): Hub | undefined {
  return hubs.find(h => h.id === id)
}

export function getRouteById(id: string): Route | undefined {
  return routes.find(r => r.id === id)
}

export function getDriverById(id: string): Driver | undefined {
  return drivers.find(d => d.id === id)
}

export function getShipperRiskById(id: string): ShipperRisk | undefined {
  return shipperRisks.find(s => s.id === id)
}

export function getPorchPiracyRiskByState(state: string): PorchPiracyZone | undefined {
  return porchPiracyZones.find(z => z.state === state)
}

// Locale-filtered hubs for jurisdiction
export function getHubsByState(state: string): Hub[] {
  return hubs.filter(h => h.state === state)
}

