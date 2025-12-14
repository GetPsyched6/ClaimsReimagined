import { AnalyticsData, Hotspot, EvolutionAction } from '@/types'

export const analyticsData: AnalyticsData = {
  claimsPer10kShipments: 12.4,
  avgCycleTimeDays: 4.2,
  onTimeRate: 94.7,
  exceptionRate: 3.2,
  claimsRate: 0.124,
  openActions: 7,
  
  claimsByType: [
    { type: 'Damage', count: 42 },
    { type: 'Loss', count: 28 },
    { type: 'Non-Receipt', count: 18 },
    { type: 'Delay', count: 15 },
    { type: 'Other', count: 7 }
  ],
  
  claimsByMonth: [
    { month: 'Jul', count: 45, value: 12500 },
    { month: 'Aug', count: 52, value: 14200 },
    { month: 'Sep', count: 38, value: 9800 },
    { month: 'Oct', count: 61, value: 18400 },
    { month: 'Nov', count: 55, value: 15600 },
    { month: 'Dec', count: 48, value: 13200 }
  ],
  
  claimsByHub: [
    { hub: 'Denver Hub', count: 45, rate: 18.2 },
    { hub: 'Memphis Hub', count: 32, rate: 11.4 },
    { hub: 'Phoenix Hub', count: 28, rate: 9.8 }
  ],
  
  claimsByRoute: [
    { route: 'ATL → BOS', count: 22, rate: 15.8 },
    { route: 'SEA → DFW', count: 18, rate: 13.2 },
    { route: 'LAX → NYC', count: 15, rate: 8.4 },
    { route: 'CHI → MIA', count: 12, rate: 7.1 }
  ],
  
  topProblematicRoutes: [
    { route: 'ATL → BOS', claims: 22, rate: 15.8 },
    { route: 'SEA → DFW', claims: 18, rate: 13.2 },
    { route: 'CHI → MIA (Express)', claims: 8, rate: 12.1 }
  ],
  
  topProblematicWarehouses: [
    { warehouse: 'Denver Hub', claims: 45, rate: 18.2 },
    { warehouse: 'Memphis Annex B', claims: 12, rate: 14.5 },
    { warehouse: 'Phoenix Sort Center', claims: 8, rate: 11.2 }
  ]
}

export const hotspots: Hotspot[] = [
  {
    id: 'hotspot-1',
    type: 'warehouse',
    name: 'Denver Hub',
    claimsCount: 45,
    claimsRate: 18.2,
    avgRate: 10.5,
    primaryIssue: 'Conveyor belt damage incidents',
    impactedClaimIds: ['claim-010', 'claim-011', 'claim-012', 'claim-013', 'claim-014'],
    trend: 'worsening'
  },
  {
    id: 'hotspot-2',
    type: 'route',
    name: 'ATL → BOS',
    claimsCount: 22,
    claimsRate: 15.8,
    avgRate: 10.5,
    primaryIssue: 'High loss rate during overnight transfers',
    impactedClaimIds: ['claim-015', 'claim-016', 'claim-017', 'claim-018'],
    trend: 'stable'
  },
  {
    id: 'hotspot-3',
    type: 'shipper',
    name: 'AutoParts Express',
    claimsCount: 15,
    claimsRate: 24.3,
    avgRate: 12.4,
    primaryIssue: 'Packaging-related damage claims',
    impactedClaimIds: ['claim-019', 'claim-020', 'claim-021'],
    trend: 'improving'
  },
  {
    id: 'hotspot-4',
    type: 'route',
    name: 'SEA → DFW',
    claimsCount: 18,
    claimsRate: 13.2,
    avgRate: 10.5,
    primaryIssue: 'Weather-related delays and handling issues',
    impactedClaimIds: ['claim-010', 'claim-011'],
    trend: 'worsening'
  },
  {
    id: 'hotspot-5',
    type: 'warehouse',
    name: 'Memphis Annex B',
    claimsCount: 12,
    claimsRate: 14.5,
    avgRate: 10.5,
    primaryIssue: 'Scan gap detection - packages going dark',
    impactedClaimIds: ['claim-015', 'claim-016'],
    trend: 'stable'
  }
]

