import { Claim, ClaimStatus, ClaimType, ClaimCreatedBy, TimelineEvent, PublicUpdate, InternalNote, Message, Evidence } from '@/types'
import { generateId, randomChoice, randomBetween, getRandomDamageAnalysis } from '@/lib/utils'

const claimStatuses: ClaimStatus[] = ['submitted', 'triage', 'investigation', 'decision', 'payout', 'closed', 'denied']
const claimTypes: ClaimType[] = ['damage', 'loss', 'non_receipt', 'delay', 'other']
const createdByOptions: ClaimCreatedBy[] = ['customer', 'shipper', 'system']

const rootCauseTags = [
  'packaging_insufficient',
  'label_damage',
  'hub_mishandling',
  'weather_delay',
  'address_issue',
  'driver_error',
  'warehouse_damage',
  'conveyor_jam',
  'temperature_excursion',
  'theft_suspected'
]

function generateTimeline(status: ClaimStatus, createdAt: Date): TimelineEvent[] {
  const timeline: TimelineEvent[] = []
  const statusOrder: ClaimStatus[] = ['submitted', 'triage', 'investigation', 'decision', 'payout', 'closed']
  const statusIndex = statusOrder.indexOf(status === 'denied' ? 'decision' : status)
  
  let currentDate = new Date(createdAt)
  
  for (let i = 0; i <= statusIndex; i++) {
    timeline.push({
      id: generateId(),
      status: statusOrder[i],
      timestamp: currentDate.toISOString(),
      description: getStatusDescription(statusOrder[i]),
      actor: i === 0 ? 'System' : 'Claims Team'
    })
    currentDate = new Date(currentDate.getTime() + randomBetween(2, 24) * 3600000)
  }
  
  return timeline
}

function getStatusDescription(status: ClaimStatus): string {
  const descriptions: Record<ClaimStatus, string> = {
    submitted: 'Claim submitted and received',
    triage: 'Claim assigned for initial review',
    investigation: 'Investigation in progress',
    decision: 'Decision being finalized',
    payout: 'Payout approved and processing',
    closed: 'Claim resolved and closed',
    denied: 'Claim denied after review'
  }
  return descriptions[status]
}

function generatePublicUpdates(timeline: TimelineEvent[]): PublicUpdate[] {
  return timeline.map(t => ({
    id: generateId(),
    timestamp: t.timestamp,
    message: `${t.description}. Our team is working on your case.`
  }))
}

function generateInternalNotes(status: ClaimStatus, type: ClaimType): InternalNote[] {
  const notes: InternalNote[] = [
    {
      id: generateId(),
      timestamp: new Date(Date.now() - 86400000).toISOString(),
      author: 'Sam Mitchell',
      content: 'Initial review complete. Documentation appears in order.',
      type: 'note'
    }
  ]
  
  if (['investigation', 'decision', 'payout', 'closed', 'denied'].includes(status)) {
    notes.push({
      id: generateId(),
      timestamp: new Date(Date.now() - 43200000).toISOString(),
      author: 'Claims Automation',
      content: `${type === 'damage' ? 'Damage analysis completed by AI system.' : 'Tracking data reviewed.'} Policy coverage verified.`,
      type: 'note'
    })
  }
  
  if (['decision', 'payout', 'closed'].includes(status)) {
    notes.push({
      id: generateId(),
      timestamp: new Date(Date.now() - 21600000).toISOString(),
      author: 'Sam Mitchell',
      content: 'Approved for full coverage based on policy terms and evidence provided.',
      type: 'decision'
    })
  }
  
  return notes
}

function generateMessages(createdBy: ClaimCreatedBy): Message[] {
  const messages: Message[] = []
  
  if (createdBy === 'customer') {
    messages.push({
      id: generateId(),
      timestamp: new Date(Date.now() - 172800000).toISOString(),
      author: 'Alex Chen',
      authorRole: 'CUSTOMER',
      content: 'Hi, I wanted to check on the status of my claim. The package was clearly damaged when it arrived.',
      isInternal: false
    })
    messages.push({
      id: generateId(),
      timestamp: new Date(Date.now() - 86400000).toISOString(),
      author: 'Claims Support',
      authorRole: 'ADMIN',
      content: 'Thank you for reaching out. We\'re actively reviewing your case and will update you within 24-48 hours.',
      isInternal: false
    })
  }
  
  return messages
}

