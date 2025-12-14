import { useState, useRef } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Textarea } from '@/components/ui/textarea'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs'
import { StatusPill } from '@/components/StatusPill'
import { Timeline } from '@/components/Timeline'
import { DamageAnalysis } from '@/components/DamageAnalysis'
import { getClaimById, claims } from '@/mock-data/claims'
import { getShipmentById } from '@/mock-data/shipments'
import { policies } from '@/mock-data/policies'
import { hubs, routes, drivers, porchPiracyZones, shipperRisks, getHubById, getDriverById, getShipperRiskById } from '@/mock-data/geography'
import { formatDateTime, formatCurrency, formatTimeAgo, generateId } from '@/lib/utils'
import { 
  ArrowLeft, MessageSquare, Image, Send, Clock, AlertCircle, Check, X,
  FileText, MapPin, Package, Shield, AlertTriangle, Zap, CheckCircle,
  XCircle, FileQuestion, ChevronUp, Sparkles, BarChart3, ExternalLink,
  Play, Truck, User, Home, TrendingUp, TrendingDown, Activity, BookOpen,
  ClipboardList, Search as SearchIcon, Flag, MessageCircle
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog'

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

// Activity log entry type
interface ActivityLogEntry {
  id: string
  timestamp: string
  action: string
  details: string
  actor: string
}

// Task type
interface Task {
  id: string
  text: string
  status: 'pending' | 'done'
  createdAt: string
}

// Similar claim type
interface SimilarClaim {
  id: string
  outcome: string
  matchedCause: string
  value: number
}

export function AdminClaimWorkspace() {
  const { claimId } = useParams<{ claimId: string }>()
  const navigate = useNavigate()
  const [activeTab, setActiveTab] = useState('overview')
  const [internalNote, setInternalNote] = useState('')
  const [publicUpdate, setPublicUpdate] = useState('')
  const [showDecisionModal, setShowDecisionModal] = useState(false)
  const [decisionType, setDecisionType] = useState<'approve' | 'partial' | 'deny' | 'escalate' | 'request_docs' | 'close' | null>(null)
  const [selectedRootCauses, setSelectedRootCauses] = useState<string[]>([])
  const [localStatus, setLocalStatus] = useState<string | null>(null)
  
  // Playbook state
  const [activityLog, setActivityLog] = useState<ActivityLogEntry[]>([])
  const [tasks, setTasks] = useState<Task[]>([])
  const [subStatus, setSubStatus] = useState<string[]>([])
  const [similarClaims, setSimilarClaims] = useState<SimilarClaim[]>([])
  const [showSimilarClaims, setShowSimilarClaims] = useState(false)
  
  // Refs for scrolling to sections
  const damageAnalysisRef = useRef<HTMLDivElement>(null)
  const evidenceRef = useRef<HTMLDivElement>(null)
  const timelineRef = useRef<HTMLDivElement>(null)
  const activityRef = useRef<HTMLDivElement>(null)
  
  // Helper to scroll to a section
  const scrollToSection = (ref: React.RefObject<HTMLDivElement | null>, tabToActivate?: string) => {
    if (tabToActivate) {
      setActiveTab(tabToActivate)
    }
    // Small delay to allow tab to render
    setTimeout(() => {
      ref.current?.scrollIntoView({ behavior: 'smooth', block: 'center' })
    }, 100)
  }

  const claim = claimId ? getClaimById(claimId) : claims[0]
  const shipment = claim ? getShipmentById(claim.shipmentId) : null
  const policy = claim ? policies.find(p => p.id === claim.policyId) : null

  if (!claim) {
    return (
      <div className="flex flex-col items-center justify-center py-12">
        <p className="text-lg font-medium text-surface-900 dark:text-white">Claim not found</p>
        <Link to="/app/admin" className="mt-4">
          <Button variant="outline">Back to Queue</Button>
        </Link>
      </div>
    )
  }

  const currentStatus = localStatus || claim.status

  // Add activity log entry
  const addActivity = (action: string, details: string) => {
    setActivityLog(prev => [{
      id: generateId(),
      timestamp: new Date().toISOString(),
      action,
      details,
      actor: 'Admin User'
    }, ...prev])
  }

  // Add task
  const addTask = (text: string) => {
    setTasks(prev => [{
      id: generateId(),
      text,
      status: 'pending',
      createdAt: new Date().toISOString()
    }, ...prev])
  }

  // Toggle task status
  const toggleTask = (taskId: string) => {
    setTasks(prev => prev.map(t => 
      t.id === taskId ? { ...t, status: t.status === 'pending' ? 'done' : 'pending' } : t
    ))
  }

  // Add sub-status
  const addSubStatus = (status: string) => {
    if (!subStatus.includes(status)) {
      setSubStatus(prev => [...prev, status])
    }
  }

  // Playbook actions by claim type
  const executePlaybookAction = (actionId: string) => {
    switch (actionId) {
      // Damage actions
      case 'analyze_damage':
        addActivity('Damage Analysis', 'AI damage analysis initiated - reviewing evidence photos')
        scrollToSection(damageAnalysisRef, 'overview')
        break
      case 'check_packaging':
        addActivity('Packaging Check', 'Verified packaging compliance against standards')
        addTask('Review packaging photos against policy requirements')
        scrollToSection(evidenceRef, 'overview')
        break
      case 'request_photos':
        addActivity('Document Request', 'Requested additional photos from customer')
        addSubStatus('WaitingOnDocs')
        addTask('Follow up on photo request in 48 hours')
        setActiveTab('activity')
        break
      case 'compare_similar':
        // Generate similar claims
        setSimilarClaims([
          { id: 'claim-010', outcome: 'Approved', matchedCause: claim.damageAnalysis?.cause || 'Crush damage', value: 320 },
          { id: 'claim-014', outcome: 'Partial', matchedCause: claim.damageAnalysis?.cause || 'Crush damage', value: 450 },
          { id: 'claim-019', outcome: 'Approved', matchedCause: 'Similar packaging issue', value: 280 }
        ])
        setShowSimilarClaims(true)
        addActivity('Similar Claims', 'Compared against 3 similar past claims')
        break
      case 'flag_packaging':
        setSelectedRootCauses(prev => prev.includes('packaging_insufficient') ? prev : [...prev, 'packaging_insufficient'])
        addActivity('Root Cause Tagged', 'Flagged as packaging-related issue')
        setActiveTab('activity')
        break
      case 'recommend_resolution':
        addActivity('Resolution Recommendation', `Suggested action: Approve partial claim for ${formatCurrency(claim.claimValue * 0.75)} based on packaging compliance gap`)
        setActiveTab('activity')
        break

      // Loss actions
      case 'initiate_trace':
        addActivity('Trace Initiated', 'Package trace started across all hub systems')
        addSubStatus('TraceInProgress')
        addTask('Check trace results in 24 hours')
        setActiveTab('activity')
        break
      case 'check_customs':
        addActivity('Customs Check', 'Verified no customs hold signals on shipment')
        setActiveTab('activity')
        break
      case 'check_scan_gap':
        addActivity('Scan Gap Analysis', `Last scan at ${shipment?.hub || 'Denver Hub'} - ${shipment?.hasProactiveAlert ? 'GAP DETECTED' : 'No unusual gaps'}`)
        scrollToSection(timelineRef, 'overview')
        break
      case 'message_terminal':
        addActivity('Terminal Contact', `Message sent to ${shipment?.hub || 'Denver Hub'} operations team`)
        addTask('Await terminal response')
        setActiveTab('activity')
        break
      case 'escalate_security':
        addActivity('Security Escalation', 'Case escalated to hub security team for investigation')
        setSelectedRootCauses(prev => prev.includes('theft_suspected') ? prev : [...prev, 'theft_suspected'])
        addSubStatus('SecurityReview')
        setActiveTab('activity')
        break

      // Non-receipt actions
      case 'pull_delivery':
        addActivity('Delivery Details Retrieved', 'GPS coordinates: 40.7128° N, 74.0060° W - Photo available')
        scrollToSection(evidenceRef, 'overview')
        break
      case 'message_driver':
        addActivity('Driver Contact', 'Message sent to delivery driver for statement')
        addSubStatus('DriverContacted')
        addTask('Follow up with driver')
        setActiveTab('activity')
        break
      case 'check_porch_piracy': {
        const zone = porchPiracyZones.find(z => z.state === 'NY') || porchPiracyZones[1]
        addActivity('Porch Piracy Risk Check', `Region risk level: ${zone.riskLevel.toUpperCase()} (${zone.incidentRate}% vs ${zone.avgRate}% avg)`)
        setActiveTab('insights')
        break
      }
      case 'request_statement':
        addActivity('Statement Request', 'Customer statement request sent')
        addSubStatus('WaitingOnDocs')
        addTask('Review customer statement when received')
        setActiveTab('activity')
        break
      case 'request_police_report':
        if (claim.claimValue > 500) {
          addActivity('Police Report Request', 'Police report required for high-value claim')
          addSubStatus('WaitingOnPoliceReport')
          addTask('Verify police report submission')
          setActiveTab('activity')
        }
        break

      // Delay actions
      case 'verify_sla':
        addActivity('SLA Verification', `Original SLA: ${shipment?.estimatedDelivery || 'N/A'} - Actual: ${shipment?.actualDelivery || 'In Transit'} - SLA ${shipment?.status === 'delayed' ? 'BREACHED' : 'Within Limits'}`)
        scrollToSection(timelineRef, 'overview')
        break
      case 'check_delay_cause': {
        const delayCauses = ['Weather event', 'Hub congestion', 'Customs hold', 'Address issue', 'Vehicle breakdown']
        const cause = delayCauses[Math.floor(Math.random() * delayCauses.length)]
        addActivity('Delay Cause Analysis', `Root cause identified: ${cause}`)
        setSelectedRootCauses(prev => prev.includes('weather_delay') ? prev : [...prev, 'weather_delay'])
        setActiveTab('activity')
        break
      }
      case 'calculate_refund': {
        const refundAmount = claim.claimValue * 0.5
        addActivity('Refund Calculation', `Eligible shipping refund: ${formatCurrency(refundAmount)} (50% of service cost due to delay)`)
        setActiveTab('activity')
        break
      }
      case 'check_service_guarantee':
        addActivity('Service Guarantee Check', 'Money-back guarantee applies - customer eligible for shipping cost refund')
        addTask('Process shipping refund')
        setActiveTab('policy')
        break
      case 'contact_operations':
        addActivity('Operations Contacted', `Escalated to operations team for route ${shipment?.route || 'N/A'} review`)
        addTask('Await operations response')
        setActiveTab('activity')
        break
      case 'offer_compensation':
        addActivity('Compensation Offered', 'Customer offered 20% discount on next shipment as goodwill gesture')
        setActiveTab('activity')
        break

      // Other claim actions
      case 'classify_issue':
        addActivity('Issue Classification', 'Reviewing claim details to determine appropriate category')
        addTask('Reclassify claim if needed')
        setActiveTab('activity')
        break
      case 'request_details':
        addActivity('Details Requested', 'Additional information requested from customer to clarify issue')
        addSubStatus('WaitingOnDocs')
        addTask('Follow up in 48 hours')
        setActiveTab('activity')
        break
      case 'escalate_specialist':
        addActivity('Specialist Escalation', 'Claim escalated to specialist team for review')
        addSubStatus('SpecialistReview')
        break
      case 'contact_shipper':
        addActivity('Shipper Contact', `Contacted shipper ${claim.shipperName} for additional context`)
        addTask('Await shipper response')
        break
      case 'review_history':
        addActivity('History Review', 'Reviewed customer claim history - no previous issues flagged')
        break
    }
  }

  const handleAddInternalNote = () => {
    if (internalNote.trim()) {
      addActivity('Note Added', internalNote)
      setInternalNote('')
    }
  }

  const handleAddPublicUpdate = () => {
    if (publicUpdate.trim()) {
      addActivity('Public Update Sent', publicUpdate)
      setPublicUpdate('')
    }
  }

  const handleDecision = (type: typeof decisionType) => {
    setDecisionType(type)
    setShowDecisionModal(true)
  }

  const confirmDecision = () => {
    const statusMap = {
      approve: 'payout',
      partial: 'payout',
      deny: 'denied',
      escalate: 'investigation',
      request_docs: 'investigation',
      close: 'closed'
    }
    if (decisionType) {
      setLocalStatus(statusMap[decisionType])
      addActivity(`Decision: ${decisionType.toUpperCase()}`, `Claim ${decisionType === 'approve' ? 'approved for full amount' : decisionType === 'partial' ? 'partially approved' : decisionType === 'deny' ? 'denied' : decisionType === 'escalate' ? 'escalated for review' : decisionType === 'close' ? 'closed' : 'pending documentation'}`)
      setShowDecisionModal(false)
    }
  }

  const getRiskColor = (score: number = 0) => {
    if (score >= 70) return 'text-error-500'
    if (score >= 40) return 'text-warning-500'
    return 'text-success-500'
  }

  const getSeverityPill = (value: number, avg: number) => {
    const ratio = value / avg
    if (ratio >= 1.5) return <Badge variant="error">High</Badge>
    if (ratio >= 1.1) return <Badge variant="warning">Med</Badge>
    return <Badge variant="success">Low</Badge>
  }

  // Get insights for current claim
  const hubInsight = shipment?.hub ? hubs.find(h => h.name === shipment.hub) : hubs[0]
  const routeInsight = shipment?.route ? routes.find(r => r.name === shipment.route) : routes[0]
  const driverInsight = drivers.find(d => d.locale === 'NY') || drivers[0]
  const porchInsight = porchPiracyZones.find(z => z.state === 'NY') || porchPiracyZones[1]
  const shipperInsight = shipperRisks.find(s => s.name === claim.shipperName) || shipperRisks[0]

  // Policy links for current claim type
  const getPolicyLinks = () => {
    const links: { title: string; docId: string; section: string; description: string }[] = []
    
    links.push({
      title: 'Declared Value Coverage Limits',
      docId: 'liability',
      section: 'declared-value',
      description: 'Coverage tiers and documentation requirements'
    })
    
    if (claim.type === 'damage') {
      links.push({
        title: 'Packaging Denial Criteria',
        docId: 'packaging',
        section: 'denial-criteria',
        description: 'When claims can be denied for packaging issues'
      })
    }
    
    if (claim.type === 'non_receipt') {
      links.push({
        title: 'Non-Receipt Proof Requirements',
        docId: 'porch-piracy',
        section: 'proof-requirements',
        description: 'Documentation needed for non-receipt claims'
      })
      links.push({
        title: 'Police Report Requirements',
        docId: 'porch-piracy',
        section: 'police-report',
        description: 'When police reports are mandatory'
      })
    }
    
    if (claim.type === 'loss') {
      links.push({
        title: 'Loss Claim Filing Requirements',
        docId: 'liability',
        section: 'claim-requirements',
        description: 'Time limits and required information'
      })
    }
    
    links.push({
      title: 'Third-Party Billing Eligibility',
      docId: 'third-party',
      section: 'eligibility',
      description: 'Check if third-party billing applies'
    })
    
    return links
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <Link 
            to="/app/admin" 
            className="inline-flex items-center gap-2 text-sm text-surface-500 hover:text-surface-900 dark:hover:text-white mb-2"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Queue
          </Link>
          <div className="flex flex-wrap items-center gap-3">
            <h1 className="text-2xl font-bold text-surface-900 dark:text-white">
              Claim #{claim.id.split('-')[1]}
            </h1>
            <StatusPill status={currentStatus as typeof claim.status} size="lg" />
            <Badge variant="secondary" className="capitalize">
              {claim.type.replace('_', ' ')}
            </Badge>
            {claim.createdBy === 'system' && (
              <Badge variant="info">Proactive</Badge>
            )}
            {subStatus.map(s => (
              <Badge key={s} variant="outline" className="text-xs">{s}</Badge>
            ))}
          </div>
        </div>
        
        {/* Decision Buttons */}
        <div className="flex flex-wrap gap-2">
          <Button size="sm" className="gap-1 bg-success-500 hover:bg-success-600" onClick={() => handleDecision('approve')}>
            <Check className="h-4 w-4" />
            Approve
          </Button>
          <Button size="sm" variant="outline" className="gap-1" onClick={() => handleDecision('partial')}>
            <CheckCircle className="h-4 w-4" />
            Partial
          </Button>
          <Button size="sm" variant="outline" className="gap-1 border-error-500 text-error-500 hover:bg-error-50" onClick={() => handleDecision('deny')}>
            <XCircle className="h-4 w-4" />
            Deny
          </Button>
          <Button size="sm" variant="outline" className="gap-1" onClick={() => handleDecision('request_docs')}>
            <FileQuestion className="h-4 w-4" />
            Request Docs
          </Button>
          <Button size="sm" variant="outline" className="gap-1" onClick={() => handleDecision('escalate')}>
            <ChevronUp className="h-4 w-4" />
            Escalate
          </Button>
          <Button size="sm" variant="outline" className="gap-1" onClick={() => handleDecision('close')}>
            <X className="h-4 w-4" />
            Close
          </Button>
        </div>
      </div>

      {/* Main Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full grid-cols-5 lg:w-auto lg:inline-grid">
          <TabsTrigger value="overview" className="gap-2">
            <ClipboardList className="h-4 w-4" />
            <span className="hidden sm:inline">Overview</span>
          </TabsTrigger>
          <TabsTrigger value="playbook" className="gap-2">
            <Zap className="h-4 w-4" />
            <span className="hidden sm:inline">Playbook</span>
          </TabsTrigger>
          <TabsTrigger value="insights" className="gap-2">
            <BarChart3 className="h-4 w-4" />
            <span className="hidden sm:inline">Insights</span>
          </TabsTrigger>
          <TabsTrigger value="policy" className="gap-2">
            <BookOpen className="h-4 w-4" />
            <span className="hidden sm:inline">Policy</span>
          </TabsTrigger>
          <TabsTrigger value="activity" className="gap-2 relative">
            <Activity className="h-4 w-4" />
            <span className="hidden sm:inline">Activity</span>
            {activityLog.length > 0 && (
              <span className="absolute -top-1 -right-1 h-4 w-4 rounded-full bg-primary-500 text-white text-xs flex items-center justify-center">
                {activityLog.length}
              </span>
            )}
          </TabsTrigger>
        </TabsList>

        {/* Overview Tab */}
        <TabsContent value="overview" className="mt-6">
          <div className="grid gap-6 xl:grid-cols-3">
            {/* Column A: Claim Spine */}
            <div className="space-y-6 xl:col-span-1">
              {/* Summary */}
              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="text-base">Claim Summary</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <p className="text-xs text-surface-500">Value</p>
                      <p className="text-lg font-bold text-surface-900 dark:text-white">
                        {formatCurrency(claim.claimValue)}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-surface-500">Filed</p>
                      <p className="text-sm text-surface-900 dark:text-white">
                        {formatTimeAgo(claim.createdAt)}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-surface-500">Shipper</p>
                      <p className="text-sm text-surface-900 dark:text-white">
                        {claim.shipperName}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-surface-500">Assigned</p>
                      <p className="text-sm text-surface-900 dark:text-white">
                        {claim.assignedTo || 'Unassigned'}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Timeline */}
              <div ref={timelineRef}>
                <Card>
                  <CardHeader className="pb-3">
                    <CardTitle className="text-base">Timeline</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <Timeline events={claim.timeline} currentStatus={currentStatus as typeof claim.status} />
                  </CardContent>
                </Card>
              </div>

              {/* Evidence */}
              {claim.evidence.length > 0 && (
                <div ref={evidenceRef}>
                  <Card>
                    <CardHeader className="pb-3">
                      <CardTitle className="text-base flex items-center gap-2">
                        <Image className="h-4 w-4" />
                        Evidence ({claim.evidence.length})
                      </CardTitle>
                    </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-2 gap-2">
                      {claim.evidence.map((ev) => (
                        <div key={ev.id} className="aspect-square overflow-hidden rounded-lg bg-surface-100 dark:bg-surface-800 flex items-center justify-center">
                          <img 
                            src={ev.url} 
                            alt={ev.description} 
                            className="h-full w-full object-cover" 
                            onError={(e) => {
                              const target = e.target as HTMLImageElement
                              target.style.display = 'none'
                            }}
                          />
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
                </div>
              )}

              {/* Internal Notes */}
              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="text-base">Internal Notes</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="max-h-40 space-y-2 overflow-y-auto scrollbar-thin">
                    {claim.internalNotes.map((note) => (
                      <div key={note.id} className="rounded-lg bg-surface-50 p-2 dark:bg-surface-800">
                        <p className="text-xs text-surface-500">{note.author} · {formatTimeAgo(note.timestamp)}</p>
                        <p className="text-sm text-surface-700 dark:text-surface-300">{note.content}</p>
                      </div>
                    ))}
                  </div>
                  <div className="flex gap-2">
                    <Input
                      placeholder="Add internal note..."
                      value={internalNote}
                      onChange={(e) => setInternalNote(e.target.value)}
                      className="flex-1"
                    />
                    <Button size="sm" onClick={handleAddInternalNote} disabled={!internalNote.trim()}>
                      Add
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Column B: Shipment Truth */}
            <div className="space-y-6 xl:col-span-1">
              {/* Scan Timeline */}
              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="text-base flex items-center gap-2">
                    <MapPin className="h-4 w-4" />
                    Shipment Journey
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  {shipment ? (
                    <div className="space-y-3">
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-surface-500">Tracking</span>
                        <span className="font-mono text-surface-900 dark:text-white">{shipment.trackingNumber}</span>
                      </div>
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-surface-500">Route</span>
                        <span className="text-surface-900 dark:text-white">{shipment.route}</span>
                      </div>
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-surface-500">Hub</span>
                        <span className="text-surface-900 dark:text-white">{shipment.hub}</span>
                      </div>
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-surface-500">Status</span>
                        <StatusPill status={shipment.status} size="sm" />
                      </div>
                      
                      <div className="border-t border-surface-200 pt-3 dark:border-surface-700">
                        <p className="text-xs font-medium text-surface-500 mb-2">Scan History</p>
                        <div className="space-y-2 max-h-48 overflow-y-auto scrollbar-thin">
                          {shipment.scanHistory.slice().reverse().map((scan, i) => (
                            <div key={i} className="flex gap-2 text-xs">
                              <span className="text-surface-400 w-16 flex-shrink-0">
                                {new Date(scan.timestamp).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                              </span>
                              <span className="text-surface-600 dark:text-surface-400">{scan.location}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  ) : (
                    <p className="text-sm text-surface-500">Shipment data not available</p>
                  )}
                </CardContent>
              </Card>

              {/* Exceptions */}
              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="text-base flex items-center gap-2">
                    <AlertTriangle className="h-4 w-4 text-warning-500" />
                    Detected Exceptions
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    {shipment?.hasProactiveAlert && (
                      <div className="flex items-start gap-2 rounded-lg bg-warning-500/10 p-2">
                        <AlertCircle className="h-4 w-4 text-warning-500 mt-0.5" />
                        <div>
                          <p className="text-sm font-medium text-warning-700 dark:text-warning-400">Proactive Alert</p>
                          <p className="text-xs text-warning-600 dark:text-warning-500">{shipment.proactiveAlertReason}</p>
                        </div>
                      </div>
                    )}
                    {claim.packagingRelated && (
                      <div className="flex items-start gap-2 rounded-lg bg-info-500/10 p-2">
                        <Package className="h-4 w-4 text-info-500 mt-0.5" />
                        <div>
                          <p className="text-sm font-medium text-info-700 dark:text-info-400">Packaging Flag</p>
                          <p className="text-xs text-info-600 dark:text-info-500">Potential packaging-related issue</p>
                        </div>
                      </div>
                    )}
                    {!shipment?.hasProactiveAlert && !claim.packagingRelated && (
                      <p className="text-sm text-surface-500">No exceptions detected</p>
                    )}
                  </div>
                </CardContent>
              </Card>

              {/* Public Updates */}
              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="text-base">Send Public Update</CardTitle>
                </CardHeader>
                <CardContent>
                  <Textarea
                    placeholder="Write update for customer..."
                    value={publicUpdate}
                    onChange={(e) => setPublicUpdate(e.target.value)}
                    rows={2}
                  />
                  <Button size="sm" className="mt-2" onClick={handleAddPublicUpdate} disabled={!publicUpdate.trim()}>
                    <Send className="h-4 w-4 mr-1" />
                    Send Update
                  </Button>
                </CardContent>
              </Card>
            </div>

            {/* Column C: Decision Support */}
            <div className="space-y-6 xl:col-span-1">
              {/* Risk Score */}
              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="text-base flex items-center gap-2">
                    <BarChart3 className="h-4 w-4" />
                    Risk Assessment
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center gap-4 mb-4">
                    <div className={cn('text-4xl font-bold', getRiskColor(claim.riskScore))}>
                      {claim.riskScore || 0}%
                    </div>
                    <div className="flex-1">
                      <div className="h-3 rounded-full bg-surface-200 dark:bg-surface-700 overflow-hidden">
                        <div 
                          className={cn(
                            'h-full rounded-full transition-all',
                            (claim.riskScore || 0) >= 70 ? 'bg-error-500' :
                            (claim.riskScore || 0) >= 40 ? 'bg-warning-500' :
                            'bg-success-500'
                          )}
                          style={{ width: `${claim.riskScore || 0}%` }}
                        />
                      </div>
                    </div>
                  </div>
                  <div className="space-y-1">
                    {claim.riskReasons?.map((reason, i) => (
                      <p key={i} className="text-xs text-surface-500">• {reason}</p>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Policy Coverage */}
              {policy && (
                <Card>
                  <CardHeader className="pb-3">
                    <CardTitle className="text-base flex items-center gap-2">
                      <Shield className="h-4 w-4" />
                      Policy Coverage
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-surface-500">Insured</span>
                      <Badge variant="success">Yes</Badge>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-surface-500">Coverage Limit</span>
                      <span className="text-surface-900 dark:text-white">{formatCurrency(policy.maxPayout)}</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-surface-500">Deductible</span>
                      <span className="text-surface-900 dark:text-white">{formatCurrency(policy.deductible)}</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-surface-500">Policy Type</span>
                      <span className="text-surface-900 dark:text-white">{policy.name}</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-surface-500">3rd Party Billed</span>
                      <Badge variant="secondary">No</Badge>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-surface-500">SLA</span>
                      <span className="text-surface-900 dark:text-white">{policy.processingDays} days</span>
                    </div>
                  </CardContent>
                </Card>
              )}

              {/* AI Analysis */}
              {claim.type === 'damage' && claim.damageAnalysis && (
                <div ref={damageAnalysisRef}>
                  <DamageAnalysis 
                    initialAnalysis={claim.damageAnalysis} 
                    imageUrl={claim.evidence.find(e => e.type === 'image')?.url}
                    claimId={claim.id}
                  />
                </div>
              )}

              {/* Root Cause Tags */}
              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="text-base">Tag Root Cause</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2">
                    {rootCauseTags.map((tag) => (
                      <Badge
                        key={tag}
                        variant={selectedRootCauses.includes(tag) ? 'default' : 'secondary'}
                        className="cursor-pointer capitalize"
                        onClick={() => {
                          if (selectedRootCauses.includes(tag)) {
                            setSelectedRootCauses(selectedRootCauses.filter(t => t !== tag))
                          } else {
                            setSelectedRootCauses([...selectedRootCauses, tag])
                          }
                        }}
                      >
                        {tag.replace('_', ' ')}
                      </Badge>
                    ))}
                  </div>
                  {selectedRootCauses.length > 0 && (
                    <p className="mt-3 text-xs text-surface-500">
                      {selectedRootCauses.length} tag{selectedRootCauses.length > 1 ? 's' : ''} selected. 
                      These will feed into the Evolution Engine.
                    </p>
                  )}
                </CardContent>
              </Card>
            </div>
          </div>
        </TabsContent>

        {/* Playbook Tab */}
        <TabsContent value="playbook" className="mt-6">
          <div className="grid gap-6 lg:grid-cols-2">
            {/* Playbook Actions */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Zap className="h-5 w-5 text-primary-500" />
                  Investigation Playbook: {claim.type.replace('_', ' ').toUpperCase()}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-surface-500 mb-4">
                  Click actions to execute investigation steps. Each action updates the activity log.
                </p>
                
                {claim.type === 'damage' && (
                  <div className="space-y-2">
                    <Button variant="outline" className="w-full justify-start gap-2" onClick={() => executePlaybookAction('analyze_damage')}>
                      <Sparkles className="h-4 w-4" /> Analyze Damage (AI)
                    </Button>
                    <Button variant="outline" className="w-full justify-start gap-2" onClick={() => executePlaybookAction('check_packaging')}>
                      <Package className="h-4 w-4" /> Check Packaging Compliance
                    </Button>
                    <Button variant="outline" className="w-full justify-start gap-2" onClick={() => executePlaybookAction('request_photos')}>
                      <Image className="h-4 w-4" /> Request Additional Photos
                    </Button>
                    <Button variant="outline" className="w-full justify-start gap-2" onClick={() => executePlaybookAction('compare_similar')}>
                      <SearchIcon className="h-4 w-4" /> Compare Similar Past Claims
                    </Button>
                    <Button variant="outline" className="w-full justify-start gap-2" onClick={() => executePlaybookAction('flag_packaging')}>
                      <Flag className="h-4 w-4" /> Flag Shipper Packaging Issue
                    </Button>
                    <Button variant="outline" className="w-full justify-start gap-2" onClick={() => executePlaybookAction('recommend_resolution')}>
                      <CheckCircle className="h-4 w-4" /> Recommend Resolution
                    </Button>
                  </div>
                )}

                {claim.type === 'loss' && (
                  <div className="space-y-2">
                    <Button variant="outline" className="w-full justify-start gap-2" onClick={() => executePlaybookAction('initiate_trace')}>
                      <SearchIcon className="h-4 w-4" /> Initiate Trace
                    </Button>
                    <Button variant="outline" className="w-full justify-start gap-2" onClick={() => executePlaybookAction('check_customs')}>
                      <FileText className="h-4 w-4" /> Check Customs Hold Signals
                    </Button>
                    <Button variant="outline" className="w-full justify-start gap-2" onClick={() => executePlaybookAction('check_scan_gap')}>
                      <MapPin className="h-4 w-4" /> Check Last Scan Hub + Scan Gap
                    </Button>
                    <Button variant="outline" className="w-full justify-start gap-2" onClick={() => executePlaybookAction('message_terminal')}>
                      <MessageCircle className="h-4 w-4" /> Message Responsible Terminal
                    </Button>
                    <Button variant="outline" className="w-full justify-start gap-2 border-error-500 text-error-500" onClick={() => executePlaybookAction('escalate_security')}>
                      <AlertTriangle className="h-4 w-4" /> Escalate to Security
                    </Button>
                  </div>
                )}

                {claim.type === 'non_receipt' && (
                  <div className="space-y-2">
                    <Button variant="outline" className="w-full justify-start gap-2" onClick={() => executePlaybookAction('pull_delivery')}>
                      <MapPin className="h-4 w-4" /> Pull Delivery Details
                    </Button>
                    <Button variant="outline" className="w-full justify-start gap-2" onClick={() => executePlaybookAction('message_driver')}>
                      <User className="h-4 w-4" /> Message Responsible Driver
                    </Button>
                    <Button variant="outline" className="w-full justify-start gap-2" onClick={() => executePlaybookAction('check_porch_piracy')}>
                      <Home className="h-4 w-4" /> Check Porch Piracy Risk
                    </Button>
                    <Button variant="outline" className="w-full justify-start gap-2" onClick={() => executePlaybookAction('request_statement')}>
                      <FileText className="h-4 w-4" /> Request Customer Statement
                    </Button>
                    <Button 
                      variant="outline" 
                      className="w-full justify-start gap-2" 
                      onClick={() => executePlaybookAction('request_police_report')}
                      disabled={claim.claimValue <= 500}
                      title={claim.claimValue <= 500 ? 'Only required for claims over $500' : ''}
                    >
                      <Shield className="h-4 w-4" /> Request Police Report
                      {claim.claimValue <= 500 && <span className="text-xs text-surface-400 ml-auto">$500+ only</span>}
                    </Button>
                  </div>
                )}

                {claim.type === 'delay' && (
                  <div className="space-y-2">
                    <Button variant="outline" className="w-full justify-start gap-2" onClick={() => executePlaybookAction('verify_sla')}>
                      <Clock className="h-4 w-4" /> Verify SLA Breach
                    </Button>
                    <Button variant="outline" className="w-full justify-start gap-2" onClick={() => executePlaybookAction('check_delay_cause')}>
                      <SearchIcon className="h-4 w-4" /> Identify Delay Cause
                    </Button>
                    <Button variant="outline" className="w-full justify-start gap-2" onClick={() => executePlaybookAction('check_scan_gap')}>
                      <MapPin className="h-4 w-4" /> Review Tracking Timeline
                    </Button>
                    <Button variant="outline" className="w-full justify-start gap-2" onClick={() => executePlaybookAction('check_service_guarantee')}>
                      <Shield className="h-4 w-4" /> Check Service Guarantee
                    </Button>
                    <Button variant="outline" className="w-full justify-start gap-2" onClick={() => executePlaybookAction('calculate_refund')}>
                      <FileText className="h-4 w-4" /> Calculate Eligible Refund
                    </Button>
                    <Button variant="outline" className="w-full justify-start gap-2" onClick={() => executePlaybookAction('contact_operations')}>
                      <MessageCircle className="h-4 w-4" /> Contact Operations
                    </Button>
                    <Button variant="outline" className="w-full justify-start gap-2" onClick={() => executePlaybookAction('offer_compensation')}>
                      <CheckCircle className="h-4 w-4" /> Offer Goodwill Compensation
                    </Button>
                  </div>
                )}

                {claim.type === 'other' && (
                  <div className="space-y-2">
                    <Button variant="outline" className="w-full justify-start gap-2" onClick={() => executePlaybookAction('classify_issue')}>
                      <SearchIcon className="h-4 w-4" /> Classify Issue Type
                    </Button>
                    <Button variant="outline" className="w-full justify-start gap-2" onClick={() => executePlaybookAction('request_details')}>
                      <FileText className="h-4 w-4" /> Request Additional Details
                    </Button>
                    <Button variant="outline" className="w-full justify-start gap-2" onClick={() => executePlaybookAction('review_history')}>
                      <Clock className="h-4 w-4" /> Review Customer History
                    </Button>
                    <Button variant="outline" className="w-full justify-start gap-2" onClick={() => executePlaybookAction('contact_shipper')}>
                      <MessageCircle className="h-4 w-4" /> Contact Shipper
                    </Button>
                    <Button variant="outline" className="w-full justify-start gap-2" onClick={() => executePlaybookAction('check_scan_gap')}>
                      <MapPin className="h-4 w-4" /> Review Tracking Timeline
                    </Button>
                    <Button variant="outline" className="w-full justify-start gap-2" onClick={() => executePlaybookAction('escalate_specialist')}>
                      <ChevronUp className="h-4 w-4" /> Escalate to Specialist
                    </Button>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Tasks */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <span className="flex items-center gap-2">
                    <ClipboardList className="h-5 w-5 text-primary-500" />
                    Investigation Tasks
                  </span>
                  <Badge variant="secondary">{tasks.filter(t => t.status === 'pending').length} pending</Badge>
                </CardTitle>
              </CardHeader>
              <CardContent>
                {tasks.length === 0 ? (
                  <p className="text-sm text-surface-500 text-center py-8">
                    No tasks yet. Execute playbook actions to create tasks.
                  </p>
                ) : (
                  <div className="space-y-2">
                    {tasks.map((task) => (
                      <div 
                        key={task.id}
                        className={cn(
                          "flex items-center gap-3 p-3 rounded-lg border cursor-pointer transition-all",
                          task.status === 'done' 
                            ? "bg-success-500/5 border-success-500/30" 
                            : "bg-surface-50 dark:bg-surface-800 border-surface-200 dark:border-surface-700"
                        )}
                        onClick={() => toggleTask(task.id)}
                      >
                        <div className={cn(
                          "h-5 w-5 rounded-full flex items-center justify-center",
                          task.status === 'done' ? "bg-success-500" : "border-2 border-surface-300"
                        )}>
                          {task.status === 'done' && <Check className="h-3 w-3 text-white" />}
                        </div>
                        <span className={cn(
                          "text-sm flex-1",
                          task.status === 'done' && "line-through text-surface-500"
                        )}>
                          {task.text}
                        </span>
                        <span className="text-xs text-surface-400">{formatTimeAgo(task.createdAt)}</span>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Similar Claims Panel */}
            {showSimilarClaims && (
              <Card className="lg:col-span-2">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <SearchIcon className="h-5 w-5 text-primary-500" />
                    Similar Past Claims
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid gap-4 md:grid-cols-3">
                    {similarClaims.map((sc) => (
                      <div key={sc.id} className="p-4 rounded-lg border border-surface-200 dark:border-surface-700">
                        <div className="flex items-center justify-between mb-2">
                          <span className="font-mono text-sm text-surface-900 dark:text-white">#{sc.id.split('-')[1]}</span>
                          <Badge variant={sc.outcome === 'Approved' ? 'success' : sc.outcome === 'Partial' ? 'warning' : 'secondary'}>
                            {sc.outcome}
                          </Badge>
                        </div>
                        <p className="text-sm text-surface-500">Matched cause: {sc.matchedCause}</p>
                        <p className="text-sm text-surface-500">Value: {formatCurrency(sc.value)}</p>
                        <Link to={`/app/admin/claims/${sc.id}`}>
                          <Button variant="link" size="sm" className="mt-2 p-0 h-auto">
                            View claim →
                          </Button>
                        </Link>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        </TabsContent>

        {/* Insights Tab */}
        <TabsContent value="insights" className="mt-6">
          <div className="space-y-6">
            {/* Insight Cards */}
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-5">
              {/* Route Insight */}
              <Card>
                <CardContent className="p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <Truck className="h-4 w-4 text-primary-500" />
                    <span className="text-xs font-medium text-surface-500">Route Risk</span>
                  </div>
                  <p className="font-semibold text-surface-900 dark:text-white">{routeInsight?.name || 'ATL → BOS'}</p>
                  <div className="flex items-center justify-between mt-2">
                    <span className="text-sm text-surface-500">{routeInsight?.claimsRate || 15.8}%</span>
                    <span className="text-xs text-surface-400">vs {routeInsight?.avgRate || 10.5}% avg</span>
                  </div>
                  <div className="mt-2">
                    {getSeverityPill(routeInsight?.claimsRate || 15.8, routeInsight?.avgRate || 10.5)}
                  </div>
                </CardContent>
              </Card>

              {/* Hub Insight */}
              <Card>
                <CardContent className="p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <Package className="h-4 w-4 text-primary-500" />
                    <span className="text-xs font-medium text-surface-500">Hub Risk</span>
                  </div>
                  <p className="font-semibold text-surface-900 dark:text-white">{hubInsight?.name || 'Denver Hub'}</p>
                  <div className="flex items-center justify-between mt-2">
                    <span className="text-sm text-surface-500">{hubInsight?.claimsRate || 18.2}%</span>
                    <span className="text-xs text-surface-400">vs {hubInsight?.avgRate || 10.5}% avg</span>
                  </div>
                  <div className="mt-2">
                    {getSeverityPill(hubInsight?.claimsRate || 18.2, hubInsight?.avgRate || 10.5)}
                  </div>
                </CardContent>
              </Card>

              {/* Driver Insight */}
              <Card>
                <CardContent className="p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <User className="h-4 w-4 text-primary-500" />
                    <span className="text-xs font-medium text-surface-500">Driver Risk</span>
                  </div>
                  <p className="font-semibold text-surface-900 dark:text-white">{driverInsight?.name || 'D-102'}</p>
                  <div className="flex items-center justify-between mt-2">
                    <span className="text-sm text-surface-500">{driverInsight?.claimsRate || 0.47}%</span>
                    <span className="text-xs text-surface-400">vs {driverInsight?.avgRate || 0.25}% avg</span>
                  </div>
                  <div className="mt-2">
                    {getSeverityPill(driverInsight?.claimsRate || 0.47, driverInsight?.avgRate || 0.25)}
                  </div>
                </CardContent>
              </Card>

              {/* Porch Piracy Insight */}
              <Card>
                <CardContent className="p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <Home className="h-4 w-4 text-primary-500" />
                    <span className="text-xs font-medium text-surface-500">Porch Piracy</span>
                  </div>
                  <p className="font-semibold text-surface-900 dark:text-white">{porchInsight?.region || 'NY Metro'}</p>
                  <div className="flex items-center justify-between mt-2">
                    <span className="text-sm text-surface-500">{porchInsight?.incidentRate || 3.8}%</span>
                    <span className="text-xs text-surface-400">vs {porchInsight?.avgRate || 1.8}% avg</span>
                  </div>
                  <div className="mt-2">
                    {getSeverityPill(porchInsight?.incidentRate || 3.8, porchInsight?.avgRate || 1.8)}
                  </div>
                </CardContent>
              </Card>

              {/* Shipper Insight */}
              <Card>
                <CardContent className="p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <AlertTriangle className="h-4 w-4 text-primary-500" />
                    <span className="text-xs font-medium text-surface-500">Shipper Packaging</span>
                  </div>
                  <p className="font-semibold text-surface-900 dark:text-white truncate">{shipperInsight?.name || claim.shipperName}</p>
                  <div className="flex items-center justify-between mt-2">
                    <span className="text-sm text-surface-500">{shipperInsight?.packagingFlagRate || 8.2}%</span>
                    <span className="text-xs text-surface-400">vs {shipperInsight?.avgRate || 12.4}% avg</span>
                  </div>
                  <div className="mt-2">
                    {getSeverityPill(shipperInsight?.packagingFlagRate || 8.2, shipperInsight?.avgRate || 12.4)}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Why This Matters */}
            <Card>
              <CardHeader>
                <CardTitle>Why This Matters</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {(hubInsight?.claimsRate || 0) > (hubInsight?.avgRate || 0) * 1.2 && (
                    <div className="flex items-start gap-3 p-3 rounded-lg bg-warning-500/10">
                      <TrendingUp className="h-5 w-5 text-warning-500 mt-0.5" />
                      <div>
                        <p className="font-medium text-surface-900 dark:text-white">
                          {hubInsight?.name} has elevated claims rate
                        </p>
                        <p className="text-sm text-surface-500">
                          {hubInsight?.primaryIssue || 'Higher than average damage incidents detected'}
                        </p>
                      </div>
                    </div>
                  )}
                  {(routeInsight?.claimsRate || 0) > (routeInsight?.avgRate || 0) * 1.2 && (
                    <div className="flex items-start gap-3 p-3 rounded-lg bg-error-500/10">
                      <TrendingUp className="h-5 w-5 text-error-500 mt-0.5" />
                      <div>
                        <p className="font-medium text-surface-900 dark:text-white">
                          Route {routeInsight?.name} shows +{Math.round(((routeInsight?.claimsRate || 0) / (routeInsight?.avgRate || 1) - 1) * 100)}% vs average
                        </p>
                        <p className="text-sm text-surface-500">
                          {routeInsight?.primaryIssue || 'This route has higher loss rates than network average'}
                        </p>
                      </div>
                    </div>
                  )}
                  {porchInsight?.riskLevel === 'high' && (
                    <div className="flex items-start gap-3 p-3 rounded-lg bg-error-500/10">
                      <Home className="h-5 w-5 text-error-500 mt-0.5" />
                      <div>
                        <p className="font-medium text-surface-900 dark:text-white">
                          High porch piracy area
                        </p>
                        <p className="text-sm text-surface-500">
                          {porchInsight.region} has {porchInsight.incidentRate}% theft rate vs {porchInsight.avgRate}% average
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>

            {/* Recommended Action */}
            <Card>
              <CardHeader>
                <CardTitle>Recommended Operational Action</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="p-4 rounded-lg bg-primary-500/10 border border-primary-500/20">
                  <p className="text-sm text-surface-700 dark:text-surface-300 mb-4">
                    Based on the insights for this claim, consider creating an Evolution Engine action to address the systemic issue.
                  </p>
                  <Button className="gap-2" onClick={() => {
                    addActivity('Evolution Action Created', `Created action to address ${hubInsight?.name || 'hub'} claims rate`)
                  }}>
                    <Zap className="h-4 w-4" />
                    Create Evolution Action
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Policy Links Tab */}
        <TabsContent value="policy" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BookOpen className="h-5 w-5 text-primary-500" />
                Relevant Policy Documents
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-surface-500 mb-4">
                Quick access to policy sections relevant to this {claim.type.replace('_', ' ')} claim.
              </p>
              <div className="space-y-3">
                {getPolicyLinks().map((link, idx) => (
                  <Link 
                    key={idx}
                    to={`/app/admin/policies?doc=${link.docId}&section=${link.section}`}
                    className="flex items-center justify-between p-4 rounded-lg border border-surface-200 dark:border-surface-700 hover:border-primary-500/50 hover:bg-primary-500/5 transition-all"
                  >
                    <div>
                      <p className="font-medium text-surface-900 dark:text-white">{link.title}</p>
                      <p className="text-sm text-surface-500">{link.description}</p>
                    </div>
                    <ExternalLink className="h-4 w-4 text-surface-400" />
                  </Link>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Activity Tab */}
        <TabsContent value="activity" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Activity className="h-5 w-5 text-primary-500" />
                Investigation Activity Log
              </CardTitle>
            </CardHeader>
            <CardContent>
              {activityLog.length === 0 ? (
                <div className="text-center py-12">
                  <Activity className="h-12 w-12 mx-auto text-surface-300 mb-4" />
                  <p className="text-surface-500">No activity yet</p>
                  <p className="text-sm text-surface-400">Execute playbook actions to see activity here</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {activityLog.map((entry) => (
                    <div key={entry.id} className="flex gap-4 p-4 rounded-lg bg-surface-50 dark:bg-surface-800">
                      <div className="h-8 w-8 rounded-full bg-primary-500/20 flex items-center justify-center flex-shrink-0">
                        <Play className="h-4 w-4 text-primary-500" />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between">
                          <p className="font-medium text-surface-900 dark:text-white">{entry.action}</p>
                          <span className="text-xs text-surface-400">{formatTimeAgo(entry.timestamp)}</span>
                        </div>
                        <p className="text-sm text-surface-500 mt-1">{entry.details}</p>
                        <p className="text-xs text-surface-400 mt-1">by {entry.actor}</p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Decision Modal */}
      <Dialog open={showDecisionModal} onOpenChange={setShowDecisionModal}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="capitalize">
              {decisionType === 'approve' ? 'Approve Claim' :
               decisionType === 'partial' ? 'Partial Approval' :
               decisionType === 'deny' ? 'Deny Claim' :
               decisionType === 'escalate' ? 'Escalate Claim' :
               decisionType === 'close' ? 'Close Claim' :
               'Request Documents'}
            </DialogTitle>
            <DialogDescription>
              {decisionType === 'approve' && 'This will approve the full claim amount and trigger payout.'}
              {decisionType === 'partial' && 'Specify the approved amount for partial reimbursement.'}
              {decisionType === 'deny' && 'Please provide a reason for denial.'}
              {decisionType === 'escalate' && 'This will escalate the claim for senior review.'}
              {decisionType === 'close' && 'This will close the claim as resolved.'}
              {decisionType === 'request_docs' && 'Specify what additional documentation is needed.'}
            </DialogDescription>
          </DialogHeader>
          
          <div className="space-y-4 mt-4">
            {decisionType === 'partial' && (
              <div>
                <Label>Approved Amount</Label>
                <Input type="number" placeholder="0.00" className="mt-1" defaultValue={claim.claimValue * 0.75} />
              </div>
            )}
            
            {(decisionType === 'deny' || decisionType === 'request_docs') && (
              <div>
                <Label>{decisionType === 'deny' ? 'Reason for Denial' : 'Documents Needed'}</Label>
                <Textarea placeholder="Enter details..." className="mt-1" rows={3} />
              </div>
            )}

            {selectedRootCauses.length > 0 && (
              <div className="p-3 rounded-lg bg-surface-50 dark:bg-surface-800">
                <p className="text-xs font-medium text-surface-500 mb-2">Root Causes Tagged:</p>
                <div className="flex flex-wrap gap-1">
                  {selectedRootCauses.map((tag) => (
                    <Badge key={tag} variant="secondary" className="text-xs capitalize">
                      {tag.replace('_', ' ')}
                    </Badge>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="flex gap-2 mt-6">
            <Button variant="outline" className="flex-1" onClick={() => setShowDecisionModal(false)}>
              Cancel
            </Button>
            <Button className="flex-1" onClick={confirmDecision}>
              Confirm
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  )
}
