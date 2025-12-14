import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { hotspots } from '@/mock-data/analytics'
import { claims } from '@/mock-data/claims'
import { formatDate, formatCurrency } from '@/lib/utils'
import { Target, TrendingUp, TrendingDown, Activity, ArrowRight, X, MapPin, Package, Users } from 'lucide-react'
import { cn } from '@/lib/utils'
import { Hotspot } from '@/types'

export function AdminHotspots() {
  const [selectedHotspot, setSelectedHotspot] = useState<Hotspot | null>(null)

  const getHotspotIcon = (type: string) => {
    switch (type) {
      case 'warehouse': return MapPin
      case 'route': return Activity
      case 'shipper': return Users
      default: return Target
    }
  }

  const getImpactedClaims = (hotspot: Hotspot) => {
    return claims.filter(c => hotspot.impactedClaimIds.includes(c.id))
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-surface-900 dark:text-white">Hotspots</h1>
        <p className="mt-1 text-surface-500">
          Identify and drill into problem areas by route, warehouse, or shipper
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Hotspots List */}
        <div className="space-y-4 lg:col-span-2">
          {hotspots.map((hotspot) => {
            const Icon = getHotspotIcon(hotspot.type)
            const isSelected = selectedHotspot?.id === hotspot.id
            
            return (
              <Card
                key={hotspot.id}
                className={cn(
                  'cursor-pointer transition-all hover:shadow-md',
                  isSelected && 'border-primary-500 ring-2 ring-primary-500/20'
                )}
                onClick={() => setSelectedHotspot(hotspot)}
              >
                <CardContent className="p-4">
                  <div className="flex items-start justify-between">
                    <div className="flex items-start gap-3">
                      <div className={cn(
                        'rounded-lg p-2',
                        hotspot.trend === 'worsening' && 'bg-error-500/10',
                        hotspot.trend === 'improving' && 'bg-success-500/10',
                        hotspot.trend === 'stable' && 'bg-warning-500/10'
                      )}>
                        <Icon className={cn(
                          'h-5 w-5',
                          hotspot.trend === 'worsening' && 'text-error-500',
                          hotspot.trend === 'improving' && 'text-success-500',
                          hotspot.trend === 'stable' && 'text-warning-500'
                        )} />
                      </div>
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <h3 className="font-semibold text-surface-900 dark:text-white">
                            {hotspot.name}
                          </h3>
                          <Badge variant="secondary" className="capitalize text-xs">
                            {hotspot.type}
                          </Badge>
                        </div>
                        <p className="text-sm text-surface-500">{hotspot.primaryIssue}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className={cn(
                        'text-2xl font-bold',
                        hotspot.claimsRate > hotspot.avgRate * 1.5 ? 'text-error-500' :
                        hotspot.claimsRate > hotspot.avgRate ? 'text-warning-500' :
                        'text-success-500'
                      )}>
                        {hotspot.claimsRate}%
                      </div>
                      <div className="flex items-center gap-1 text-xs text-surface-500">
                        <span>avg: {hotspot.avgRate}%</span>
                        {hotspot.trend === 'worsening' ? (
                          <TrendingUp className="h-3 w-3 text-error-500" />
                        ) : hotspot.trend === 'improving' ? (
                          <TrendingDown className="h-3 w-3 text-success-500" />
                        ) : (
                          <Activity className="h-3 w-3 text-surface-400" />
                        )}
                      </div>
                    </div>
                  </div>
                  <div className="mt-3 flex items-center justify-between text-sm">
                    <span className="text-surface-500">{hotspot.claimsCount} claims impacted</span>
                    <Button variant="ghost" size="sm" className="gap-1">
                      View Details
                      <ArrowRight className="h-3 w-3" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>

        {/* Detail Panel */}
        <div className="lg:col-span-1">
          {selectedHotspot ? (
            <Card className="sticky top-20">
              <CardHeader className="flex flex-row items-start justify-between pb-3">
                <CardTitle className="text-base">{selectedHotspot.name}</CardTitle>
                <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => setSelectedHotspot(null)}>
                  <X className="h-4 w-4" />
                </Button>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <p className="text-xs text-surface-500">Primary Issue</p>
                  <p className="text-sm font-medium text-surface-900 dark:text-white">
                    {selectedHotspot.primaryIssue}
                  </p>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-xs text-surface-500">Claims Rate</p>
                    <p className={cn(
                      'text-lg font-bold',
                      selectedHotspot.claimsRate > selectedHotspot.avgRate * 1.5 ? 'text-error-500' : 'text-warning-500'
                    )}>
                      {selectedHotspot.claimsRate}%
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-surface-500">Avg Rate</p>
                    <p className="text-lg font-bold text-surface-900 dark:text-white">
                      {selectedHotspot.avgRate}%
                    </p>
                  </div>
                </div>
                <div>
                  <p className="text-xs text-surface-500 mb-2">Trend</p>
                  <Badge 
                    variant={
                      selectedHotspot.trend === 'worsening' ? 'error' :
                      selectedHotspot.trend === 'improving' ? 'success' :
                      'warning'
                    }
                    className="capitalize"
                  >
                    {selectedHotspot.trend}
                  </Badge>
                </div>
                
                <div className="border-t border-surface-200 pt-4 dark:border-surface-700">
                  <p className="text-xs text-surface-500 mb-2">Impacted Claims</p>
                  <div className="space-y-2 max-h-48 overflow-y-auto scrollbar-thin">
                    {getImpactedClaims(selectedHotspot).slice(0, 5).map((claim) => (
                      <Link
                        key={claim.id}
                        to={`/app/admin/claims/${claim.id}`}
                        className="block rounded-lg bg-surface-50 p-2 text-sm hover:bg-surface-100 dark:bg-surface-800 dark:hover:bg-surface-700"
                      >
                        <div className="flex items-center justify-between">
                          <span className="font-medium">#{claim.id.split('-')[1]}</span>
                          <span className="text-surface-500">{formatCurrency(claim.claimValue)}</span>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>

                <Button className="w-full" size="sm">
                  Create Action
                </Button>
              </CardContent>
            </Card>
          ) : (
            <Card className="sticky top-20">
              <CardContent className="flex flex-col items-center justify-center py-12 text-center">
                <Target className="h-12 w-12 text-surface-300" />
                <p className="mt-4 font-medium text-surface-900 dark:text-white">Select a Hotspot</p>
                <p className="text-sm text-surface-500">Click on a hotspot to see details</p>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  )
}

