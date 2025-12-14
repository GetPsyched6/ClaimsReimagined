import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { KPICard } from '@/components/KPICard'
import { USMap } from '@/components/USMap'
import { analyticsData } from '@/mock-data/analytics'
import { hubs, routes, drivers, porchPiracyZones, shipperRisks, Hub } from '@/mock-data/geography'
import { claims } from '@/mock-data/claims'
import { TrendingUp, TrendingDown, Clock, FileText, BarChart3, MapPin, Package, Truck, User, Home, AlertTriangle, ExternalLink } from 'lucide-react'
import { 
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, 
  PieChart, Pie, Cell, Legend, AreaChart, Area
} from 'recharts'
import { cn } from '@/lib/utils'
import { formatCurrency } from '@/lib/utils'

const COLORS = ['#00c5ff', '#ff7f5f', '#10b981', '#f59e0b', '#8b5cf6', '#ec4899']

export function AdminAnalytics() {
  const [selectedHub, setSelectedHub] = useState<string | null>(null)
  const [activeTab, setActiveTab] = useState('warehouses')

  // Filter data based on selected hub
  const filteredClaims = selectedHub 
    ? claims.filter(c => {
        const hub = hubs.find(h => h.id === selectedHub)
        return hub && c.shipperName
      })
    : claims

  const getSeverityBadge = (value: number, avg: number) => {
    const ratio = value / avg
    if (ratio >= 1.5) return <Badge variant="error">High</Badge>
    if (ratio >= 1.1) return <Badge variant="warning">Med</Badge>
    return <Badge variant="success">Low</Badge>
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-surface-900 dark:text-white">Operations Analytics</h1>
        <p className="mt-1 text-surface-500">Monitor claims performance, identify hotspots, and track trends</p>
      </div>

      {/* KPI Row */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <KPICard
          title="Claims per 10k Shipments"
          value={analyticsData.claimsPer10kShipments}
          icon={FileText}
          trend="down"
          trendValue="8%"
          trendPositive={true}
        />
        <KPICard
          title="Avg Cycle Time"
          value={`${analyticsData.avgCycleTimeDays} days`}
          icon={Clock}
          trend="down"
          trendValue="0.5 days"
          trendPositive={true}
        />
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
          icon={TrendingDown}
          trend="down"
          trendValue="0.4%"
          trendPositive={true}
        />
      </div>

      {/* US Map Section */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <MapPin className="h-5 w-5 text-primary-500" />
            Network Overview
            {selectedHub && (
              <Badge variant="secondary" className="ml-2">
                Filtered: {hubs.find(h => h.id === selectedHub)?.name}
              </Badge>
            )}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <USMap 
            onHubSelect={(hub) => setSelectedHub(hub?.id || null)}
            selectedHub={selectedHub}
          />
        </CardContent>
      </Card>

      {/* Drilldown Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid w-full grid-cols-5 lg:w-auto lg:inline-grid">
          <TabsTrigger value="warehouses" className="gap-2">
            <Package className="h-4 w-4" />
            Warehouses
          </TabsTrigger>
          <TabsTrigger value="routes" className="gap-2">
            <Truck className="h-4 w-4" />
            Routes
          </TabsTrigger>
          <TabsTrigger value="drivers" className="gap-2">
            <User className="h-4 w-4" />
            Drivers
          </TabsTrigger>
          <TabsTrigger value="shippers" className="gap-2">
            <AlertTriangle className="h-4 w-4" />
            Shippers
          </TabsTrigger>
          <TabsTrigger value="porch" className="gap-2">
            <Home className="h-4 w-4" />
            Porch Piracy
          </TabsTrigger>
        </TabsList>

        {/* Warehouses Tab */}
        <TabsContent value="warehouses" className="mt-6">
          <div className="grid gap-6 lg:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Hub Claims Rate</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-72">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={hubs.slice(0, 6)} layout="vertical" margin={{ left: 10, right: 20 }}>
                      <XAxis type="number" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#9ca3af' }} />
                      <YAxis type="category" dataKey="name" width={100} axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#9ca3af' }} />
                      <Tooltip
                        contentStyle={{
                          backgroundColor: '#111827',
                          border: 'none',
                          borderRadius: '8px',
                          color: 'white'
                        }}
                        formatter={(value) => [`${value}%`, 'Claims Rate']}
                      />
                      <Bar dataKey="claimsRate" fill="#00c5ff" radius={[0, 4, 4, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Hotspot Details</CardTitle>
              </CardHeader>
              <CardContent>
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-surface-200 dark:border-surface-700">
                      <th className="pb-3 text-left text-sm font-medium text-surface-500">Hub</th>
                      <th className="pb-3 text-right text-sm font-medium text-surface-500">Claims</th>
                      <th className="pb-3 text-right text-sm font-medium text-surface-500">Rate</th>
                      <th className="pb-3 text-right text-sm font-medium text-surface-500">Risk</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-surface-100 dark:divide-surface-800">
                    {hubs.slice(0, 5).map((hub) => (
                      <tr key={hub.id} className="hover:bg-surface-50 dark:hover:bg-surface-800/50">
                        <td className="py-3 font-medium text-surface-900 dark:text-white">{hub.name}</td>
                        <td className="py-3 text-right text-surface-600 dark:text-surface-400">{hub.claimsCount}</td>
                        <td className="py-3 text-right text-surface-600 dark:text-surface-400">{hub.claimsRate}%</td>
                        <td className="py-3 text-right">{getSeverityBadge(hub.claimsRate, hub.avgRate)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </CardContent>
            </Card>

            {/* Impacted Claims */}
            <Card className="lg:col-span-2">
              <CardHeader>
                <CardTitle>Recent Claims from Top Hub</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid gap-3 md:grid-cols-3">
                  {claims.slice(0, 6).map((claim) => (
                    <Link 
                      key={claim.id} 
                      to={`/app/admin/claims/${claim.id}`}
                      className="p-3 rounded-lg border border-surface-200 dark:border-surface-700 hover:border-primary-500/50 transition-colors"
                    >
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-mono text-sm text-surface-900 dark:text-white">
                          #{claim.id.split('-')[1]}
                        </span>
                        <Badge variant="secondary" className="capitalize text-xs">
                          {claim.type.replace('_', ' ')}
                        </Badge>
                      </div>
                      <p className="text-sm text-surface-500 truncate">{claim.shipperName}</p>
                      <p className="text-xs text-surface-400">{formatCurrency(claim.claimValue)}</p>
                    </Link>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Routes Tab */}
        <TabsContent value="routes" className="mt-6">
          <div className="grid gap-6 lg:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Route Claims Rate</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-72">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={routes} margin={{ left: 0, right: 10, top: 10, bottom: 20 }}>
                      <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: '#9ca3af' }} />
                      <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#9ca3af' }} width={40} />
                      <Tooltip
                        contentStyle={{
                          backgroundColor: '#111827',
                          border: 'none',
                          borderRadius: '8px',
                          color: 'white'
                        }}
                        formatter={(value) => [`${value}%`, 'Claims Rate']}
                      />
                      <Bar dataKey="claimsRate" fill="#ff7f5f" radius={[4, 4, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Route Details</CardTitle>
              </CardHeader>
              <CardContent>
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-surface-200 dark:border-surface-700">
                      <th className="pb-3 text-left text-sm font-medium text-surface-500">Route</th>
                      <th className="pb-3 text-right text-sm font-medium text-surface-500">Claims</th>
                      <th className="pb-3 text-right text-sm font-medium text-surface-500">Rate</th>
                      <th className="pb-3 text-right text-sm font-medium text-surface-500">Risk</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-surface-100 dark:divide-surface-800">
                    {routes.map((route) => (
                      <tr key={route.id} className="hover:bg-surface-50 dark:hover:bg-surface-800/50">
                        <td className="py-3 font-medium text-surface-900 dark:text-white">{route.name}</td>
                        <td className="py-3 text-right text-surface-600 dark:text-surface-400">{route.claimsCount}</td>
                        <td className="py-3 text-right text-surface-600 dark:text-surface-400">{route.claimsRate}%</td>
                        <td className="py-3 text-right">{getSeverityBadge(route.claimsRate, route.avgRate)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Drivers Tab */}
        <TabsContent value="drivers" className="mt-6">
          <div className="grid gap-6 lg:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Driver Performance</CardTitle>
              </CardHeader>
              <CardContent>
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-surface-200 dark:border-surface-700">
                      <th className="pb-3 text-left text-sm font-medium text-surface-500">Driver</th>
                      <th className="pb-3 text-left text-sm font-medium text-surface-500">Hub</th>
                      <th className="pb-3 text-right text-sm font-medium text-surface-500">Deliveries</th>
                      <th className="pb-3 text-right text-sm font-medium text-surface-500">Claims Rate</th>
                      <th className="pb-3 text-right text-sm font-medium text-surface-500">Risk</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-surface-100 dark:divide-surface-800">
                    {drivers.map((driver) => (
                      <tr key={driver.id} className="hover:bg-surface-50 dark:hover:bg-surface-800/50">
                        <td className="py-3 font-medium text-surface-900 dark:text-white">{driver.name}</td>
                        <td className="py-3 text-surface-600 dark:text-surface-400">{driver.locale}</td>
                        <td className="py-3 text-right text-surface-600 dark:text-surface-400">{driver.deliveryCount.toLocaleString()}</td>
                        <td className="py-3 text-right text-surface-600 dark:text-surface-400">{driver.claimsRate}%</td>
                        <td className="py-3 text-right">{getSeverityBadge(driver.claimsRate, driver.avgRate)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Driver Issues</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {drivers.filter(d => d.primaryIssue).map((driver) => (
                    <div key={driver.id} className="p-3 rounded-lg bg-warning-500/10 border border-warning-500/20">
                      <div className="flex items-center justify-between mb-1">
                        <span className="font-medium text-surface-900 dark:text-white">{driver.name}</span>
                        <Badge variant="warning">Attention</Badge>
                      </div>
                      <p className="text-sm text-surface-600 dark:text-surface-400">{driver.primaryIssue}</p>
                    </div>
                  ))}
                  {drivers.filter(d => !d.primaryIssue).length === drivers.length && (
                    <p className="text-center text-surface-500 py-8">No driver issues flagged</p>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Shippers Tab */}
        <TabsContent value="shippers" className="mt-6">
          <div className="grid gap-6 lg:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Shipper Packaging Risk</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-72">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={shipperRisks} layout="vertical" margin={{ left: 10, right: 20 }}>
                      <XAxis type="number" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#9ca3af' }} />
                      <YAxis type="category" dataKey="name" width={120} axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: '#9ca3af' }} />
                      <Tooltip
                        contentStyle={{
                          backgroundColor: '#111827',
                          border: 'none',
                          borderRadius: '8px',
                          color: 'white'
                        }}
                        formatter={(value) => [`${value}%`, 'Packaging Flag Rate']}
                      />
                      <Bar dataKey="packagingFlagRate" fill="#f59e0b" radius={[0, 4, 4, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Packaging Issues by Shipper</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {shipperRisks.filter(s => s.packagingIssues.length > 0).map((shipper) => (
                    <div key={shipper.id} className="p-3 rounded-lg border border-surface-200 dark:border-surface-700">
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-medium text-surface-900 dark:text-white">{shipper.name}</span>
                        <Badge variant={shipper.packagingFlagRate > shipper.avgRate ? 'error' : 'secondary'}>
                          {shipper.packagingFlagRate}%
                        </Badge>
                      </div>
                      <ul className="space-y-1">
                        {shipper.packagingIssues.map((issue, idx) => (
                          <li key={idx} className="text-sm text-surface-500 flex items-center gap-2">
                            <span className="h-1.5 w-1.5 rounded-full bg-warning-500" />
                            {issue}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Porch Piracy Tab */}
        <TabsContent value="porch" className="mt-6">
          <div className="grid gap-6 lg:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Regional Risk Levels</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {porchPiracyZones.map((zone) => (
                    <div 
                      key={zone.id}
                      className={cn(
                        "p-4 rounded-lg border",
                        zone.riskLevel === 'high' ? "bg-error-500/10 border-error-500/30" :
                        zone.riskLevel === 'medium' ? "bg-warning-500/10 border-warning-500/30" :
                        "bg-success-500/10 border-success-500/30"
                      )}
                    >
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-medium text-surface-900 dark:text-white">{zone.region}</span>
                        <Badge variant={zone.riskLevel === 'high' ? 'error' : zone.riskLevel === 'medium' ? 'warning' : 'success'}>
                          {zone.riskLevel.toUpperCase()}
                        </Badge>
                      </div>
                      <div className="grid grid-cols-2 gap-4 text-sm">
                        <div>
                          <span className="text-surface-500">Incident Rate</span>
                          <p className="font-semibold text-surface-900 dark:text-white">{zone.incidentRate}%</p>
                        </div>
                        <div>
                          <span className="text-surface-500">vs Average</span>
                          <p className={cn(
                            "font-semibold",
                            zone.incidentRate > zone.avgRate ? "text-error-500" : "text-success-500"
                          )}>
                            {zone.incidentRate > zone.avgRate ? '+' : ''}{((zone.incidentRate / zone.avgRate - 1) * 100).toFixed(0)}%
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Recommendations</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="p-4 rounded-lg bg-primary-500/10 border border-primary-500/20">
                    <h4 className="font-medium text-surface-900 dark:text-white mb-2">High-Risk Zones</h4>
                    <ul className="space-y-2 text-sm text-surface-600 dark:text-surface-400">
                      <li className="flex items-center gap-2">
                        <span className="h-1.5 w-1.5 rounded-full bg-primary-500" />
                        Require signature confirmation for orders over $100
                      </li>
                      <li className="flex items-center gap-2">
                        <span className="h-1.5 w-1.5 rounded-full bg-primary-500" />
                        Offer secure pickup locations as alternative
                      </li>
                      <li className="flex items-center gap-2">
                        <span className="h-1.5 w-1.5 rounded-full bg-primary-500" />
                        Enable real-time delivery notifications
                      </li>
                    </ul>
                  </div>
                  <div className="p-4 rounded-lg bg-surface-50 dark:bg-surface-800">
                    <h4 className="font-medium text-surface-900 dark:text-white mb-2">Claims Impact</h4>
                    <p className="text-sm text-surface-500">
                      High-risk porch piracy zones account for approximately <span className="font-semibold text-surface-900 dark:text-white">23%</span> of non-receipt claims.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>

      {/* Charts Section */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Claims Over Time */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BarChart3 className="h-5 w-5 text-primary-500" />
              Claims Over Time
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-72">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={analyticsData.claimsByMonth} margin={{ left: 0, right: 10, top: 10, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorCount" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#00c5ff" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#00c5ff" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#9ca3af' }} />
                  <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#9ca3af' }} width={40} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#111827',
                      border: 'none',
                      borderRadius: '8px',
                      color: 'white'
                    }}
                    formatter={(value, name) => [value, name === 'count' ? 'Claims' : 'Value']}
                  />
                  <Area 
                    type="monotone" 
                    dataKey="count" 
                    stroke="#00c5ff" 
                    strokeWidth={2}
                    fillOpacity={1} 
                    fill="url(#colorCount)" 
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Claims by Type */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Package className="h-5 w-5 text-primary-500" />
              Claims by Type
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-72">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart margin={{ top: 10, right: 10, bottom: 10, left: 10 }}>
                  <Pie
                    data={analyticsData.claimsByType}
                    cx="50%"
                    cy="45%"
                    innerRadius={50}
                    outerRadius={80}
                    paddingAngle={2}
                    dataKey="count"
                    nameKey="type"
                  >
                    {analyticsData.claimsByType.map((_, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#111827',
                      border: 'none',
                      borderRadius: '8px',
                      color: 'white'
                    }}
                  />
                  <Legend wrapperStyle={{ fontSize: '12px' }} />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