function generateEvidence(type: ClaimType, hasEvidence: boolean, claimId?: string): Evidence[] {
  if (!hasEvidence) return []
  
  const evidence: Evidence[] = []
  
  if (type === 'damage') {
    // Use claim ID to get consistent, different images for each claim
    const claimNum = claimId ? parseInt(claimId.replace(/\D/g, '')) || 0 : randomBetween(0, 100)
    // First image: based on claim number
    const imageNum1 = (claimNum % 8) + 1
    // Second image: offset by 4 to ensure it's always different (wraps around 1-8)
    const imageNum2 = ((claimNum + 4) % 8) + 1
    
    evidence.push({
      id: generateId(),
      type: 'image',
      url: `/mock-images/evidence/damage-${imageNum1}.jpg`,
      description: 'Photo of damaged package exterior',
      uploadedAt: new Date(Date.now() - 259200000).toISOString(),
      uploadedBy: 'Customer'
    })
    evidence.push({
      id: generateId(),
      type: 'image',
      url: `/mock-images/evidence/damage-${imageNum2}.jpg`,
      description: 'Photo of damaged contents',
      uploadedAt: new Date(Date.now() - 259200000).toISOString(),
      uploadedBy: 'Customer'
    })
  } else if (type === 'non_receipt') {
    evidence.push({
      id: generateId(),
      type: 'image',
      url: '/mock-images/delivery-proof/proof-1.jpg',
      description: 'Delivery location photo (disputed)',
      uploadedAt: new Date(Date.now() - 172800000).toISOString(),
      uploadedBy: 'Driver'
    })
  }
  
  return evidence
}

