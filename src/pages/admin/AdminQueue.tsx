import { useState, useMemo } from 'react'
import { Link } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { StatusPill } from '@/components/StatusPill'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { claims } from '@/mock-data/claims'
import { formatCurrency, formatTimeAgo } from '@/lib/utils'
import { 
  Search, Filter, AlertTriangle, Clock, User, ArrowRight, X, MapPin, Globe,
  Inbox, CheckCircle, AlertCircle, FileText, TrendingUp, Package
} from 'lucide-react'
import { ClaimStatus, ClaimType } from '@/types'
import { cn } from '@/lib/utils'

type SortField = 'age' | 'value' | 'risk' | 'sla'
type QueueView = 'my_queue' | 'urgent' | 'all' | 'pending_docs'

// Admin's jurisdiction
const ADMIN_LOCALE = 'NY'

// Assign locales to claims
const claimLocales: Record<string, string> = {
  'claim-001': 'NY', 'claim-002': 'NY', 'claim-003': 'NY', 'claim-004': 'NJ',
  'claim-005': 'CA', 'claim-006': 'NY', 'claim-007': 'TX', 'claim-008': 'NY',
  'claim-009': 'NY', 'claim-010': 'CO', 'claim-011': 'NY', 'claim-012': 'NY',
  'claim-013': 'FL', 'claim-014': 'NY', 'claim-015': 'GA', 'claim-016': 'NY',
  'claim-017': 'NY', 'claim-018': 'WA', 'claim-019': 'NY', 'claim-020': 'NY',
}

