export type UserRole = 'CUSTOMER' | 'SHIPPER' | 'ADMIN'

export interface User {
  id: string
  email: string
  name: string
  role: UserRole
  avatar?: string
  companyName?: string
}

export type ShipmentStatus = 'on_time' | 'delayed' | 'delivered' | 'exception'

export interface OrderItem {
  id: string
  name: string
  description: string
  image: string
  quantity: number
  price: number
  category: string
  sku: string
}

export interface Shipment {
  id: string
  trackingNumber: string
  orderNumber: string
  origin: string
  destination: string
  status: ShipmentStatus
  estimatedDelivery: string
  actualDelivery?: string
  weight: number
  dimensions: string
  shipperId: string
  customerId: string
  shipperName: string
  createdAt: string
  orderDate: string
  lastScanLocation?: string
  lastScanTime?: string
  route: string
  hub: string
  hasProactiveAlert?: boolean
  proactiveAlertReason?: string
  scanHistory: ScanEvent[]
  items: OrderItem[]
  subtotal: number
  shippingCost: number
  totalAmount: number
  deliveryAddress: {
    name: string
    street: string
    city: string
    state: string
    zip: string
  }
}

export interface ScanEvent {
  timestamp: string
  location: string
  status: string
  hub?: string
}

export type ClaimStatus = 'submitted' | 'triage' | 'investigation' | 'decision' | 'payout' | 'closed' | 'denied'
export type ClaimType = 'damage' | 'loss' | 'non_receipt' | 'delay' | 'other'
export type ClaimCreatedBy = 'customer' | 'shipper' | 'system'

export interface Claim {
  id: string
  shipmentId: string
  trackingNumber: string
  type: ClaimType
  status: ClaimStatus
  createdAt: string
  updatedAt: string
  createdBy: ClaimCreatedBy
  customerId: string
  shipperId: string
  shipperName: string
  claimValue: number
  approvedAmount?: number
  description: string
  evidence: Evidence[]
  timeline: TimelineEvent[]
  publicUpdates: PublicUpdate[]
  internalNotes: InternalNote[]
  messages: Message[]
  riskScore?: number
  riskReasons?: string[]
  rootCauseTags?: string[]
  packagingRelated?: boolean
  slaDeadline?: string
  assignedTo?: string
  policyId?: string
  damageAnalysis?: {
    cause: string
    confidence: number
  }
  needsCustomerInput?: boolean
  customerInputRequest?: string
  shipperActions?: ShipperAction[]
}

export interface Evidence {
  id: string
  type: 'image' | 'document' | 'video'
  url: string
  description: string
  uploadedAt: string
  uploadedBy: string
}

export interface TimelineEvent {
  id: string
  status: ClaimStatus
  timestamp: string
  description: string
  actor?: string
}

export interface PublicUpdate {
  id: string
  timestamp: string
  message: string
}

export interface InternalNote {
  id: string
  timestamp: string
  author: string
  content: string
  type: 'note' | 'decision' | 'escalation'
}

export interface Message {
  id: string
  timestamp: string
  author: string
  authorRole: UserRole
  content: string
  isInternal: boolean
}

export interface ShipperAction {
  type: 'invoice_uploaded' | 'packaging_proof' | 'perspective_provided' | 'value_confirmed'
  timestamp: string
  data?: string
}

export interface Shipper {
  id: string
  name: string
  contactEmail: string
  tier: 'standard' | 'premium' | 'enterprise'
  claimsCount: number
  packagingScore: number
  avgResolutionDays: number
}

export interface Policy {
  id: string
  name: string
  coverage: string[]
  maxPayout: number
  deductible: number
  processingDays: number
}

export interface Hotspot {
  id: string
  type: 'route' | 'warehouse' | 'shipper'
  name: string
  claimsCount: number
  claimsRate: number
  avgRate: number
  primaryIssue: string
  impactedClaimIds: string[]
  trend: 'improving' | 'worsening' | 'stable'
}

export interface EvolutionAction {
  id: string
  title: string
  owner: string
  status: 'planned' | 'in_progress' | 'done'
  linkedHotspotId: string
  linkedHotspotName: string
  createdAt: string
  impact?: {
    before: number
    after: number
    metric: string
  }
}

export interface AnalyticsData {
  claimsPer10kShipments: number
  avgCycleTimeDays: number
  onTimeRate: number
  exceptionRate: number
  claimsRate: number
  openActions: number
  claimsByType: { type: string; count: number }[]
  claimsByMonth: { month: string; count: number; value: number }[]
  claimsByHub: { hub: string; count: number; rate: number }[]
  claimsByRoute: { route: string; count: number; rate: number }[]
  topProblematicRoutes: { route: string; claims: number; rate: number }[]
  topProblematicWarehouses: { warehouse: string; claims: number; rate: number }[]
}

