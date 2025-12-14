import { Link } from 'react-router-dom'
import { useAuth } from '@/contexts/AuthContext'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { StatusPill } from '@/components/StatusPill'
import { Image } from '@/components/ui/image'
import { getShipmentsByCustomer, shipments } from '@/mock-data/shipments'
import { getClaimsByCustomer } from '@/mock-data/claims'
import { formatDate, formatTimeAgo, formatCurrency } from '@/lib/utils'
import { Package, FileText, AlertTriangle, ArrowRight, Bell, ChevronRight } from 'lucide-react'

export function CustomerHome() {
  const { user } = useAuth()
  
  // Get customer's data
  const customerShipments = user ? getShipmentsByCustomer(user.id) : shipments.slice(0, 6)
  const customerClaims = user ? getClaimsByCustomer(user.id) : []
  
  // Find proactive alert
  const proactiveShipment = customerShipments.find(s => s.hasProactiveAlert)
  const proactiveClaim = customerClaims.find(c => c.createdBy === 'system')

  // Sort shipments: in-transit first, then by date
  const sortedShipments = [...customerShipments].sort((a, b) => {
    if (a.status !== 'delivered' && b.status === 'delivered') return -1
    if (a.status === 'delivered' && b.status !== 'delivered') return 1
    return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  })

  return (
    <div className="space-y-6">
      {/* Welcome header */}
      <div>
        <h1 className="text-2xl font-bold text-surface-900 dark:text-white">
          Welcome back, {user?.name?.split(' ')[0] || 'Customer'}
        </h1>
        <p className="mt-1 text-surface-500">
          Here's what's happening with your shipments and claims
        </p>
      </div>

      {/* Proactive Alert Banner */}
      {(proactiveShipment || proactiveClaim) && (
        <Card className="border-warning-500/50 bg-gradient-to-r from-warning-500/10 to-warning-500/5">
          <CardContent className="flex flex-col sm:flex-row items-start sm:items-center gap-4 p-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-warning-500/20 flex-shrink-0">
              <Bell className="h-6 w-6 text-warning-600" />
            </div>
            <div className="flex-1">
              <h3 className="font-semibold text-surface-900 dark:text-white">
                We noticed an issue with your shipment
              </h3>
              <p className="text-sm text-surface-600 dark:text-surface-400">
                {proactiveShipment?.proactiveAlertReason || 'No scan updates in 24 hours'}
              </p>
            </div>
            <Link to={proactiveShipment ? `/app/customer/shipments/${proactiveShipment.id}` : '/app/customer/shipments'}>
              <Button variant="outline" className="gap-2 whitespace-nowrap">
                Review Case
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </CardContent>
        </Card>
      )}

      <div className="grid gap-6 lg:grid-cols-2">
        {/* My Orders Preview */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="flex items-center gap-2">
              <Package className="h-5 w-5 text-primary-500" />
              My Shipments
            </CardTitle>
            <Link to="/app/customer/shipments">
              <Button variant="ghost" size="sm" className="gap-1">
                View All
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </CardHeader>
          <CardContent className="space-y-4">
            {sortedShipments.slice(0, 4).map((shipment) => (
              <Link
                key={shipment.id}
                to={`/app/customer/shipments/${shipment.id}`}
                className="block rounded-xl border border-surface-200 p-3 transition-all hover:border-primary-500/50 hover:shadow-md dark:border-surface-700"
              >
                <div className="flex gap-3">
                  {/* Product thumbnail */}
                  <div className="h-16 w-16 rounded-lg overflow-hidden bg-surface-100 dark:bg-surface-800 flex-shrink-0">
                    <Image
                      src={shipment.items[0]?.image}
                      alt={shipment.items[0]?.name || 'Product'}
                      className="h-full w-full object-cover"
                      fallbackText={shipment.items[0]?.name?.substring(0, 2).toUpperCase() || 'PK'}
                    />
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <p className="font-medium text-surface-900 dark:text-white truncate">
                          {shipment.items[0]?.name || 'Package'}
                        </p>
                        {shipment.items.length > 1 && (
                          <p className="text-xs text-surface-500">
                            +{shipment.items.length - 1} more item{shipment.items.length > 2 ? 's' : ''}
                          </p>
                        )}
                      </div>
                      <StatusPill status={shipment.status} size="sm" />
                    </div>
                    <p className="mt-1 text-sm text-surface-500">
                      {shipment.status === 'delivered' 
                        ? `Delivered ${formatDate(shipment.actualDelivery!)}`
                        : `Expected ${formatDate(shipment.estimatedDelivery)}`
                      }
                    </p>
                    {shipment.hasProactiveAlert && (
                      <div className="mt-1 flex items-center gap-1 text-xs text-warning-600 dark:text-warning-400">
                        <AlertTriangle className="h-3 w-3" />
                        Action may be needed
                      </div>
                    )}
                  </div>
                  
                  <ChevronRight className="h-5 w-5 text-surface-400 flex-shrink-0 self-center" />
                </div>
              </Link>
            ))}
          </CardContent>
        </Card>

        {/* My Claims Preview */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="flex items-center gap-2">
              <FileText className="h-5 w-5 text-primary-500" />
              My Claims
            </CardTitle>
            <Link to="/app/customer/claims">
              <Button variant="ghost" size="sm" className="gap-1">
                View All
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </CardHeader>
          <CardContent>
            {customerClaims.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-8 text-center">
                <div className="rounded-full bg-success-500/10 p-3">
                  <FileText className="h-6 w-6 text-success-500" />
                </div>
                <p className="mt-3 text-sm font-medium text-surface-900 dark:text-white">All good!</p>
                <p className="text-xs text-surface-500">No active claims</p>
              </div>
            ) : (
              <div className="space-y-3">
                {customerClaims.slice(0, 4).map((claim) => {
                  // Find the shipment for this claim to get product info
                  const claimShipment = customerShipments.find(s => s.id === claim.shipmentId)
                  
                  return (
                    <Link
                      key={claim.id}
                      to={`/app/customer/claims/${claim.id}`}
                      className="block rounded-xl border border-surface-200 p-3 transition-all hover:border-primary-500/50 hover:shadow-md dark:border-surface-700"
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          {claimShipment && (
                            <div className="h-10 w-10 rounded-lg overflow-hidden bg-surface-100 dark:bg-surface-800 flex-shrink-0">
                              <Image
                                src={claimShipment.items[0]?.image}
                                alt=""
                                className="h-full w-full object-cover"
                              />
                            </div>
                          )}
                          <div>
                            <div className="flex items-center gap-2">
                              <span className="font-medium text-surface-900 dark:text-white">
                                Claim #{claim.id.split('-')[1]}
                              </span>
                              <Badge variant="secondary" className="capitalize text-xs">
                                {claim.type.replace('_', ' ')}
                              </Badge>
                              {claim.createdBy === 'system' && (
                                <Badge variant="info" className="text-xs">
                                  Proactive
                                </Badge>
                              )}
                            </div>
                            <p className="text-sm text-surface-500">
                              Updated {formatTimeAgo(claim.updatedAt)}
                            </p>
                          </div>
                        </div>
                        <StatusPill status={claim.status} size="sm" />
                      </div>
                    </Link>
                  )
                })}
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Quick Help Section */}
      <Card className="bg-surface-50 dark:bg-surface-800/50">
        <CardContent className="p-6">
          <h3 className="font-semibold text-surface-900 dark:text-white mb-4">
            Need help with an order?
          </h3>
          <div className="grid gap-3 sm:grid-cols-3">
            <Link to="/app/customer/shipments" className="block">
              <div className="rounded-lg border border-surface-200 dark:border-surface-700 p-4 text-center transition-all hover:border-primary-500/50 hover:shadow-md bg-white dark:bg-surface-800">
                <Package className="h-6 w-6 text-primary-500 mx-auto mb-2" />
                <p className="font-medium text-surface-900 dark:text-white text-sm">Track Order</p>
                <p className="text-xs text-surface-500 mt-1">View delivery status</p>
              </div>
            </Link>
            <Link to="/app/customer/shipments" className="block">
              <div className="rounded-lg border border-surface-200 dark:border-surface-700 p-4 text-center transition-all hover:border-primary-500/50 hover:shadow-md bg-white dark:bg-surface-800">
                <AlertTriangle className="h-6 w-6 text-warning-500 mx-auto mb-2" />
                <p className="font-medium text-surface-900 dark:text-white text-sm">Report Issue</p>
                <p className="text-xs text-surface-500 mt-1">Damaged or missing?</p>
              </div>
            </Link>
            <Link to="/app/customer/claims" className="block">
              <div className="rounded-lg border border-surface-200 dark:border-surface-700 p-4 text-center transition-all hover:border-primary-500/50 hover:shadow-md bg-white dark:bg-surface-800">
                <FileText className="h-6 w-6 text-info-500 mx-auto mb-2" />
                <p className="font-medium text-surface-900 dark:text-white text-sm">View Claims</p>
                <p className="text-xs text-surface-500 mt-1">Check claim status</p>
              </div>
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
