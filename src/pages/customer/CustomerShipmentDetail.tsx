import { useState } from 'react'
import { Link, useParams, useNavigate } from 'react-router-dom'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { StatusPill } from '@/components/StatusPill'
import { Image } from '@/components/ui/image'
import { getShipmentById } from '@/mock-data/shipments'
import { claims } from '@/mock-data/claims'
import { formatDate, formatCurrency } from '@/lib/utils'
import { 
  ArrowLeft, Package, Truck, MapPin, Calendar, Clock, AlertTriangle,
  CheckCircle, Circle, ChevronRight, FileText, ShieldAlert
} from 'lucide-react'
import { cn } from '@/lib/utils'

export function CustomerShipmentDetail() {
  const { shipmentId } = useParams()
  const navigate = useNavigate()
  const shipment = getShipmentById(shipmentId || '')
  
  // Check if there's already a claim for this shipment
  const existingClaim = claims.find(c => c.shipmentId === shipmentId)

  if (!shipment) {
    return (
      <div className="flex flex-col items-center justify-center py-12 text-center">
        <Package className="h-12 w-12 text-surface-300" />
        <p className="mt-4 text-lg font-medium text-surface-900 dark:text-white">Order not found</p>
        <Link to="/app/customer/shipments">
          <Button variant="outline" className="mt-4">Back to Orders</Button>
        </Link>
      </div>
    )
  }

  const handleFileClaim = () => {
    // Navigate to a claim filing flow (we'll store shipmentId in state)
    navigate(`/app/customer/shipments/${shipmentId}/file-claim`)
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <Link 
            to="/app/customer/shipments" 
            className="inline-flex items-center gap-1 text-sm text-surface-500 hover:text-surface-900 dark:hover:text-white mb-2"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Orders
          </Link>
          <h1 className="text-2xl font-bold text-surface-900 dark:text-white">
            Order {shipment.orderNumber}
          </h1>
          <p className="mt-1 text-surface-500">
            Placed on {formatDate(shipment.orderDate)}
          </p>
        </div>
        <div className="flex items-center gap-3">
          <StatusPill status={shipment.status} size="lg" />
          {shipment.hasProactiveAlert && (
            <Badge variant="warning" className="gap-1">
              <AlertTriangle className="h-3 w-3" />
              Alert
            </Badge>
          )}
        </div>
      </div>

      {/* Proactive Alert Banner */}
      {shipment.hasProactiveAlert && (
        <Card className="border-warning-500/50 bg-warning-500/5">
          <CardContent className="flex items-center justify-between p-4">
            <div className="flex items-center gap-3">
              <div className="rounded-full bg-warning-500/20 p-2">
                <AlertTriangle className="h-5 w-5 text-warning-500" />
              </div>
              <div>
                <p className="font-medium text-surface-900 dark:text-white">
                  We noticed an issue with your shipment
                </p>
                <p className="text-sm text-surface-500">{shipment.proactiveAlertReason}</p>
              </div>
            </div>
            {!existingClaim && (
              <Button variant="outline" onClick={handleFileClaim}>
                Get Help
              </Button>
            )}
          </CardContent>
        </Card>
      )}

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Order Items - Main Column */}
        <div className="lg:col-span-2 space-y-6">
          {/* Products */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Package className="h-5 w-5 text-primary-500" />
                Items in This Order
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {shipment.items.map((item, index) => (
                <div 
                  key={item.id}
                  className={cn(
                    "flex gap-4 pb-4",
                    index < shipment.items.length - 1 && "border-b border-surface-100 dark:border-surface-800"
                  )}
                >
                  <div className="h-24 w-24 flex-shrink-0 rounded-lg overflow-hidden bg-surface-100 dark:bg-surface-800">
                    <Image
                      src={item.image}
                      alt={item.name}
                      className="h-full w-full object-cover"
                      fallbackText={item.name.substring(0, 2).toUpperCase()}
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-medium text-surface-900 dark:text-white">
                      {item.name}
                    </h3>
                    <p className="mt-1 text-sm text-surface-500 line-clamp-2">
                      {item.description}
                    </p>
                    <div className="mt-2 flex flex-wrap items-center gap-3 text-sm">
                      <span className="text-surface-500">Qty: {item.quantity}</span>
                      <span className="text-surface-500">SKU: {item.sku}</span>
                      <Badge variant="secondary" className="text-xs">{item.category}</Badge>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold text-surface-900 dark:text-white">
                      {formatCurrency(item.price * item.quantity)}
                    </p>
                    {item.quantity > 1 && (
                      <p className="text-xs text-surface-500">
                        {formatCurrency(item.price)} each
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Tracking History */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Truck className="h-5 w-5 text-primary-500" />
                Tracking History
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="relative">
                <div className="absolute left-[15px] top-2 bottom-2 w-0.5 bg-surface-200 dark:bg-surface-700" />
                <div className="space-y-4">
                  {shipment.scanHistory.slice().reverse().map((scan, index) => (
                    <div key={index} className="relative flex gap-4 pl-10">
                      <div className={cn(
                        "absolute left-0 top-0.5 h-8 w-8 rounded-full flex items-center justify-center",
                        index === 0 
                          ? "bg-primary-500 text-white" 
                          : "bg-surface-100 dark:bg-surface-800 text-surface-500"
                      )}>
                        {index === 0 ? (
                          <CheckCircle className="h-4 w-4" />
                        ) : (
                          <Circle className="h-3 w-3" />
                        )}
                      </div>
                      <div className="flex-1 pb-4">
                        <p className="font-medium text-surface-900 dark:text-white">
                          {scan.status}
                        </p>
                        <p className="text-sm text-surface-500">{scan.location}</p>
                        <p className="text-xs text-surface-400 mt-1">
                          {formatDate(scan.timestamp)}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Need Help - Prominent at top */}
          <Card className="border-primary-500/30 bg-gradient-to-br from-primary-500/5 to-transparent">
            <CardHeader className="pb-2">
              <CardTitle className="flex items-center gap-2">
                <ShieldAlert className="h-5 w-5 text-primary-500" />
                Need Help?
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <p className="text-sm text-surface-600 dark:text-surface-400">
                Something wrong with your order? We're here to help.
              </p>
              {existingClaim ? (
                <Link to={`/app/customer/claims/${existingClaim.id}`} className="block">
                  <Button variant="outline" className="w-full justify-between">
                    <span className="flex items-center gap-2">
                      <FileText className="h-4 w-4" />
                      View Existing Claim
                    </span>
                    <ChevronRight className="h-4 w-4" />
                  </Button>
                </Link>
              ) : (
                <Button 
                  className="w-full justify-between"
                  onClick={handleFileClaim}
                >
                  <span className="flex items-center gap-2">
                    <ShieldAlert className="h-4 w-4" />
                    Report an Issue
                  </span>
                  <ChevronRight className="h-4 w-4" />
                </Button>
              )}
            </CardContent>
          </Card>

          {/* Order Summary */}
          <Card>
            <CardHeader>
              <CardTitle>Order Summary</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex justify-between text-sm">
                <span className="text-surface-500">Subtotal</span>
                <span className="text-surface-900 dark:text-white">{formatCurrency(shipment.subtotal)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-surface-500">Shipping</span>
                <span className="text-surface-900 dark:text-white">
                  {shipment.shippingCost === 0 ? 'FREE' : formatCurrency(shipment.shippingCost)}
                </span>
              </div>
              <div className="border-t border-surface-200 dark:border-surface-700 pt-3 flex justify-between">
                <span className="font-medium text-surface-900 dark:text-white">Total</span>
                <span className="font-semibold text-surface-900 dark:text-white">
                  {formatCurrency(shipment.totalAmount)}
                </span>
              </div>
            </CardContent>
          </Card>

          {/* Shipping Info */}
          <Card>
            <CardHeader>
              <CardTitle>Shipping Details</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <p className="text-xs font-medium text-surface-500 uppercase tracking-wider mb-1">Delivery Address</p>
                <p className="text-sm text-surface-900 dark:text-white">{shipment.deliveryAddress.name}</p>
                <p className="text-sm text-surface-500">{shipment.deliveryAddress.street}</p>
                <p className="text-sm text-surface-500">
                  {shipment.deliveryAddress.city}, {shipment.deliveryAddress.state} {shipment.deliveryAddress.zip}
                </p>
              </div>
              <div>
                <p className="text-xs font-medium text-surface-500 uppercase tracking-wider mb-1">Tracking Number</p>
                <p className="text-sm font-mono text-surface-900 dark:text-white">{shipment.trackingNumber}</p>
              </div>
              <div>
                <p className="text-xs font-medium text-surface-500 uppercase tracking-wider mb-1">Shipped From</p>
                <p className="text-sm text-surface-900 dark:text-white">{shipment.shipperName}</p>
                <p className="text-sm text-surface-500">{shipment.origin}</p>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-xs font-medium text-surface-500 uppercase tracking-wider mb-1">Weight</p>
                  <p className="text-sm text-surface-900 dark:text-white">{shipment.weight.toFixed(1)} lbs</p>
                </div>
                <div>
                  <p className="text-xs font-medium text-surface-500 uppercase tracking-wider mb-1">Dimensions</p>
                  <p className="text-sm text-surface-900 dark:text-white">{shipment.dimensions}"</p>
                </div>
              </div>
              {shipment.estimatedDelivery && (
                <div>
                  <p className="text-xs font-medium text-surface-500 uppercase tracking-wider mb-1">
                    {shipment.status === 'delivered' ? 'Delivered On' : 'Expected Delivery'}
                  </p>
                  <p className="text-sm text-surface-900 dark:text-white">
                    {formatDate(shipment.actualDelivery || shipment.estimatedDelivery)}
                  </p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}

