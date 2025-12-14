import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { shipperInsights } from '@/mock-data/analytics'
import { TrendingUp, TrendingDown, Minus, Lightbulb, BarChart3, MapPin, Package } from 'lucide-react'
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts'

const COLORS = ['#00c5ff', '#ff7f5f', '#10b981', '#f59e0b', '#8b5cf6']

// Custom tooltip for pie chart
const CustomPieTooltip = ({ active, payload }: { active?: boolean; payload?: Array<{ payload: { name: string; value: number }; value: number }> }) => {
  if (active && payload && payload.length) {
    const data = payload[0].payload
    const total = shipperInsights.claimReasons.reduce((sum, r) => sum + r.count, 0)
    const percent = ((data.value / total) * 100).toFixed(0)
    return (
      <div className="rounded-lg bg-surface-900 px-3 py-2 text-white shadow-lg">
        <p className="font-medium">{data.name}</p>
        <p className="text-sm text-surface-300">{data.value} claims ({percent}%)</p>
      </div>
    )
  }
  return null
}

export function ShipperInsights() {
  const claimReasonData = shipperInsights.claimReasons.map(r => ({
    name: r.reason,
    value: r.count
  }))

  const totalClaims = claimReasonData.reduce((sum, r) => sum + r.value, 0)

  const destinationData = shipperInsights.claimsByDestination.map(d => ({
    name: d.region,
    claims: d.count,
    rate: d.rate
  }))

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-surface-900 dark:text-white">Insights</h1>
        <p className="mt-1 text-surface-500">Analyze claim patterns and identify improvement opportunities</p>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Claim Reasons Chart - Vertical layout: chart on top, legend below */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BarChart3 className="h-5 w-5 text-primary-500" />
              Claim Reasons
            </CardTitle>
          </CardHeader>
          <CardContent>
            {/* Big Donut Chart */}
            <div className="relative mx-auto h-48 w-48">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={claimReasonData}
                    cx="50%"
                    cy="50%"
                    innerRadius={55}
                    outerRadius={85}
                    paddingAngle={2}
                    dataKey="value"
                  >
                    {claimReasonData.map((_, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip content={<CustomPieTooltip />} />
                </PieChart>
              </ResponsiveContainer>
              {/* Center label */}
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-3xl font-bold text-surface-900 dark:text-white">{totalClaims}</span>
                <span className="text-sm text-surface-500">Total</span>
              </div>
            </div>

            {/* Legend below chart */}
            <div className="mt-6 space-y-2">
              {shipperInsights.claimReasons.map((reason, index) => (
                <div key={reason.reason} className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-2">
                    <span
                      className="h-3 w-3 rounded-full flex-shrink-0"
                      style={{ backgroundColor: COLORS[index % COLORS.length] }}
                    />
                    <span className="text-surface-600 dark:text-surface-400">
                      {reason.reason}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="font-medium text-surface-900 dark:text-white">{reason.count}</span>
                    {reason.trend === 'up' ? (
                      <TrendingUp className="h-4 w-4 text-error-500" />
                    ) : reason.trend === 'down' ? (
                      <TrendingDown className="h-4 w-4 text-success-500" />
                    ) : (
                      <Minus className="h-4 w-4 text-surface-400" />
                    )}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Claims by Destination */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <MapPin className="h-5 w-5 text-primary-500" />
              Claims by Destination
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-56">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={destinationData} layout="vertical" margin={{ left: 10, right: 20 }}>
                  <XAxis type="number" tick={{ fontSize: 12, fill: '#9ca3af' }} axisLine={false} tickLine={false} />
                  <YAxis type="category" dataKey="name" width={90} tick={{ fontSize: 12, fill: '#9ca3af' }} axisLine={false} tickLine={false} />
                  <Tooltip 
                    formatter={(value, name) => [value, name === 'claims' ? 'Claims' : 'Rate']}
                    contentStyle={{
                      backgroundColor: '#111827',
                      border: 'none',
                      borderRadius: '8px',
                      color: 'white'
                    }}
                  />
                  <Bar dataKey="claims" fill="#00c5ff" radius={[0, 4, 4, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
            <div className="mt-4 grid grid-cols-2 gap-2 text-sm">
              {shipperInsights.claimsByDestination.map((dest) => (
                <div key={dest.region} className="flex items-center justify-between rounded-lg bg-surface-50 p-2 dark:bg-surface-800">
                  <span className="text-surface-600 dark:text-surface-400">{dest.region}</span>
                  <Badge variant="secondary">{dest.rate}%</Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Packaging-Related Flags */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Package className="h-5 w-5 text-primary-500" />
            Packaging-Related Flags
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {shipperInsights.packagingFeedback.map((feedback) => (
              <div key={feedback.claimId} className="rounded-lg border border-surface-200 p-4 dark:border-surface-700">
                <div className="flex items-center gap-2 mb-2">
                  <Badge variant="warning">Claim #{feedback.claimId.split('-')[1]}</Badge>
                </div>
                <p className="text-sm font-medium text-surface-900 dark:text-white mb-1">
                  {feedback.issue}
                </p>
                <p className="text-xs text-surface-500">
                  💡 {feedback.suggestion}
                </p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Recommendations */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Lightbulb className="h-5 w-5 text-warning-500" />
            Recommendations
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {shipperInsights.recommendations.map((rec) => (
              <div
                key={rec.id}
                className="group rounded-lg border border-surface-200 p-4 transition-all hover:border-primary-500/50 hover:shadow-md dark:border-surface-700"
              >
                <div className="flex items-start justify-between mb-2">
                  <h3 className="font-medium text-surface-900 dark:text-white">
                    {rec.title}
                  </h3>
                  <div className="flex gap-1">
                    <Badge 
                      variant={rec.impact === 'High' ? 'success' : rec.impact === 'Medium' ? 'warning' : 'secondary'}
                      className="text-xs"
                    >
                      {rec.impact}
                    </Badge>
                  </div>
                </div>
                <p className="text-sm text-surface-600 dark:text-surface-400">
                  {rec.description}
                </p>
                <div className="mt-3 flex items-center gap-2 text-xs text-surface-500">
                  <span>Effort: {rec.effort}</span>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