export const evolutionActions: EvolutionAction[] = [
  {
    id: 'action-1',
    title: 'Install additional conveyor padding at Denver Hub',
    owner: 'Operations Team',
    status: 'in_progress',
    linkedHotspotId: 'hotspot-1',
    linkedHotspotName: 'Denver Hub',
    createdAt: new Date(Date.now() - 7 * 86400000).toISOString(),
    impact: {
      before: 18.2,
      after: 12.1,
      metric: 'Claims per 10k shipments'
    }
  },
  {
    id: 'action-2',
    title: 'Implement enhanced tracking for ATL → BOS overnight segment',
    owner: 'Tracking Systems',
    status: 'planned',
    linkedHotspotId: 'hotspot-2',
    linkedHotspotName: 'ATL → BOS',
    createdAt: new Date(Date.now() - 3 * 86400000).toISOString()
  },
  {
    id: 'action-3',
    title: 'Packaging guidelines shared with AutoParts Express',
    owner: 'Shipper Relations',
    status: 'done',
    linkedHotspotId: 'hotspot-3',
    linkedHotspotName: 'AutoParts Express',
    createdAt: new Date(Date.now() - 21 * 86400000).toISOString(),
    impact: {
      before: 24.3,
      after: 18.7,
      metric: 'Packaging-related claims rate'
    }
  },
  {
    id: 'action-4',
    title: 'Add weather delay auto-notification for SEA routes',
    owner: 'Customer Experience',
    status: 'in_progress',
    linkedHotspotId: 'hotspot-4',
    linkedHotspotName: 'SEA → DFW',
    createdAt: new Date(Date.now() - 5 * 86400000).toISOString()
  },
  {
    id: 'action-5',
    title: 'Deploy additional scanners at Memphis Annex B entry/exit',
    owner: 'Infrastructure',
    status: 'planned',
    linkedHotspotId: 'hotspot-5',
    linkedHotspotName: 'Memphis Annex B',
    createdAt: new Date(Date.now() - 2 * 86400000).toISOString()
  },
  {
    id: 'action-6',
    title: 'Train Denver Hub night shift on fragile handling protocols',
    owner: 'HR & Training',
    status: 'done',
    linkedHotspotId: 'hotspot-1',
    linkedHotspotName: 'Denver Hub',
    createdAt: new Date(Date.now() - 30 * 86400000).toISOString(),
    impact: {
      before: 22.5,
      after: 18.2,
      metric: 'Night shift damage rate'
    }
  },
  {
    id: 'action-7',
    title: 'Implement cushioning requirements for electronics SKUs',
    owner: 'Policy Team',
    status: 'in_progress',
    linkedHotspotId: 'hotspot-3',
    linkedHotspotName: 'AutoParts Express',
    createdAt: new Date(Date.now() - 10 * 86400000).toISOString()
  }
]

export const shipperInsights = {
  claimReasons: [
    { reason: 'Insufficient cushioning', count: 8, trend: 'down' },
    { reason: 'Box too large for contents', count: 5, trend: 'stable' },
    { reason: 'Label placement issues', count: 3, trend: 'up' },
    { reason: 'Fragile items not marked', count: 4, trend: 'down' }
  ],
  claimsByDestination: [
    { region: 'Northeast', count: 12, rate: 14.2 },
    { region: 'Southeast', count: 8, rate: 11.5 },
    { region: 'Midwest', count: 6, rate: 9.8 },
    { region: 'Southwest', count: 4, rate: 8.2 },
    { region: 'West', count: 5, rate: 7.9 }
  ],
  recommendations: [
    {
      id: 'rec-1',
      title: 'Improve label adhesion',
      description: 'Switch to weather-resistant labels for outdoor storage zones',
      impact: 'High',
      effort: 'Low'
    },
    {
      id: 'rec-2', 
      title: 'Add cushioning for fragile SKUs',
      description: 'Electronics and glassware need minimum 2" foam padding',
      impact: 'High',
      effort: 'Medium'
    },
    {
      id: 'rec-3',
      title: 'Right-size box selection',
      description: 'Use auto-boxing or box-fit algorithm to reduce movement in transit',
      impact: 'Medium',
      effort: 'High'
    },
    {
      id: 'rec-4',
      title: 'Apply FRAGILE stickers consistently',
      description: 'Automated sticker application at pack stations',
      impact: 'Medium',
      effort: 'Low'
    },
    {
      id: 'rec-5',
      title: 'Review tape sealing process',
      description: 'Double-tape heavy packages to prevent opening in transit',
      impact: 'Low',
      effort: 'Low'
    }
  ],
  packagingFeedback: [
    {
      claimId: 'claim-019',
      issue: 'Box crushed due to thin cardboard walls',
      suggestion: 'Use 32 ECT or higher for items over 5 lbs'
    },
    {
      claimId: 'claim-020',
      issue: 'Item shifted inside oversized box',
      suggestion: 'Add void fill or use smaller box'
    },
    {
      claimId: 'claim-021',
      issue: 'Water damage through unsealed seam',
      suggestion: 'Apply water-resistant tape on all seams'
    }
  ]
}