// Generate comprehensive claims
function generateClaims(): Claim[] {
  const claims: Claim[] = []
  
  // Customer's specific claims (varied statuses)
  const customerClaims: Partial<Claim>[] = [
    { id: 'claim-001', shipmentId: 'ship-001', trackingNumber: 'CRG7821456789', type: 'damage', status: 'investigation', createdBy: 'customer', claimValue: 450, description: 'Package arrived with visible crushing damage. Contents broken.' },
    { id: 'claim-002', shipmentId: 'ship-004', trackingNumber: 'CRG7821456792', type: 'non_receipt', status: 'submitted', createdBy: 'customer', claimValue: 320, description: 'Package marked as delivered but never received.' },
    { id: 'claim-003', shipmentId: 'ship-003', trackingNumber: 'CRG7821456791', type: 'delay', status: 'triage', createdBy: 'system', claimValue: 180, description: 'System-detected delay exceeding SLA. Proactive case opened.' },
    { id: 'claim-004', shipmentId: 'ship-006', trackingNumber: 'CRG7821456794', type: 'damage', status: 'closed', createdBy: 'customer', claimValue: 275, approvedAmount: 275, description: 'Minor water damage to electronics packaging.' },
  ]
  
  customerClaims.forEach((template, idx) => {
    const isActive = ['submitted', 'triage', 'investigation'].includes(template.status!)
    // Recent claims with future deadlines for active, older for closed
    const daysOld = isActive ? [1, 2, 1, 15][idx] : [1, 7, 10, 15][idx]
    const createdAt = new Date(Date.now() - daysOld * 86400000)
    const timeline = generateTimeline(template.status!, createdAt)
    // Active claims get future deadlines - make claim-001 at-risk (18 hours) for admin queue demo
    let responseDeadline: Date
    if (idx === 0 && isActive) {
      // claim-001: At-risk SLA (18 hours from now) - will show in admin urgent queue
      responseDeadline = new Date(Date.now() + 18 * 3600000)
    } else if (isActive) {
      responseDeadline = new Date(Date.now() + randomBetween(4, 6) * 86400000)
    } else {
      responseDeadline = new Date(createdAt.getTime() + 5 * 86400000)
    }
    
    claims.push({
      ...template as Claim,
      customerId: 'user-customer-1',
      shipperId: idx % 2 === 0 ? 'shipper-1' : 'shipper-4',
      shipperName: idx % 2 === 0 ? 'TechFlow Electronics' : 'AutoParts Express',
      createdAt: createdAt.toISOString(),
      updatedAt: new Date(Date.now() - idx * 3600000).toISOString(),
      evidence: generateEvidence(template.type!, true, template.id),
      timeline,
      publicUpdates: generatePublicUpdates(timeline),
      internalNotes: generateInternalNotes(template.status!, template.type!),
      messages: generateMessages(template.createdBy!),
      riskScore: randomBetween(15, 85),
      riskReasons: ['Value within normal range', template.status === 'investigation' ? 'New customer account' : 'Repeat customer - trusted'],
      rootCauseTags: template.status === 'closed' ? [randomChoice(rootCauseTags)] : undefined,
      packagingRelated: template.type === 'damage' && Math.random() > 0.5,
      slaDeadline: responseDeadline.toISOString(),
      policyId: 'policy-premium',
      damageAnalysis: template.type === 'damage' ? getRandomDamageAnalysis(template.id) : undefined,
      needsCustomerInput: template.status === 'investigation',
      customerInputRequest: template.status === 'investigation' ? 'Please upload additional photos of the damaged item.' : undefined
    })
  })

  // System-created proactive claims (6 total)
  for (let i = 0; i < 6; i++) {
    const createdAt = new Date(Date.now() - randomBetween(1, 4) * 86400000)
    const status = randomChoice(['submitted', 'triage', 'investigation'] as ClaimStatus[])
    const timeline = generateTimeline(status, createdAt)
    const type = randomChoice(['delay', 'loss'] as ClaimType[])
    const claimNum = 5 + i // Start after the 4 base claims
    // Future deadlines - 3-6 days from now
    const responseDeadline = new Date(Date.now() + randomBetween(3, 6) * 86400000)
    
    claims.push({
      id: `claim-${String(claimNum).padStart(3, '0')}`,
      shipmentId: `ship-${String(10 + i).padStart(3, '0')}`,
      trackingNumber: `CRG78214${56800 + i}`,
      type,
      status,
      createdAt: createdAt.toISOString(),
      updatedAt: new Date().toISOString(),
      createdBy: 'system',
      customerId: `customer-${i + 1}`,
      shipperId: `shipper-${(i % 5) + 1}`,
      shipperName: ['TechFlow Electronics', 'HomeGoods Direct', 'Fashion Forward Co', 'AutoParts Express', 'Wellness Warehouse'][i % 5],
      claimValue: randomBetween(100, 800),
      description: `System-detected issue: ${type === 'delay' ? 'Package exceeded expected transit time by 48+ hours' : 'No tracking updates in 72+ hours, potential loss scenario'}`,
      evidence: [],
      timeline,
      publicUpdates: generatePublicUpdates(timeline),
      internalNotes: [{ id: generateId(), timestamp: createdAt.toISOString(), author: 'Claims Automation', content: 'Proactive case opened due to anomaly detection in tracking data.', type: 'note' }],
      messages: [],
      riskScore: randomBetween(20, 60),
      riskReasons: ['Automated detection', 'Pattern matches known delay routes'],
      packagingRelated: false,
      slaDeadline: responseDeadline.toISOString(),
      policyId: 'policy-standard'
    })
  }

  // Additional varied claims for admin/shipper views
  const additionalClaimsData: { type: ClaimType; status: ClaimStatus; hub: string; route: string; packagingRelated: boolean }[] = [
    // Denver Hub - higher damage rate (seeded pattern)
    { type: 'damage', status: 'investigation', hub: 'Denver Hub', route: 'SEA → DFW', packagingRelated: true },
    { type: 'damage', status: 'closed', hub: 'Denver Hub', route: 'SEA → DFW', packagingRelated: true },
    { type: 'damage', status: 'payout', hub: 'Denver Hub', route: 'LAX → NYC', packagingRelated: false },
    { type: 'damage', status: 'triage', hub: 'Denver Hub', route: 'CHI → MIA', packagingRelated: true },
    { type: 'damage', status: 'decision', hub: 'Denver Hub', route: 'SEA → DFW', packagingRelated: false },
    
    // ATL → BOS route - more lost claims (seeded pattern)
    { type: 'loss', status: 'investigation', hub: 'Memphis Hub', route: 'ATL → BOS', packagingRelated: false },
    { type: 'loss', status: 'closed', hub: 'Memphis Hub', route: 'ATL → BOS', packagingRelated: false },
    { type: 'loss', status: 'denied', hub: 'Memphis Hub', route: 'ATL → BOS', packagingRelated: false },
    { type: 'loss', status: 'payout', hub: 'Phoenix Hub', route: 'ATL → BOS', packagingRelated: false },
    
    // Shipper-4 (AutoParts Express) - frequent packaging flags (seeded pattern)
    { type: 'damage', status: 'closed', hub: 'Phoenix Hub', route: 'LAX → NYC', packagingRelated: true },
    { type: 'damage', status: 'investigation', hub: 'Memphis Hub', route: 'CHI → MIA', packagingRelated: true },
    { type: 'damage', status: 'payout', hub: 'Denver Hub', route: 'SEA → DFW', packagingRelated: true },
    
    // Normal distribution of other claims
    { type: 'non_receipt', status: 'submitted', hub: 'Phoenix Hub', route: 'LAX → NYC', packagingRelated: false },
    { type: 'delay', status: 'closed', hub: 'Memphis Hub', route: 'CHI → MIA', packagingRelated: false },
    { type: 'other', status: 'triage', hub: 'Denver Hub', route: 'SEA → DFW', packagingRelated: false },
  ]

  additionalClaimsData.forEach((data, idx) => {
    // Make idx 10 and 11 the ONLY urgent ones for shipper-1 and shipper-4
    let shipperId = data.packagingRelated ? 'shipper-4' : `shipper-${(idx % 5) + 1}`
    let status = data.status
    
    // Override idx 10 and 11 to be the urgent ones
    if (idx === 10) {
      shipperId = 'shipper-1'
      status = 'investigation'
    } else if (idx === 11) {
      shipperId = 'shipper-4'
      status = 'triage'
    }
    
    // Calculate creation date based on status
    let daysOld: number
    let responseDeadline: Date
    
    const isActiveStatus = ['submitted', 'triage', 'investigation'].includes(status)
    const isShipperClaim = shipperId === 'shipper-1' || shipperId === 'shipper-4'
    
    if (idx === 10 || idx === 11) {
      // These 2 are the ONLY urgent claims - deadline between 36-48 hours from now
      daysOld = 3
      responseDeadline = new Date(Date.now() + randomBetween(36, 48) * 3600000) // 36-48 hours from now
    } else if (!isActiveStatus) {
      // Closed/payout/denied claims - old, deadline in past (but UI won't show SLA for resolved)
      daysOld = randomBetween(10, 30)
      responseDeadline = new Date(Date.now() - randomBetween(1, 10) * 86400000)
    } else if (isShipperClaim && isActiveStatus) {
      // Active claims for shipper - deadline comfortably in the future
      daysOld = randomBetween(1, 2)
      responseDeadline = new Date(Date.now() + randomBetween(3, 7) * 86400000) // 3-7 days from now
    } else {
      // Other active claims - mostly healthy SLAs with a few at-risk (no breached)
      daysOld = randomBetween(1, 5)
      // 75% healthy (4-8 days), 25% at-risk (12-23 hours)
      const isAtRisk = Math.random() < 0.25
      responseDeadline = isAtRisk 
        ? new Date(Date.now() + randomBetween(12, 23) * 3600000) // 12-23 hours = at risk
        : new Date(Date.now() + randomBetween(4, 8) * 86400000) // 4-8 days = healthy
    }
    
    const createdAt = new Date(Date.now() - daysOld * 86400000)
    const timeline = generateTimeline(status, createdAt)
    
    const shipperNames: Record<string, string> = {
      'shipper-1': 'TechFlow Electronics',
      'shipper-2': 'HomeGoods Direct', 
      'shipper-3': 'Fashion Forward Co',
      'shipper-4': 'AutoParts Express',
      'shipper-5': 'Wellness Warehouse'
    }
    
    claims.push({
      id: `claim-${String(10 + idx).padStart(3, '0')}`,
      shipmentId: `ship-${String(20 + idx).padStart(3, '0')}`,
      trackingNumber: `CRG78214${56820 + idx}`,
      type: data.type,
      status: status,
      createdAt: createdAt.toISOString(),
      updatedAt: new Date(Date.now() - randomBetween(1, 48) * 3600000).toISOString(),
      createdBy: randomChoice(['customer', 'shipper'] as ClaimCreatedBy[]),
      customerId: `customer-${randomBetween(1, 20)}`,
      shipperId,
      shipperName: shipperNames[shipperId],
      claimValue: randomBetween(50, 2500),
      approvedAmount: ['payout', 'closed'].includes(status) ? randomBetween(50, 2000) : undefined,
      description: `Claim for ${data.type.replace('_', ' ')} on shipment via ${data.route}`,
      evidence: generateEvidence(data.type, data.type === 'damage' || data.type === 'non_receipt', `claim-${String(10 + idx).padStart(3, '0')}`),
      timeline,
      publicUpdates: generatePublicUpdates(timeline),
      internalNotes: generateInternalNotes(status, data.type),
      messages: Math.random() > 0.7 ? generateMessages('customer') : [],
      riskScore: randomBetween(10, 95),
      riskReasons: [
        data.type === 'loss' ? 'High-value route' : 'Standard risk',
        data.packagingRelated ? 'Packaging concerns noted' : 'No packaging flags'
      ],
      rootCauseTags: status === 'closed' ? [randomChoice(rootCauseTags), ...(data.packagingRelated ? ['packaging_insufficient'] : [])] : undefined,
      packagingRelated: data.packagingRelated,
      slaDeadline: responseDeadline.toISOString(),
      policyId: randomChoice(['policy-standard', 'policy-premium', 'policy-enterprise']),
      damageAnalysis: data.type === 'damage' ? getRandomDamageAnalysis(`claim-${String(10 + idx).padStart(3, '0')}`) : undefined,
      assignedTo: status !== 'submitted' ? 'Sam Mitchell' : undefined,
      shipperActions: status !== 'submitted' ? [
        { type: 'invoice_uploaded', timestamp: new Date(Date.now() - 86400000).toISOString() }
      ] : undefined
    })
  })

  return claims
}

