import { useState, useCallback, useMemo } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { StatusPill } from '@/components/StatusPill'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { claims } from '@/mock-data/claims'
import { formatCurrency, formatDate } from '@/lib/utils'
import { Search, Download, Upload, MessageSquare, Filter, ArrowRight, X, Clock, AlertTriangle } from 'lucide-react'
import { ClaimStatus, ClaimType, Claim } from '@/types'
import { cn } from '@/lib/utils'

// IMPORTANT: Define helpers OUTSIDE the component so they're stable
function isClaimUrgent(claim: Claim): boolean {
  if (!claim.slaDeadline) return false
  // Only active claims can be urgent
  if (!['submitted', 'triage', 'investigation'].includes(claim.status)) return false
  const deadline = new Date(claim.slaDeadline)
  const hoursRemaining = (deadline.getTime() - Date.now()) / (1000 * 60 * 60)
  return hoursRemaining > 0 && hoursRemaining < 48
}

function isDeadlinePast(claim: Claim): boolean {
  if (!claim.slaDeadline) return false
  return new Date(claim.slaDeadline).getTime() < Date.now()
}

export function ShipperClaims() {
  const [searchParams, setSearchParams] = useSearchParams()
  const [searchQuery, setSearchQuery] = useState('')
  const [statusFilter, setStatusFilter] = useState<ClaimStatus | 'all'>('all')
  const [typeFilter, setTypeFilter] = useState<ClaimType | 'all'>('all')
  const [showFilters, setShowFilters] = useState(() => searchParams.get('urgent') === 'true')
  const [actionMessage, setActionMessage] = useState<string | null>(null)

  // Get urgent filter directly from URL (single source of truth)
  const urgentOnly = searchParams.get('urgent') === 'true'

  // Get shipper claims with DEDUPLICATION - fresh every render, memoized for stability
  const shipperClaims = useMemo(() => {
    const seen = new Set<string>()
    const result: Claim[] = []
    for (const claim of claims) {
      // Only include claims for shipper-1 or shipper-4
      if (claim.shipperId !== 'shipper-1' && claim.shipperId !== 'shipper-4') continue
      // Deduplicate by ID
      if (seen.has(claim.id)) continue
      seen.add(claim.id)
      result.push(claim)
    }
    return result
  }, []) // Empty deps - claims array is static module-level

  // Count total urgent claims (always from full list)
  const totalUrgentCount = useMemo(() => {
    return shipperClaims.filter(isClaimUrgent).length
  }, [shipperClaims])

  // Apply all filters with useMemo for proper dependency tracking
  const filteredClaims = useMemo(() => {
    let result = [...shipperClaims] // Create a copy

    // Apply urgent filter
    if (urgentOnly) {
      result = result.filter(c => isClaimUrgent(c))
    }

    // Apply status filter
    if (statusFilter !== 'all') {
      result = result.filter(c => c.status === statusFilter)
    }

    // Apply type filter
    if (typeFilter !== 'all') {
      result = result.filter(c => c.type === typeFilter)
    }

    // Apply search filter
    if (searchQuery) {
      const query = searchQuery.toLowerCase()
      result = result.filter(c =>
        c.id.toLowerCase().includes(query) ||
        c.trackingNumber.toLowerCase().includes(query) ||
        c.description.toLowerCase().includes(query)
      )
    }

    // Final deduplication just to be safe
    const finalSeen = new Set<string>()
    return result.filter(c => {
      if (finalSeen.has(c.id)) return false
      finalSeen.add(c.id)
      return true
    })
  }, [shipperClaims, urgentOnly, statusFilter, typeFilter, searchQuery])

  // Toggle urgent filter
  const toggleUrgentFilter = useCallback(() => {
    if (urgentOnly) {
      const newParams = new URLSearchParams(searchParams)
      newParams.delete('urgent')
      setSearchParams(newParams)
    } else {
      setSearchParams({ urgent: 'true' })
      setShowFilters(true)
    }
  }, [urgentOnly, searchParams, setSearchParams])

  const clearAllFilters = useCallback(() => {
    setStatusFilter('all')
    setTypeFilter('all')
    const newParams = new URLSearchParams(searchParams)
    newParams.delete('urgent')
    setSearchParams(newParams)
  }, [searchParams, setSearchParams])

  const handleExportCSV = () => {
    setActionMessage('Exporting claims to CSV...')
    setTimeout(() => setActionMessage(null), 2000)
  }

  const handleUploadInvoices = () => {
    setActionMessage('Opening invoice upload...')
    setTimeout(() => setActionMessage(null), 2000)
  }

  const handleBulkNote = () => {
    setActionMessage('Note added to selected claims')
    setTimeout(() => setActionMessage(null), 2000)
  }

  const activeFilterCount = (urgentOnly ? 1 : 0) + (statusFilter !== 'all' ? 1 : 0) + (typeFilter !== 'all' ? 1 : 0)

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-surface-900 dark:text-white">Claims</h1>
        <p className="mt-1 text-surface-500">View and manage claims against your shipments</p>
      </div>

      {/* Urgent Claims Alert / Filter Active */}
      {urgentOnly ? (
        <Card className="border-error-500 bg-error-500/5">
          <CardContent className="p-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="rounded-lg p-2 bg-error-500/10">
                <AlertTriangle className="h-5 w-5 text-error-500" />
              </div>
              <div>
                <p className="font-semibold text-error-700 dark:text-error-400">
                  Showing Urgent Claims Only
                </p>
                <p className="text-sm text-surface-500">
                  {filteredClaims.length} claim{filteredClaims.length !== 1 ? 's' : ''} with deadline within 48 hours
                </p>
              </div>
            </div>
            <Button 
              variant="outline" 
              size="sm"
              onClick={toggleUrgentFilter}
              className="gap-2"
            >
              <X className="h-4 w-4" />
              Show All Claims
            </Button>
          </CardContent>
        </Card>
      ) : totalUrgentCount > 0 ? (
        <Card className="border-error-500/50 bg-error-500/5">
          <CardContent className="p-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="rounded-lg p-2 bg-error-500/10">
                <AlertTriangle className="h-5 w-5 text-error-500" />
              </div>
              <div>
                <p className="font-semibold text-error-700 dark:text-error-400">
                  {totalUrgentCount} Claim{totalUrgentCount > 1 ? 's' : ''} Need{totalUrgentCount === 1 ? 's' : ''} Immediate Response
                </p>
                <p className="text-sm text-surface-500">Response deadline within 48 hours</p>
              </div>
            </div>
            <Button 
              variant="outline" 
              size="sm"
              onClick={toggleUrgentFilter}
              className="gap-2 border-error-500 text-error-600 hover:bg-error-50"
            >
              <AlertTriangle className="h-4 w-4" />
              Show Urgent Only
            </Button>
          </CardContent>
        </Card>
      ) : null}

      {/* Toolbar */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-1 gap-2">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-surface-400" />
            <Input
              type="search"
              placeholder="Search claims..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
          <Button
            variant={activeFilterCount > 0 ? "default" : "outline"}
            onClick={() => setShowFilters(!showFilters)}
            className="gap-2"
          >
            <Filter className="h-4 w-4" />
            Filters
            {activeFilterCount > 0 && (
              <span className="flex items-center justify-center h-5 min-w-[20px] rounded-full bg-white/20 text-xs font-medium">
                {activeFilterCount}
              </span>
            )}
          </Button>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" className="gap-2" onClick={handleExportCSV}>
            <Download className="h-4 w-4" />
            Export CSV
          </Button>
          <Button variant="outline" size="sm" className="gap-2" onClick={handleUploadInvoices}>
            <Upload className="h-4 w-4" />
            Upload Invoices
          </Button>
          <Button variant="outline" size="sm" className="gap-2" onClick={handleBulkNote}>
            <MessageSquare className="h-4 w-4" />
            Add Note
          </Button>
        </div>
      </div>

      {/* Filters */}
      {showFilters && (
        <Card>
          <CardContent className="flex flex-wrap items-center gap-4 p-4">
            {/* Urgent Filter Toggle */}
            <Button
              variant={urgentOnly ? "default" : "outline"}
              size="sm"
              onClick={toggleUrgentFilter}
              className={cn(
                "gap-2",
                urgentOnly && "bg-error-500 hover:bg-error-600 border-error-500"
              )}
            >
              <AlertTriangle className="h-4 w-4" />
              Urgent Only
              {urgentOnly && <span className="ml-1">({filteredClaims.length})</span>}
            </Button>

            {/* Status Filter */}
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

            {/* Type Filter */}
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

            {/* Clear All Filters */}
            {activeFilterCount > 0 && (
              <Button
                variant="ghost"
                size="sm"
                onClick={clearAllFilters}
                className="gap-1"
              >
                <X className="h-4 w-4" />
                Clear All
              </Button>
            )}
          </CardContent>
        </Card>
      )}

      {/* Claims Table */}
      <Card>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-surface-200 bg-surface-50 dark:border-surface-700 dark:bg-surface-800/50">
                  <th className="px-4 py-3 text-left text-sm font-medium text-surface-500">Claim</th>
                  <th className="px-4 py-3 text-left text-sm font-medium text-surface-500">Type</th>
                  <th className="px-4 py-3 text-left text-sm font-medium text-surface-500">Status</th>
                  <th className="px-4 py-3 text-left text-sm font-medium text-surface-500">Value</th>
                  <th className="px-4 py-3 text-left text-sm font-medium text-surface-500">Response Due</th>
                  <th className="px-4 py-3 text-left text-sm font-medium text-surface-500">Flags</th>
                  <th className="px-4 py-3 text-right text-sm font-medium text-surface-500">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-surface-100 dark:divide-surface-800">
                {filteredClaims.length === 0 ? (
                  <tr>
                    <td colSpan={7} className="px-4 py-12 text-center">
                      <div className="flex flex-col items-center">
                        <AlertTriangle className="h-8 w-8 text-surface-300 mb-2" />
                        <p className="text-surface-500">No claims match your filters</p>
                        {activeFilterCount > 0 && (
                          <Button variant="link" size="sm" onClick={clearAllFilters} className="mt-2">
                            Clear filters
                          </Button>
                        )}
                      </div>
                    </td>
                  </tr>
                ) : (
                  filteredClaims.map((claim) => {
                    const urgent = isClaimUrgent(claim)
                    const past = isDeadlinePast(claim)
                    const needsResponse = ['submitted', 'triage', 'investigation'].includes(claim.status)
                    
                    return (
                      <tr 
                        key={claim.id} 
                        className={cn(
                          "hover:bg-surface-50 dark:hover:bg-surface-800/50 transition-colors",
                          urgent && "bg-error-500/5"
                        )}
                      >
                        <td className="px-4 py-3">
                          <div className="flex items-center gap-2">
                            <div>
                              <span className="font-medium text-surface-900 dark:text-white">
                                #{claim.id.split('-')[1]}
                              </span>
                              <p className="text-xs text-surface-500">{claim.trackingNumber}</p>
                            </div>
                          </div>
                        </td>
                        <td className="px-4 py-3">
                          <Badge variant="secondary" className="capitalize">
                            {claim.type.replace('_', ' ')}
                          </Badge>
                        </td>
                        <td className="px-4 py-3">
                          <StatusPill status={claim.status} size="sm" />
                        </td>
                        <td className="px-4 py-3 text-surface-900 dark:text-white">
                          {formatCurrency(claim.claimValue)}
                        </td>
                        <td className="px-4 py-3">
                          {needsResponse && claim.slaDeadline ? (
                            <div className="flex items-center gap-2">
                              <Clock className={cn(
                                "h-4 w-4",
                                past ? "text-error-500" : urgent ? "text-warning-500" : "text-surface-400"
                              )} />
                              <span className={cn(
                                "text-sm",
                                past ? "text-error-500 font-medium" : urgent ? "text-warning-600 font-medium" : "text-surface-500"
                              )}>
                                {formatDate(claim.slaDeadline)}
                              </span>
                              {urgent && <Badge variant="error" className="text-xs">Urgent</Badge>}
                              {past && !urgent && <Badge variant="error" className="text-xs">Overdue</Badge>}
                            </div>
                          ) : (
                            <span className="text-sm text-surface-400">—</span>
                          )}
                        </td>
                        <td className="px-4 py-3">
                          <div className="flex gap-1">
                            {claim.packagingRelated && (
                              <Badge variant="warning">Packaging</Badge>
                            )}
                          </div>
                        </td>
                        <td className="px-4 py-3 text-right">
                          <Link to={`/app/shipper/claims/${claim.id}`}>
                            <Button 
                              variant={urgent ? "default" : "ghost"} 
                              size="sm" 
                              className={cn(
                                "gap-1",
                                urgent && "bg-error-500 hover:bg-error-600"
                              )}
                            >
                              {urgent ? 'Respond Now' : 'View'}
                              <ArrowRight className="h-4 w-4" />
                            </Button>
                          </Link>
                        </td>
                      </tr>
                    )
                  })
                )}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      <p className="text-center text-sm text-surface-500">
        Showing {filteredClaims.length} claim{filteredClaims.length !== 1 ? 's' : ''}
      </p>
    </div>
  )
}
