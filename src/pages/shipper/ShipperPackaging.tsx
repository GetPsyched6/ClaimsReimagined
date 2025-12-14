import { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog'
import { shipperInsights } from '@/mock-data/analytics'
import { claims } from '@/mock-data/claims'
import { Package, BookOpen, AlertTriangle, CheckCircle, ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { formatDate } from '@/lib/utils'

export function ShipperPackaging() {
  const [guidelinesOpen, setGuidelinesOpen] = useState(false)

  const packagingClaims = claims.filter(c => c.packagingRelated).slice(0, 8)

  const packagingTags = [
    { tag: 'Insufficient cushioning', count: 8, severity: 'high' },
    { tag: 'Box too large', count: 5, severity: 'medium' },
    { tag: 'Label placement issues', count: 3, severity: 'low' },
    { tag: 'Fragile items not marked', count: 4, severity: 'medium' },
    { tag: 'Weak seam sealing', count: 2, severity: 'low' },
  ]

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-surface-900 dark:text-white">Packaging Feedback</h1>
          <p className="mt-1 text-surface-500">Improve packaging to reduce damage claims</p>
        </div>
        <Button className="gap-2" onClick={() => setGuidelinesOpen(true)}>
          <BookOpen className="h-4 w-4" />
          Packaging Guidelines
        </Button>
      </div>

      {/* Summary Stats */}
      <div className="grid gap-4 sm:grid-cols-3">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <div className="rounded-lg bg-warning-500/10 p-3">
                <AlertTriangle className="h-6 w-6 text-warning-500" />
              </div>
              <div>
                <p className="text-2xl font-bold text-surface-900 dark:text-white">
                  {packagingClaims.length}
                </p>
                <p className="text-sm text-surface-500">Packaging-related claims</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <div className="rounded-lg bg-primary-500/10 p-3">
                <Package className="h-6 w-6 text-primary-500" />
              </div>
              <div>
                <p className="text-2xl font-bold text-surface-900 dark:text-white">72%</p>
                <p className="text-sm text-surface-500">Packaging score</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <div className="rounded-lg bg-success-500/10 p-3">
                <CheckCircle className="h-6 w-6 text-success-500" />
              </div>
              <div>
                <p className="text-2xl font-bold text-surface-900 dark:text-white">3</p>
                <p className="text-sm text-surface-500">Improvements made</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Packaging Tags */}
      <Card>
        <CardHeader>
          <CardTitle>Common Packaging Issues</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {packagingTags.map((tag) => (
              <div
                key={tag.tag}
                className="flex items-center justify-between rounded-lg border border-surface-200 p-4 dark:border-surface-700"
              >
                <div className="flex items-center gap-3">
                  <div
                    className={`h-3 w-3 rounded-full ${
                      tag.severity === 'high'
                        ? 'bg-error-500'
                        : tag.severity === 'medium'
                        ? 'bg-warning-500'
                        : 'bg-info-500'
                    }`}
                  />
                  <span className="font-medium text-surface-900 dark:text-white">{tag.tag}</span>
                </div>
                <div className="flex items-center gap-3">
                  <Badge variant="secondary">{tag.count} claims</Badge>
                  <Badge
                    variant={
                      tag.severity === 'high'
                        ? 'error'
                        : tag.severity === 'medium'
                        ? 'warning'
                        : 'info'
                    }
                    className="capitalize"
                  >
                    {tag.severity} priority
                  </Badge>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Affected Claims */}
      <Card>
        <CardHeader>
          <CardTitle>Affected Claims</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-surface-200 dark:border-surface-700">
                  <th className="pb-3 text-left text-sm font-medium text-surface-500">Claim</th>
                  <th className="pb-3 text-left text-sm font-medium text-surface-500">Issue</th>
                  <th className="pb-3 text-left text-sm font-medium text-surface-500">Date</th>
                  <th className="pb-3 text-right text-sm font-medium text-surface-500">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-surface-100 dark:divide-surface-800">
                {packagingClaims.map((claim) => (
                  <tr key={claim.id}>
                    <td className="py-3">
                      <span className="font-medium text-surface-900 dark:text-white">
                        #{claim.id.split('-')[1]}
                      </span>
                      <p className="text-xs text-surface-500">{claim.trackingNumber}</p>
                    </td>
                    <td className="py-3">
                      <Badge variant="warning">Packaging Issue</Badge>
                    </td>
                    <td className="py-3 text-sm text-surface-500">
                      {formatDate(claim.createdAt)}
                    </td>
                    <td className="py-3 text-right">
                      <Link to={`/app/shipper/claims/${claim.id}`}>
                        <Button variant="ghost" size="sm" className="gap-1">
                          View
                          <ArrowRight className="h-4 w-4" />
                        </Button>
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      {/* Guidelines Modal */}
      <Dialog open={guidelinesOpen} onOpenChange={setGuidelinesOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Packaging Guidelines</DialogTitle>
            <DialogDescription>
              Follow these best practices to reduce damage claims
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-6 mt-4">
            <div className="space-y-3">
              <h4 className="font-semibold text-surface-900 dark:text-white">📦 Box Selection</h4>
              <ul className="space-y-2 text-sm text-surface-600 dark:text-surface-400">
                <li>• Use 32 ECT or higher cardboard for items over 5 lbs</li>
                <li>• Choose box size that allows 2" of padding on all sides</li>
                <li>• Avoid reusing damaged or weakened boxes</li>
              </ul>
            </div>
            <div className="space-y-3">
              <h4 className="font-semibold text-surface-900 dark:text-white">🧱 Cushioning</h4>
              <ul className="space-y-2 text-sm text-surface-600 dark:text-surface-400">
                <li>• Use minimum 2" of foam or bubble wrap for fragile items</li>
                <li>• Fill all void space to prevent movement</li>
                <li>• Wrap items individually before placing in box</li>
              </ul>
            </div>
            <div className="space-y-3">
              <h4 className="font-semibold text-surface-900 dark:text-white">📋 Sealing & Labeling</h4>
              <ul className="space-y-2 text-sm text-surface-600 dark:text-surface-400">
                <li>• Apply H-tape pattern on all seams</li>
                <li>• Use weather-resistant labels</li>
                <li>• Apply FRAGILE stickers when applicable</li>
              </ul>
            </div>
            <div className="space-y-3">
              <h4 className="font-semibold text-surface-900 dark:text-white">⚠️ Special Items</h4>
              <ul className="space-y-2 text-sm text-surface-600 dark:text-surface-400">
                <li>• Electronics: Use anti-static bags + foam inserts</li>
                <li>• Liquids: Double-bag and seal with tape</li>
                <li>• Heavy items: Reinforce bottom with extra tape</li>
              </ul>
            </div>
          </div>
          <Button className="mt-4 w-full" onClick={() => setGuidelinesOpen(false)}>
            Got it
          </Button>
        </DialogContent>
      </Dialog>
    </div>
  )
}

