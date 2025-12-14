import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '@/contexts/AuthContext'
import { Input } from '@/components/ui/input'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { StatusPill } from '@/components/StatusPill'
import { Timeline } from '@/components/Timeline'
import { getClaimsByCustomer, claims as allClaims } from '@/mock-data/claims'
import { formatTimeAgo, formatCurrency } from '@/lib/utils'
import { Search, FileText, ArrowRight, Clock } from 'lucide-react'

export function CustomerClaims() {
  const { user } = useAuth()
  const [searchQuery, setSearchQuery] = useState('')

  // Get customer's claims
  const customerClaims = user ? getClaimsByCustomer(user.id) : allClaims.slice(0, 4)

  // Filter by search
  const filteredClaims = customerClaims.filter(c =>
    c.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
    c.trackingNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
    c.type.toLowerCase().includes(searchQuery.toLowerCase())
  )

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-surface-900 dark:text-white">My Claims</h1>
        <p className="mt-1 text-surface-500">Track the status of your claims and view updates</p>
      </div>

      {/* Search */}
      <div className="relative max-w-md">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-surface-400" />
        <Input
          type="search"
          placeholder="Search by claim ID, tracking number, or type..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="pl-10"
        />
      </div>

      {/* Claims List */}
      <div className="flex flex-col gap-4">
        {filteredClaims.map((claim) => (
          <Link key={claim.id} to={`/app/customer/claims/${claim.id}`} className="block">
            <Card className="overflow-hidden transition-all hover:shadow-md hover:border-primary-500/50">
              <CardContent className="p-0">
                <div className="flex flex-col md:flex-row md:items-center">
                  {/* Main info */}
                  <div className="flex-1 p-4">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-semibold text-surface-900 dark:text-white">
                        Claim #{claim.id.split('-')[1]}
                      </span>
                      <Badge variant="secondary" className="capitalize">
                        {claim.type.replace('_', ' ')}
                      </Badge>
                      {claim.createdBy === 'system' && (
                        <Badge variant="info">Proactive</Badge>
                      )}
                    </div>
                    <p className="mt-1 text-sm text-surface-500">
                      Tracking: {claim.trackingNumber}
                    </p>
                    <div className="mt-3 flex items-center gap-4 text-sm text-surface-500">
                      <div className="flex items-center gap-1">
                        <Clock className="h-4 w-4" />
                        Updated {formatTimeAgo(claim.updatedAt)}
                      </div>
                      <span>•</span>
                      <span>Value: {formatCurrency(claim.claimValue)}</span>
                    </div>
                  </div>

                  {/* Status and timeline preview */}
                  <div className="flex items-center gap-4 border-t border-surface-100 p-4 md:border-l md:border-t-0 dark:border-surface-800">
                    <div className="flex flex-col items-end gap-2">
                      <StatusPill status={claim.status} />
                      <div className="hidden sm:block">
                        <Timeline events={claim.timeline} currentStatus={claim.status} compact />
                      </div>
                    </div>
                    <ArrowRight className="h-5 w-5 text-surface-400" />
                  </div>
                </div>

                {/* Latest update preview */}
                {claim.publicUpdates.length > 0 && (
                  <div className="border-t border-surface-100 bg-surface-50 px-4 py-3 rounded-b-xl dark:border-surface-800 dark:bg-surface-800/50">
                    <p className="text-sm text-surface-600 dark:text-surface-400">
                      <span className="font-medium">Latest:</span> {claim.publicUpdates[claim.publicUpdates.length - 1].message}
                    </p>
                  </div>
                )}
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>

      {filteredClaims.length === 0 && (
        <div className="flex flex-col items-center justify-center py-12 text-center">
          <FileText className="h-12 w-12 text-surface-300" />
          <p className="mt-4 text-lg font-medium text-surface-900 dark:text-white">No claims found</p>
          <p className="text-surface-500">
            {searchQuery ? 'Try adjusting your search terms' : 'File a claim from the Shipments page'}
          </p>
        </div>
      )}
    </div>
  )
}

