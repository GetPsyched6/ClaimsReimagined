import { Link } from 'react-router-dom'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { KPICard } from '@/components/KPICard'
import { analyticsData, hotspots } from '@/mock-data/analytics'
import { 
  Zap, TrendingUp, TrendingDown, AlertTriangle, Target, ArrowRight, 
  Activity, CheckCircle, Clock, BarChart3
} from 'lucide-react'
import { cn } from '@/lib/utils'

export function AdminEvolution() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-surface-900 dark:text-white">Evolution Engine</h1>
        <p className="mt-1 text-surface-500">
          Turn delivery outcomes into root causes, actions, and measurable impact
        </p>
      </div>

      {/* Hero Visual */}
      <Card className="overflow-hidden bg-gradient-to-br from-primary-500/10 via-transparent to-accent-500/10">
        <CardContent className="p-8">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
            <div className="flex items-center gap-4">
              <div className="flex flex-col items-center">
                <div className="h-16 w-16 rounded-full bg-surface-200 dark:bg-surface-700 flex items-center justify-center">
                  <BarChart3 className="h-8 w-8 text-surface-500" />
                </div>
                <span className="mt-2 text-xs font-medium text-surface-500">Outcomes</span>
              </div>
              <ArrowRight className="h-6 w-6 text-primary-500" />
              <div className="flex flex-col items-center">
                <div className="h-16 w-16 rounded-full bg-warning-500/20 flex items-center justify-center">
                  <Target className="h-8 w-8 text-warning-500" />
                </div>
                <span className="mt-2 text-xs font-medium text-surface-500">Root Causes</span>
              </div>
              <ArrowRight className="h-6 w-6 text-primary-500" />
              <div className="flex flex-col items-center">
                <div className="h-16 w-16 rounded-full bg-info-500/20 flex items-center justify-center">
                  <Activity className="h-8 w-8 text-info-500" />
                </div>
                <span className="mt-2 text-xs font-medium text-surface-500">Actions</span>
              </div>
              <ArrowRight className="h-6 w-6 text-primary-500" />
              <div className="flex flex-col items-center">
                <div className="h-16 w-16 rounded-full bg-success-500/20 flex items-center justify-center">
                  <TrendingUp className="h-8 w-8 text-success-500" />
                </div>
                <span className="mt-2 text-xs font-medium text-surface-500">Impact</span>
              </div>
            </div>
            <div className="text-center lg:text-right">
              <p className="text-sm text-surface-500">
                Every claim teaches us something.<br />
                The Evolution Engine ensures we learn.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* KPIs */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <KPICard
          title="On-Time Rate"
          value={`${analyticsData.onTimeRate}%`}
          icon={TrendingUp}
          trend="up"
          trendValue="2.1%"
          trendPositive={true}
        />
        <KPICard
          title="Exception Rate"
          value={`${analyticsData.exceptionRate}%`}
          icon={AlertTriangle}
          trend="down"
          trendValue="0.4%"
          trendPositive={true}
        />
        <KPICard
          title="Claims Rate"
          value={`${analyticsData.claimsRate}%`}
          icon={TrendingDown}
          trend="down"
          trendValue="0.02%"
          trendPositive={true}
        />
        <KPICard
          title="Open Actions"
          value={analyticsData.openActions}
          icon={Activity}
          trend="stable"
          trendValue="0"
          trendPositive={true}
        />
      </div>

      {/* Hotspots Preview */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle className="flex items-center gap-2">
            <Target className="h-5 w-5 text-warning-500" />
            Active Hotspots
          </CardTitle>
          <Link to="/app/admin/evolution/hotspots">
            <Button variant="ghost" size="sm" className="gap-1">
              View All
              <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {hotspots.slice(0, 3).map((hotspot) => (
              <Link 
                key={hotspot.id}
                to="/app/admin/evolution/hotspots"
                className="group rounded-lg border border-surface-200 p-4 transition-all hover:border-warning-500/50 hover:shadow-md dark:border-surface-700"
              >
                <div className="flex items-start justify-between mb-3">
                  <Badge variant="secondary" className="capitalize text-xs">
                    {hotspot.type}
                  </Badge>
                  <div className={cn(
                    'flex items-center gap-1 text-xs font-medium',
                    hotspot.trend === 'improving' && 'text-success-500',
                    hotspot.trend === 'worsening' && 'text-error-500',
                    hotspot.trend === 'stable' && 'text-surface-500'
                  )}>
                    {hotspot.trend === 'improving' ? <TrendingDown className="h-3 w-3" /> :
                     hotspot.trend === 'worsening' ? <TrendingUp className="h-3 w-3" /> :
                     <Activity className="h-3 w-3" />}
                    {hotspot.trend}
                  </div>
                </div>
                <h3 className="font-semibold text-surface-900 dark:text-white">
                  {hotspot.name}
                </h3>
                <p className="text-sm text-surface-500 mt-1">
                  {hotspot.primaryIssue}
                </p>
                <div className="mt-3 flex items-center justify-between text-sm">
                  <span className="text-surface-500">{hotspot.claimsCount} claims</span>
                  <span className={cn(
                    'font-medium',
                    hotspot.claimsRate > hotspot.avgRate * 1.3 ? 'text-error-500' :
                    hotspot.claimsRate > hotspot.avgRate ? 'text-warning-500' :
                    'text-success-500'
                  )}>
                    {hotspot.claimsRate}% rate
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Quick Actions */}
      <div className="grid gap-4 sm:grid-cols-3">
        <Link to="/app/admin/evolution/hotspots">
          <Card className="group cursor-pointer transition-all hover:shadow-md hover:border-primary-500/50">
            <CardContent className="flex items-center justify-between p-6">
              <div className="flex items-center gap-3">
                <div className="rounded-lg bg-warning-500/10 p-2">
                  <Target className="h-5 w-5 text-warning-500" />
                </div>
                <div>
                  <p className="font-medium text-surface-900 dark:text-white">Hotspots</p>
                  <p className="text-sm text-surface-500">Identify problem areas</p>
                </div>
              </div>
              <ArrowRight className="h-5 w-5 text-surface-400 transition-transform group-hover:translate-x-1" />
            </CardContent>
          </Card>
        </Link>
        <Link to="/app/admin/evolution/case-review">
          <Card className="group cursor-pointer transition-all hover:shadow-md hover:border-primary-500/50">
            <CardContent className="flex items-center justify-between p-6">
              <div className="flex items-center gap-3">
                <div className="rounded-lg bg-info-500/10 p-2">
                  <Activity className="h-5 w-5 text-info-500" />
                </div>
                <div>
                  <p className="font-medium text-surface-900 dark:text-white">Case Review</p>
                  <p className="text-sm text-surface-500">Tag root causes</p>
                </div>
              </div>
              <ArrowRight className="h-5 w-5 text-surface-400 transition-transform group-hover:translate-x-1" />
            </CardContent>
          </Card>
        </Link>
        <Link to="/app/admin/evolution/actions">
          <Card className="group cursor-pointer transition-all hover:shadow-md hover:border-primary-500/50">
            <CardContent className="flex items-center justify-between p-6">
              <div className="flex items-center gap-3">
                <div className="rounded-lg bg-success-500/10 p-2">
                  <CheckCircle className="h-5 w-5 text-success-500" />
                </div>
                <div>
                  <p className="font-medium text-surface-900 dark:text-white">Actions</p>
                  <p className="text-sm text-surface-500">Track improvements</p>
                </div>
              </div>
              <ArrowRight className="h-5 w-5 text-surface-400 transition-transform group-hover:translate-x-1" />
            </CardContent>
          </Card>
        </Link>
      </div>
    </div>
  )
}