export function AdminQueue() {
  const [searchQuery, setSearchQuery] = useState('')
  const [statusFilter, setStatusFilter] = useState<ClaimStatus | 'all'>('all')
  const [typeFilter, setTypeFilter] = useState<ClaimType | 'all'>('all')
  const [queueView, setQueueView] = useState<QueueView>('my_queue')
  const [sortField, setSortField] = useState<SortField>('sla')
  const [showFilters, setShowFilters] = useState(false)

  const getClaimLocale = (claimId: string): string => {
    return claimLocales[claimId] || ['NY', 'NJ', 'CA', 'TX', 'FL'][Math.abs(claimId.charCodeAt(claimId.length - 1)) % 5]
  }

  const getSLAStatus = (slaDeadline?: string, claimStatus?: ClaimStatus) => {
    // Resolved claims don't have SLA concerns
    if (['closed', 'denied', 'payout'].includes(claimStatus || '')) return 'resolved'
    if (!slaDeadline) return 'unknown'
    const deadline = new Date(slaDeadline)
    const now = new Date()
    const hoursRemaining = (deadline.getTime() - now.getTime()) / 3600000
    if (hoursRemaining < 0) return 'breached'
    if (hoursRemaining < 24) return 'at_risk'
    if (hoursRemaining < 72) return 'watch' // New: 1-3 days
    return 'healthy'
  }

  // Compute queue metrics
  const queueMetrics = useMemo(() => {
    const activeStatuses: ClaimStatus[] = ['submitted', 'triage', 'investigation']
    const myClaims = claims.filter(c => getClaimLocale(c.id) === ADMIN_LOCALE)
    const myActiveClaims = myClaims.filter(c => activeStatuses.includes(c.status))
    
    // Urgent = MY region's active claims with SLA risk (not network-wide)
    const myUrgentClaims = myActiveClaims.filter(c => {
      const sla = getSLAStatus(c.slaDeadline, c.status)
      return sla === 'breached' || sla === 'at_risk'
    })
    
    // Pending docs in my region
    const pendingDocs = myActiveClaims.filter(c => c.needsCustomerInput)
    
    return {
      myQueue: myActiveClaims.length,
      myTotal: myClaims.length,
      urgent: myUrgentClaims.length,
      pendingDocs: pendingDocs.length,
      total: claims.length
    }
  }, [])

  // Filter claims based on queue view
  let filteredClaims = useMemo(() => {
    let result = [...claims]
    const activeStatuses: ClaimStatus[] = ['submitted', 'triage', 'investigation']
    
    // Queue view filters
    switch (queueView) {
      case 'my_queue':
        // Active claims in my region
        result = result.filter(c => 
          getClaimLocale(c.id) === ADMIN_LOCALE && 
          activeStatuses.includes(c.status)
        )
        break
      case 'urgent':
        // Urgent claims in my region (active only)
        result = result.filter(c => {
          if (getClaimLocale(c.id) !== ADMIN_LOCALE) return false
          if (!activeStatuses.includes(c.status)) return false
          const sla = getSLAStatus(c.slaDeadline, c.status)
          return sla === 'breached' || sla === 'at_risk'
        })
        break
      case 'pending_docs':
        // Claims needing docs in my region
        result = result.filter(c => 
          getClaimLocale(c.id) === ADMIN_LOCALE && 
          c.needsCustomerInput &&
          activeStatuses.includes(c.status)
        )
        break
    }
    
    // Additional filters
    if (statusFilter !== 'all') {
      result = result.filter(c => c.status === statusFilter)
    }
    if (typeFilter !== 'all') {
      result = result.filter(c => c.type === typeFilter)
    }
    if (searchQuery) {
      const query = searchQuery.toLowerCase()
      result = result.filter(c =>
        c.id.toLowerCase().includes(query) ||
        c.trackingNumber.toLowerCase().includes(query) ||
        c.shipperName.toLowerCase().includes(query)
      )
    }
    
    // Sort
    result.sort((a, b) => {
      switch (sortField) {
        case 'age':
          return new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime()
        case 'value':
          return b.claimValue - a.claimValue
        case 'risk':
          return (b.riskScore || 0) - (a.riskScore || 0)
        case 'sla':
          return new Date(a.slaDeadline || 0).getTime() - new Date(b.slaDeadline || 0).getTime()
        default:
          return 0
      }
    })
    
    return result
  }, [queueView, statusFilter, typeFilter, searchQuery, sortField])

  const getRiskColor = (score: number = 0) => {
    if (score >= 70) return 'text-error-500'
    if (score >= 40) return 'text-warning-500'
    return 'text-success-500'
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-2xl font-bold text-surface-900 dark:text-white">Claims Queue</h1>
          <p className="mt-1 text-surface-500">Review and process incoming claims</p>
        </div>
      </div>

      {/* Queue Stats */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Card 
          className={cn(
            "cursor-pointer transition-all hover:shadow-md",
            queueView === 'my_queue' && "ring-2 ring-primary-500"
          )}
          onClick={() => setQueueView('my_queue')}
        >
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-surface-500">My Queue</p>
                <p className="text-2xl font-bold text-surface-900 dark:text-white">{queueMetrics.myQueue}</p>
                <p className="text-xs text-surface-400">Active claims in NY region</p>
              </div>
              <div className="h-12 w-12 rounded-xl bg-primary-500/10 flex items-center justify-center">
                <Inbox className="h-6 w-6 text-primary-500" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card 
          className={cn(
            "cursor-pointer transition-all hover:shadow-md",
            queueView === 'urgent' && "ring-2 ring-error-500"
          )}
          onClick={() => setQueueView('urgent')}
        >
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-surface-500">Urgent (SLA Risk)</p>
                <p className="text-2xl font-bold text-error-500">{queueMetrics.urgent}</p>
                <p className="text-xs text-surface-400">Requires immediate attention</p>
              </div>
              <div className="h-12 w-12 rounded-xl bg-error-500/10 flex items-center justify-center">
                <AlertTriangle className="h-6 w-6 text-error-500" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card 
          className={cn(
            "cursor-pointer transition-all hover:shadow-md",
            queueView === 'pending_docs' && "ring-2 ring-warning-500"
          )}
          onClick={() => setQueueView('pending_docs')}
        >
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-surface-500">Pending Documents</p>
                <p className="text-2xl font-bold text-warning-500">{queueMetrics.pendingDocs}</p>
                <p className="text-xs text-surface-400">Awaiting customer response</p>
              </div>
              <div className="h-12 w-12 rounded-xl bg-warning-500/10 flex items-center justify-center">
                <FileText className="h-6 w-6 text-warning-500" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card 
          className={cn(
            "cursor-pointer transition-all hover:shadow-md",
            queueView === 'all' && "ring-2 ring-surface-500"
          )}
          onClick={() => setQueueView('all')}
        >
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-surface-500">All Claims</p>
                <p className="text-2xl font-bold text-surface-900 dark:text-white">{queueMetrics.total}</p>
                <p className="text-xs text-surface-400">Network-wide view</p>
              </div>
              <div className="h-12 w-12 rounded-xl bg-surface-500/10 flex items-center justify-center">
                <Globe className="h-6 w-6 text-surface-500" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Toolbar */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-1 gap-2">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-surface-400" />
            <Input
              type="search"
              placeholder="Search by claim ID, tracking, or shipper..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
          <Button
            variant={showFilters ? "default" : "outline"}
            onClick={() => setShowFilters(!showFilters)}
            className="gap-2"
          >
            <Filter className="h-4 w-4" />
            Filters
            {(statusFilter !== 'all' || typeFilter !== 'all') && (
              <Badge variant="secondary" className="ml-1 h-5 w-5 p-0 flex items-center justify-center text-xs">
                {(statusFilter !== 'all' ? 1 : 0) + (typeFilter !== 'all' ? 1 : 0)}
              </Badge>
            )}
          </Button>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-sm text-surface-500">Sort:</span>
          <Select value={sortField} onValueChange={(v) => setSortField(v as SortField)}>
            <SelectTrigger className="w-36">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="sla">SLA (Most Urgent)</SelectItem>
              <SelectItem value="age">Age (Oldest First)</SelectItem>
              <SelectItem value="value">Value (Highest)</SelectItem>
              <SelectItem value="risk">Risk Score</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Filters */}
      {showFilters && (
        <Card>
          <CardContent className="flex flex-wrap items-center gap-4 p-4">
            <div className="flex items-center gap-2">
              <span className="text-sm text-surface-500">Status:</span>
              <Select value={statusFilter} onValueChange={(v) => setStatusFilter(v as ClaimStatus | 'all')}>
                <SelectTrigger className="w-36">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Statuses</SelectItem>
                  <SelectItem value="submitted">Submitted</SelectItem>
                  <SelectItem value="triage">Triage</SelectItem>
                  <SelectItem value="investigation">Investigation</SelectItem>
                  <SelectItem value="decision">Decision</SelectItem>
                  <SelectItem value="payout">Payout</SelectItem>
                  <SelectItem value="closed">Closed</SelectItem>
                  <SelectItem value="denied">Denied</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-sm text-surface-500">Type:</span>
              <Select value={typeFilter} onValueChange={(v) => setTypeFilter(v as ClaimType | 'all')}>
                <SelectTrigger className="w-36">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Types</SelectItem>
                  <SelectItem value="damage">Damage</SelectItem>
                  <SelectItem value="loss">Loss</SelectItem>
                  <SelectItem value="non_receipt">Non-Receipt</SelectItem>
                  <SelectItem value="delay">Delay</SelectItem>
                  <SelectItem value="other">Other</SelectItem>
                </SelectContent>
              </Select>
            </div>
            {(statusFilter !== 'all' || typeFilter !== 'all') && (
              <Button
                variant="ghost"
                size="sm"
                onClick={() => {
                  setStatusFilter('all')
                  setTypeFilter('all')
                }}
                className="gap-1"
              >
                <X className="h-4 w-4" />
                Clear Filters
              </Button>
            )}
          </CardContent>
        </Card>
      )}

      {/* Claims Table */}
      <Card>
        <CardContent className="p-0">
          {filteredClaims.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-16">
              <CheckCircle className="h-12 w-12 text-success-500 mb-4" />
              <p className="text-lg font-medium text-surface-900 dark:text-white">Queue Clear</p>
              <p className="text-surface-500 mt-1">No claims match your current filters</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-surface-200 bg-surface-50 dark:border-surface-700 dark:bg-surface-800/50">
                    <th className="sticky top-0 px-4 py-3 text-left text-sm font-medium text-surface-500">Claim</th>
                    {queueView === 'all' && (
                      <th className="sticky top-0 px-4 py-3 text-left text-sm font-medium text-surface-500">Region</th>
                    )}
                    <th className="sticky top-0 px-4 py-3 text-left text-sm font-medium text-surface-500">Type</th>
                    <th className="sticky top-0 px-4 py-3 text-left text-sm font-medium text-surface-500">Status</th>
                    <th className="sticky top-0 px-4 py-3 text-left text-sm font-medium text-surface-500">Value</th>
                    <th className="sticky top-0 px-4 py-3 text-left text-sm font-medium text-surface-500">Age</th>
                    <th className="sticky top-0 px-4 py-3 text-left text-sm font-medium text-surface-500">Risk</th>
                    <th className="sticky top-0 px-4 py-3 text-left text-sm font-medium text-surface-500">SLA</th>
                    <th className="sticky top-0 px-4 py-3 text-right text-sm font-medium text-surface-500"></th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-surface-100 dark:divide-surface-800">
                  {filteredClaims.map((claim) => {
                    const slaStatus = getSLAStatus(claim.slaDeadline, claim.status)
                    const claimLocale = getClaimLocale(claim.id)
                    const isMyRegion = claimLocale === ADMIN_LOCALE
                    
                    return (
                      <tr 
                        key={claim.id} 
                        className={cn(
                          "group cursor-pointer transition-colors",
                          "hover:bg-surface-50 dark:hover:bg-surface-800/50",
                          slaStatus === 'breached' && "bg-error-500/5 hover:bg-error-500/10",
                          slaStatus === 'at_risk' && "bg-warning-500/5 hover:bg-warning-500/10"
                        )}
                        onClick={() => window.location.href = `/app/admin/claims/${claim.id}`}
                      >
                        <td className="px-4 py-3">
                          <div className="flex items-center gap-3">
                            <div>
                              <span className="font-medium text-surface-900 dark:text-white">
                                #{claim.id.split('-')[1]}
                              </span>
                              <p className="text-xs text-surface-500 font-mono">{claim.trackingNumber}</p>
                            </div>
                            {claim.createdBy === 'system' && (
                              <Badge variant="info" className="text-xs">Auto</Badge>
                            )}
                            {claim.needsCustomerInput && (
                              <Badge variant="warning" className="text-xs">Docs Needed</Badge>
                            )}
                          </div>
                        </td>
                        {queueView === 'all' && (
                          <td className="px-4 py-3">
                            <Badge variant={isMyRegion ? 'success' : 'outline'} className="gap-1">
                              {isMyRegion ? <MapPin className="h-3 w-3" /> : <Globe className="h-3 w-3" />}
                              {claimLocale}
                            </Badge>
                          </td>
                        )}
                        <td className="px-4 py-3">
                          <Badge variant="secondary" className="capitalize">
                            {claim.type.replace('_', ' ')}
                          </Badge>
                        </td>
                        <td className="px-4 py-3">
                          <StatusPill status={claim.status} size="sm" />
                        </td>
                        <td className="px-4 py-3 font-medium text-surface-900 dark:text-white">
                          {formatCurrency(claim.claimValue)}
                        </td>
                        <td className="px-4 py-3 text-sm text-surface-500">
                          {formatTimeAgo(claim.createdAt)}
                        </td>
                        <td className="px-4 py-3">
                          <span className={cn('font-mono font-medium', getRiskColor(claim.riskScore))}>
                            {claim.riskScore || 0}%
                          </span>
                        </td>
                        <td className="px-4 py-3">
                          <div className="flex items-center gap-1.5">
                            {slaStatus === 'breached' ? (
                              <AlertTriangle className="h-4 w-4 text-error-500" />
                            ) : slaStatus === 'at_risk' ? (
                              <Clock className="h-4 w-4 text-warning-500" />
                            ) : slaStatus === 'watch' ? (
                              <Clock className="h-4 w-4 text-info-500" />
                            ) : slaStatus === 'resolved' ? (
                              <CheckCircle className="h-4 w-4 text-surface-400" />
                            ) : (
                              <Clock className="h-4 w-4 text-success-500" />
                            )}
                            <span
                              className={cn(
                                'text-xs font-medium',
                                slaStatus === 'breached' && 'text-error-500',
                                slaStatus === 'at_risk' && 'text-warning-500',
                                slaStatus === 'watch' && 'text-info-500',
                                slaStatus === 'resolved' && 'text-surface-400',
                                slaStatus === 'healthy' && 'text-success-500'
                              )}
                            >
                              {slaStatus === 'breached' ? 'Breached' : 
                               slaStatus === 'at_risk' ? 'At Risk' : 
                               slaStatus === 'watch' ? 'Watch' :
                               slaStatus === 'resolved' ? 'Resolved' :
                               'On Track'}
                            </span>
                          </div>
                        </td>
                        <td className="px-4 py-3 text-right">
                          <Link to={`/app/admin/claims/${claim.id}`} onClick={(e) => e.stopPropagation()}>
                            <Button variant="ghost" size="sm" className="opacity-0 group-hover:opacity-100 gap-1">
                              Work Claim
                              <ArrowRight className="h-4 w-4" />
                            </Button>
                          </Link>
                        </td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>
          )}
        </CardContent>
      </Card>

      <p className="text-center text-sm text-surface-500">
        Showing {filteredClaims.length} claims
      </p>
    </div>
  )
}
