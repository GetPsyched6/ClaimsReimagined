import { Link } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { KPICard } from '@/components/KPICard'
import { StatusPill } from '@/components/StatusPill'
import { Badge } from '@/components/ui/badge'
import { claims } from '@/mock-data/claims'
import { analyticsData } from '@/mock-data/analytics'
import { formatCurrency, formatTimeAgo, formatDate } from '@/lib/utils'
import { 
  FileText, DollarSign, Clock, TrendingDown, ArrowRight, AlertCircle, 
  AlertTriangle, Package, Bell, CheckCircle, ChevronRight
} from 'lucide-react'
import { cn } from '@/lib/utils'

export function ShipperOverview() {
  // Get shipper claims with deduplication for safety
  const shipperClaims = (() => {
    const seen = new Set<string>()
    return claims.filter(c => {
      if (c.shipperId !== 'shipper-1' && c.shipperId !== 'shipper-4') return false
      if (seen.has(c.id)) return false
      seen.add(c.id)
      return true
    })
  })()
  const activeClaims = shipperClaims.filter(c => !['closed', 'denied'].includes(c.status))
  const thisMonthClaims = shipperClaims.filter(c => {
    const date = new Date(c.createdAt)
    const now = new Date()
    return date.getMonth() === now.getMonth() && date.getFullYear() === now.getFullYear()
  })
  const paidAmount = shipperClaims
    .filter(c => c.approvedAmount)
    .reduce((sum, c) => sum + (c.approvedAmount || 0), 0)
  
  // Helper to check if a claim is urgent (deadline < 48 hours)
  const isClaimUrgent = (c: typeof claims[0]) => {
    if (!c.slaDeadline) return false
    const deadline = new Date(c.slaDeadline)
    const hoursRemaining = (deadline.getTime() - Date.now()) / (1000 * 60 * 60)
    return hoursRemaining < 48 && hoursRemaining > 0
  }

  // Claims needing response (active status that requires shipper input)
  const claimsNeedingResponse = activeClaims.filter(c => 
    ['submitted', 'triage', 'investigation'].includes(c.status)
  )

  // Calculate urgent claims (response deadline approaching)
  const urgentClaims = claimsNeedingResponse.filter(isClaimUrgent)

  // Show up to 5 claims, prioritizing urgent ones first
  const claimsNeedingInput = [...claimsNeedingResponse]
    .sort((a, b) => {
      const aUrgent = isClaimUrgent(a)
      const bUrgent = isClaimUrgent(b)
      if (aUrgent && !bUrgent) return -1
      if (!aUrgent && bUrgent) return 1
      // Then sort by deadline
      return new Date(a.slaDeadline || 0).getTime() - new Date(b.slaDeadline || 0).getTime()
    })
    .slice(0, 5)

  // Packaging alerts (claims with packaging flags)
  const packagingAlerts = shipperClaims.filter(c => c.packagingRelated).length
  const recentPackagingClaims = shipperClaims.filter(c => c.packagingRelated).slice(0, 3)

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-surface-900 dark:text-white">Overview</h1>
        <p className="mt-1 text-surface-500">Monitor your claims activity and take action where needed</p>
      </div>

      {/* Urgent Alert Banner */}
      {urgentClaims.length > 0 && (
        <Card className="border-error-500/50 bg-gradient-to-r from-error-500/10 to-transparent">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="rounded-lg p-2 bg-error-500/20">
                  <Bell className="h-5 w-5 text-error-500" />
                </div>
                <div>
                  <p className="font-semibold text-error-700 dark:text-error-400">
                    {urgentClaims.length} Claim{urgentClaims.length > 1 ? 's' : ''} Need Immediate Response
                  </p>
                  <p className="text-sm text-surface-500">
                    Response deadline is within 48 hours
                  </p>
                </div>
              </div>
              <Link to="/app/shipper/claims?urgent=true">
                <Button variant="outline" size="sm" className="border-error-500 text-error-600 hover:bg-error-50 gap-2">
                  View Urgent Claims
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      )}

      {/* KPI Cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <KPICard
          title="Active Claims"
          value={activeClaims.length}
          icon={FileText}
          trend="down"
          trendValue="12%"
          trendPositive={true}
        />
        <KPICard
          title="Claims This Month"
          value={thisMonthClaims.length}
          icon={Clock}
          trend="up"
          trendValue="3"
          trendPositive={false}
        />
        <KPICard
          title="Paid Amount (YTD)"
          value={formatCurrency(paidAmount)}
          icon={DollarSign}
          trend="down"
          trendValue="8%"
          trendPositive={true}
        />
        <KPICard
          title="Avg Resolution"
          value={`${analyticsData.avgCycleTimeDays} days`}
          subtitle="Target: 5 days"
          icon={TrendingDown}
          trend="down"
          trendValue="0.5 days"
          trendPositive={true}
        />
      </div>

      {/* Main Content Grid */}
      <div className="grid gap-6 lg:grid-cols-3">
        {/* Claims Needing Input - Takes 2 columns */}
        <Card className="lg:col-span-2">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="flex items-center gap-2">
              <AlertCircle className="h-5 w-5 text-warning-500" />
              Claims Needing Your Response
            </CardTitle>
            <Link to="/app/shipper/claims">
              <Button variant="ghost" size="sm" className="gap-1">
                View All
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </CardHeader>
          <CardContent>
            {claimsNeedingInput.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-8 text-center">
                <div className="rounded-full bg-success-500/10 p-3">
                  <CheckCircle className="h-6 w-6 text-success-500" />
                </div>
                <p className="mt-3 text-sm font-medium text-surface-900 dark:text-white">All caught up!</p>
                <p className="text-xs text-surface-500">No claims require your input right now</p>
              </div>
            ) : (
              <div className="space-y-3">
                {claimsNeedingInput.map((claim) => {
                  const deadline = claim.slaDeadline ? new Date(claim.slaDeadline) : null
                  const isUrgent = isClaimUrgent(claim)
                  
                  return (
                    <Link 
                      key={claim.id} 
                      to={`/app/shipper/claims/${claim.id}`}
                      className="block"
                    >
                      <div className={cn(
                        "flex items-center justify-between p-4 rounded-lg border transition-all hover:shadow-md",
                        isUrgent 
                          ? "border-error-500/50 bg-error-500/5 hover:border-error-500" 
                          : "border-surface-200 dark:border-surface-700 hover:border-primary-500/50"
                      )}>
                        <div className="flex items-center gap-4">
                          <div className={cn(
                            "rounded-lg p-2",
                            isUrgent ? "bg-error-500/10" : "bg-surface-100 dark:bg-surface-800"
                          )}>
                            <FileText className={cn(
                              "h-5 w-5",
                              isUrgent ? "text-error-500" : "text-surface-500"
                            )} />
                          </div>
                          <div>
                            <div className="flex items-center gap-2">
                              <span className="font-medium text-surface-900 dark:text-white">
                                Claim #{claim.id.split('-')[1]}
                              </span>
                              <Badge variant="secondary" className="capitalize text-xs">
                                {claim.type.replace('_', ' ')}
                              </Badge>
                              {isUrgent && (
                                <Badge variant="error" className="text-xs">Urgent</Badge>
                              )}
                            </div>
                            <div className="flex items-center gap-2 mt-1">
                              <span className="text-sm text-surface-500">
                                {formatCurrency(claim.claimValue)}
                              </span>
                              {deadline && (
                                <>
                                  <span className="text-surface-300">•</span>
                                  <span className={cn(
                                    "text-sm",
                                    isUrgent ? "text-error-500 font-medium" : "text-surface-500"
                                  )}>
                                    Due {formatDate(deadline.toISOString())}
                                  </span>
                                </>
                              )}
                            </div>
                          </div>
                        </div>
                        <ChevronRight className="h-5 w-5 text-surface-400" />
                      </div>
                    </Link>
                  )
                })}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Packaging Alerts Sidebar */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <Package className="h-5 w-5 text-warning-500" />
              Packaging Alerts
            </CardTitle>
          </CardHeader>
          <CardContent>
            {packagingAlerts === 0 ? (
              <div className="flex flex-col items-center py-6 text-center">
                <CheckCircle className="h-8 w-8 text-success-500 mb-2" />
                <p className="text-sm font-medium text-surface-900 dark:text-white">No Issues</p>
                <p className="text-xs text-surface-500">Your packaging is on track</p>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="flex items-center justify-between p-3 rounded-lg bg-warning-500/10">
                  <div>
                    <p className="text-2xl font-bold text-warning-600">{packagingAlerts}</p>
                    <p className="text-xs text-surface-500">Claims with packaging flags</p>
                  </div>
                  <AlertTriangle className="h-8 w-8 text-warning-500/50" />
                </div>
                
                <div className="space-y-2">
                  {recentPackagingClaims.map((claim) => (
                    <Link 
                      key={claim.id}
                      to={`/app/shipper/claims/${claim.id}`}
                      className="flex items-center justify-between p-2 rounded-lg hover:bg-surface-50 dark:hover:bg-surface-800 transition-colors"
                    >
                      <span className="text-sm text-surface-900 dark:text-white">
                        #{claim.id.split('-')[1]}
                      </span>
                      <Badge variant="warning" className="text-xs">Review</Badge>
                    </Link>
                  ))}
                </div>
                
                <Link to="/app/shipper/packaging">
                  <Button variant="outline" size="sm" className="w-full gap-2">
                    View All Packaging Issues
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </Link>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Quick Links */}
      <div className="grid gap-4 sm:grid-cols-3">
        <Link to="/app/shipper/insights">
          <Card className="group cursor-pointer transition-all hover:shadow-md hover:border-primary-500/50">
            <CardContent className="flex items-center justify-between p-6">
              <div>
                <p className="font-medium text-surface-900 dark:text-white">View Insights</p>
                <p className="text-sm text-surface-500">Analyze claim patterns</p>
              </div>
              <ArrowRight className="h-5 w-5 text-surface-400 transition-transform group-hover:translate-x-1" />
            </CardContent>
          </Card>
        </Link>
        <Link to="/app/shipper/packaging">
          <Card className="group cursor-pointer transition-all hover:shadow-md hover:border-primary-500/50">
            <CardContent className="flex items-center justify-between p-6">
              <div>
                <p className="font-medium text-surface-900 dark:text-white">Packaging Feedback</p>
                <p className="text-sm text-surface-500">Improve your packaging</p>
              </div>
              <ArrowRight className="h-5 w-5 text-surface-400 transition-transform group-hover:translate-x-1" />
            </CardContent>
          </Card>
        </Link>
        <Link to="/app/shipper/claims">
          <Card className="group cursor-pointer transition-all hover:shadow-md hover:border-primary-500/50">
            <CardContent className="flex items-center justify-between p-6">
              <div>
                <p className="font-medium text-surface-900 dark:text-white">All Claims</p>
                <p className="text-sm text-surface-500">Full claims history</p>
              </div>
              <ArrowRight className="h-5 w-5 text-surface-400 transition-transform group-hover:translate-x-1" />
            </CardContent>
          </Card>
        </Link>
      </div>
    </div>
  )
}
