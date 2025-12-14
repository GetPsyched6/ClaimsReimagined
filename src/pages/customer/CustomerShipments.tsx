import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '@/contexts/AuthContext'
import { Card, CardContent } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { StatusPill } from '@/components/StatusPill'
import { Image } from '@/components/ui/image'
import { getShipmentsByCustomer, shipments as allShipments } from '@/mock-data/shipments'
import { formatDate, formatCurrency } from '@/lib/utils'
import { Search, Package, ChevronRight, AlertTriangle } from 'lucide-react'
import { cn } from '@/lib/utils'

export function CustomerShipments() {
  const { user } = useAuth()
  const [searchQuery, setSearchQuery] = useState('')
  const [statusFilter, setStatusFilter] = useState<string>('all')

  // Get customer's shipments
  const customerShipments = user ? getShipmentsByCustomer(user.id) : allShipments.slice(0, 6)
  
  // Filter by search and status
  const filteredShipments = customerShipments.filter(s => {
    const matchesSearch = searchQuery === '' || 
      s.orderNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.trackingNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.items.some(item => item.name.toLowerCase().includes(searchQuery.toLowerCase()))
    
    const matchesStatus = statusFilter === 'all' || s.status === statusFilter
    
    return matchesSearch && matchesStatus
  })

  const statusOptions = [
    { value: 'all', label: 'All Orders' },
    { value: 'on_time', label: 'In Transit' },
    { value: 'delivered', label: 'Delivered' },
    { value: 'delayed', label: 'Delayed' },
    { value: 'exception', label: 'Exception' },
  ]

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-surface-900 dark:text-white">My Orders</h1>
        <p className="mt-1 text-surface-500">Track your orders and manage deliveries</p>
      </div>

      {/* Filters */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-surface-400" />
          <Input
            type="search"
            placeholder="Search orders, products, or tracking numbers..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>
        <div className="flex gap-2 overflow-x-auto pb-1">
          {statusOptions.map((option) => (
            <button
              key={option.value}
              onClick={() => setStatusFilter(option.value)}
              className={cn(
                "px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors",
                statusFilter === option.value
                  ? "bg-primary-500 text-white"
                  : "bg-surface-100 text-surface-600 hover:bg-surface-200 dark:bg-surface-800 dark:text-surface-400 dark:hover:bg-surface-700"
              )}
            >
              {option.label}
            </button>
          ))}
        </div>
      </div>

      {/* Orders List */}
      <div className="space-y-4">
        {filteredShipments.map((shipment) => (
          <Link key={shipment.id} to={`/app/customer/shipments/${shipment.id}`} className="block">
            <Card className="overflow-hidden transition-all hover:shadow-lg hover:border-primary-500/30">
              <CardContent className="p-0">
                {/* Order Header */}
                <div className="flex flex-wrap items-center justify-between gap-4 border-b border-surface-100 dark:border-surface-800 px-4 py-3 bg-surface-50 dark:bg-surface-800/50">
                  <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm">
                    <div>
                      <span className="text-surface-500">Order placed</span>
                      <p className="font-medium text-surface-900 dark:text-white">{formatDate(shipment.orderDate)}</p>
                    </div>
                    <div>
                      <span className="text-surface-500">Total</span>
                      <p className="font-medium text-surface-900 dark:text-white">{formatCurrency(shipment.totalAmount)}</p>
                    </div>
                    <div>
                      <span className="text-surface-500">Ship to</span>
                      <p className="font-medium text-surface-900 dark:text-white">{shipment.deliveryAddress.name}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="text-right">
                      <p className="text-xs text-surface-500">Order #{shipment.orderNumber}</p>
                    </div>
                    <StatusPill status={shipment.status} size="sm" />
                    {shipment.hasProactiveAlert && (
                      <Badge variant="warning" className="gap-1">
                        <AlertTriangle className="h-3 w-3" />
                        Alert
                      </Badge>
                    )}
                  </div>
                </div>

                {/* Products */}
                <div className="p-4">
                  <div className="flex gap-4">
                    {/* Product Images */}
                    <div className="flex -space-x-2">
                      {shipment.items.slice(0, 3).map((item, idx) => (
                        <div 
                          key={item.id}
                          className="h-20 w-20 rounded-lg overflow-hidden border-2 border-white dark:border-surface-900 bg-surface-100 dark:bg-surface-800"
                          style={{ zIndex: 3 - idx }}
                        >
                          <Image
                            src={item.image}
                            alt={item.name}
                            className="h-full w-full object-cover"
                            fallbackText={item.name.substring(0, 2).toUpperCase()}
                          />
                        </div>
                      ))}
                      {shipment.items.length > 3 && (
                        <div className="h-20 w-20 rounded-lg border-2 border-white dark:border-surface-900 bg-surface-200 dark:bg-surface-700 flex items-center justify-center">
                          <span className="text-sm font-medium text-surface-600 dark:text-surface-300">
                            +{shipment.items.length - 3}
                          </span>
                        </div>
                      )}
                    </div>

                    {/* Product Details */}
                    <div className="flex-1 min-w-0">
                      <div className="space-y-1">
                        {shipment.items.slice(0, 2).map((item) => (
                          <p key={item.id} className="text-surface-900 dark:text-white truncate">
                            <span className="font-medium">{item.name}</span>
                            {item.quantity > 1 && (
                              <span className="text-surface-500"> × {item.quantity}</span>
                            )}
                          </p>
                        ))}
                        {shipment.items.length > 2 && (
                          <p className="text-sm text-surface-500">
                            and {shipment.items.length - 2} more item{shipment.items.length > 3 ? 's' : ''}
                          </p>
                        )}
                      </div>
                      <p className="mt-2 text-sm text-surface-500">
                        {shipment.status === 'delivered' 
                          ? `Delivered ${formatDate(shipment.actualDelivery!)}`
                          : `Expected ${formatDate(shipment.estimatedDelivery)}`
                        }
                      </p>
                      <p className="text-xs text-surface-400 mt-1">
                        Tracking: {shipment.trackingNumber}
                      </p>
                    </div>

                    {/* Arrow */}
                    <div className="flex items-center">
                      <ChevronRight className="h-5 w-5 text-surface-400" />
                    </div>
                  </div>

                  {/* Proactive Alert */}
                  {shipment.hasProactiveAlert && (
                    <div className="mt-4 flex items-center gap-2 rounded-lg bg-warning-500/10 p-3">
                      <AlertTriangle className="h-4 w-4 text-warning-500 flex-shrink-0" />
                      <p className="text-sm text-warning-700 dark:text-warning-400">
                        {shipment.proactiveAlertReason}
                      </p>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>

      {filteredShipments.length === 0 && (
        <div className="flex flex-col items-center justify-center py-12 text-center">
          <Package className="h-12 w-12 text-surface-300" />
          <p className="mt-4 text-lg font-medium text-surface-900 dark:text-white">No orders found</p>
          <p className="text-surface-500">
            {searchQuery || statusFilter !== 'all' 
              ? 'Try adjusting your filters' 
              : 'Your orders will appear here'}
          </p>
        </div>
      )}
    </div>
  )
}
