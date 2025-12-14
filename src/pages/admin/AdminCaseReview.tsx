import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { getRecentlyClosed, claims } from '@/mock-data/claims'
import { formatDate, formatCurrency } from '@/lib/utils'
import { Activity, Check, Plus, ArrowRight } from 'lucide-react'
import { cn } from '@/lib/utils'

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

export function AdminCaseReview() {
  const closedClaims = getRecentlyClosed()
  const [taggedClaims, setTaggedClaims] = useState<Record<string, string[]>>({})

  const handleToggleTag = (claimId: string, tag: string) => {
    const current = taggedClaims[claimId] || []
    if (current.includes(tag)) {
      setTaggedClaims({
        ...taggedClaims,
        [claimId]: current.filter(t => t !== tag)
      })
    } else {
      setTaggedClaims({
        ...taggedClaims,
        [claimId]: [...current, tag]
      })
    }
  }

  const [createdActions, setCreatedActions] = useState<Record<string, boolean>>({})

  const handleCreateAction = (claimId: string) => {
    const tags = taggedClaims[claimId] || []
    if (tags.length === 0) {
      return
    }
    setCreatedActions(prev => ({ ...prev, [claimId]: true }))
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-surface-900 dark:text-white">Case-to-Cause Review</h1>
        <p className="mt-1 text-surface-500">
          Tag root causes on recently closed claims to feed the Evolution Engine
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Activity className="h-5 w-5 text-primary-500" />
            Recently Closed Claims
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-surface-200 dark:border-surface-700">
                  <th className="pb-3 text-left text-sm font-medium text-surface-500">Claim</th>
                  <th className="pb-3 text-left text-sm font-medium text-surface-500">Type</th>
                  <th className="pb-3 text-left text-sm font-medium text-surface-500">Value</th>
                  <th className="pb-3 text-left text-sm font-medium text-surface-500">Closed</th>
                  <th className="pb-3 text-left text-sm font-medium text-surface-500">Root Cause Tags</th>
                  <th className="pb-3 text-right text-sm font-medium text-surface-500">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-surface-100 dark:divide-surface-800">
                {closedClaims.map((claim) => {
                  const existingTags = claim.rootCauseTags || []
                  const selectedTags = taggedClaims[claim.id] || existingTags
                  
                  return (
                    <tr key={claim.id}>
                      <td className="py-4">
                        <Link to={`/app/admin/claims/${claim.id}`} className="font-medium text-primary-500 hover:underline">
                          #{claim.id.split('-')[1]}
                        </Link>
                        <p className="text-xs text-surface-500">{claim.trackingNumber}</p>
                      </td>
                      <td className="py-4">
                        <Badge variant="secondary" className="capitalize">
                          {claim.type.replace('_', ' ')}
                        </Badge>
                      </td>
                      <td className="py-4 text-surface-900 dark:text-white">
                        {formatCurrency(claim.approvedAmount || claim.claimValue)}
                      </td>
                      <td className="py-4 text-sm text-surface-500">
                        {formatDate(claim.updatedAt)}
                      </td>
                      <td className="py-4">
                        <div className="flex flex-wrap gap-1 max-w-md">
                          {rootCauseTags.slice(0, 6).map((tag) => (
                            <Badge
                              key={tag}
                              variant={selectedTags.includes(tag) ? 'default' : 'secondary'}
                              className={cn(
                                'cursor-pointer capitalize text-xs transition-all',
                                selectedTags.includes(tag) && 'bg-primary-500'
                              )}
                              onClick={() => handleToggleTag(claim.id, tag)}
                            >
                              {selectedTags.includes(tag) && <Check className="h-3 w-3 mr-1" />}
                              {tag.replace('_', ' ')}
                            </Badge>
                          ))}
                        </div>
                      </td>
                      <td className="py-4 text-right">
                        <Button
                          variant="outline"
                          size="sm"
                          className="gap-1"
                          onClick={() => handleCreateAction(claim.id)}
                        >
                          <Plus className="h-3 w-3" />
                          Create Action
                        </Button>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      {/* All Available Tags */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Available Root Cause Tags</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-2">
            {rootCauseTags.map((tag) => (
              <Badge key={tag} variant="secondary" className="capitalize">
                {tag.replace('_', ' ')}
              </Badge>
            ))}
          </div>
          <p className="mt-4 text-sm text-surface-500">
            Click on tags in the table above to assign them to claims. This data feeds into 
            the Evolution Engine to identify patterns and drive improvements.
          </p>
        </CardContent>
      </Card>
    </div>
  )
}