export const claims = generateClaims()

export function getClaimsByCustomer(customerId: string): Claim[] {
  return claims.filter(c => c.customerId === customerId)
}

export function getClaimsByShipper(shipperId: string): Claim[] {
  return claims.filter(c => c.shipperId === shipperId)
}

export function getClaimById(id: string): Claim | undefined {
  return claims.find(c => c.id === id)
}

export function getAllClaims(): Claim[] {
  return claims
}

export function getClaimsNeedingInput(): Claim[] {
  return claims.filter(c => c.status === 'investigation' || c.status === 'triage')
}

export function getRecentlyClosed(): Claim[] {
  return claims.filter(c => c.status === 'closed' || c.status === 'payout').slice(0, 10)
}

// Create a new claim and add it to the claims array
export function createClaim(data: {
  shipmentId: string
  trackingNumber: string
  type: ClaimType
  claimValue: number
  description: string
  customerId: string
  shipperId: string
  shipperName: string
  evidence?: Evidence[]
}): Claim {
  const now = new Date()
  const claimNum = claims.length + 1
  const claimId = `claim-${String(claimNum).padStart(3, '0')}`
  
  const timeline: TimelineEvent[] = [{
    id: generateId(),
    status: 'submitted',
    timestamp: now.toISOString(),
    description: 'Claim submitted and received',
    actor: 'System'
  }]
  
  const publicUpdates: PublicUpdate[] = [{
    id: generateId(),
    timestamp: now.toISOString(),
    message: 'Your claim has been submitted. Our team will review it shortly.'
  }]
  
  const newClaim: Claim = {
    id: claimId,
    shipmentId: data.shipmentId,
    trackingNumber: data.trackingNumber,
    type: data.type,
    status: 'submitted',
    createdAt: now.toISOString(),
    updatedAt: now.toISOString(),
    createdBy: 'customer',
    customerId: data.customerId,
    shipperId: data.shipperId,
    shipperName: data.shipperName,
    claimValue: data.claimValue,
    description: data.description,
    evidence: data.evidence || [],
    timeline,
    publicUpdates,
    internalNotes: [],
    messages: [],
    riskScore: randomBetween(20, 50),
    riskReasons: ['New claim - awaiting review'],
    packagingRelated: data.type === 'damage',
    slaDeadline: new Date(now.getTime() + 72 * 3600000).toISOString(),
    policyId: 'policy-standard',
    // Only add damage analysis for damage claims
    damageAnalysis: data.type === 'damage' ? getRandomDamageAnalysis(claimId) : undefined,
    needsCustomerInput: data.type === 'damage' && (!data.evidence || data.evidence.length === 0),
    customerInputRequest: data.type === 'damage' && (!data.evidence || data.evidence.length === 0)
      ? 'Please upload photos of the damaged item to help us process your claim faster.'
      : undefined
  }
  
  // Add to the beginning of the array so it shows first
  claims.unshift(newClaim)
  
  return newClaim
}

