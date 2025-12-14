import { Shipment, ShipmentStatus, OrderItem } from '@/types'

// Product catalog for realistic mock data
const productCatalog: Record<string, OrderItem[]> = {
  'TechFlow Electronics': [
    { id: 'prod-1', name: 'Wireless Noise-Canceling Headphones', description: 'Premium over-ear headphones with 40hr battery life', image: '/mock-images/products/headphones.jpg', quantity: 1, price: 299.99, category: 'Audio', sku: 'TF-WH-001' },
    { id: 'prod-2', name: 'USB-C Hub 7-in-1', description: 'Multi-port adapter with HDMI, USB 3.0, SD card reader', image: '/mock-images/products/usb-hub.jpg', quantity: 1, price: 49.99, category: 'Accessories', sku: 'TF-HUB-007' },
    { id: 'prod-3', name: 'Mechanical Keyboard RGB', description: 'Cherry MX switches, customizable backlighting', image: '/mock-images/products/keyboard.jpg', quantity: 1, price: 149.99, category: 'Peripherals', sku: 'TF-KB-RGB' },
    { id: 'prod-4', name: '27" 4K Monitor', description: 'IPS panel, 99% sRGB, USB-C power delivery', image: '/mock-images/products/monitor.jpg', quantity: 1, price: 449.99, category: 'Displays', sku: 'TF-MON-27' },
    { id: 'prod-5', name: 'Wireless Gaming Mouse', description: 'Lightweight, 25K DPI sensor, 70hr battery', image: '/mock-images/products/mouse.jpg', quantity: 1, price: 79.99, category: 'Peripherals', sku: 'TF-MS-WG' },
  ],
  'HomeGoods Direct': [
    { id: 'prod-6', name: 'Cast Iron Dutch Oven 6Qt', description: 'Enameled cast iron, oven safe to 500°F', image: '/mock-images/products/dutch-oven.jpg', quantity: 1, price: 89.99, category: 'Cookware', sku: 'HG-CI-006' },
    { id: 'prod-7', name: 'Egyptian Cotton Sheet Set', description: '1000 thread count, Queen size, Ivory', image: '/mock-images/products/sheets.jpg', quantity: 1, price: 129.99, category: 'Bedding', sku: 'HG-EC-Q-IV' },
    { id: 'prod-8', name: 'Ceramic Vase Set (3pc)', description: 'Modern minimalist design, matte white', image: '/mock-images/products/vases.jpg', quantity: 1, price: 64.99, category: 'Decor', sku: 'HG-VS-3PC' },
    { id: 'prod-9', name: 'Memory Foam Pillow 2-Pack', description: 'Cooling gel infused, adjustable loft', image: '/mock-images/products/pillows.jpg', quantity: 1, price: 79.99, category: 'Bedding', sku: 'HG-MF-2PK' },
  ],
  'Fashion Forward Co': [
    { id: 'prod-10', name: 'Leather Crossbody Bag', description: 'Genuine leather, adjustable strap, Black', image: '/mock-images/products/bag.jpg', quantity: 1, price: 159.99, category: 'Bags', sku: 'FF-CB-BLK' },
    { id: 'prod-11', name: 'Cashmere Blend Sweater', description: '70% cashmere, relaxed fit, Size M', image: '/mock-images/products/sweater.jpg', quantity: 1, price: 189.99, category: 'Clothing', sku: 'FF-CS-M' },
    { id: 'prod-12', name: 'Aviator Sunglasses', description: 'Polarized lenses, gold frame', image: '/mock-images/products/sunglasses.jpg', quantity: 1, price: 129.99, category: 'Accessories', sku: 'FF-AV-GLD' },
  ],
  'AutoParts Express': [
    { id: 'prod-13', name: 'Premium Brake Pad Set', description: 'Ceramic compound, low dust, fits 2018-2025 models', image: '/mock-images/products/brake-pads.jpg', quantity: 1, price: 89.99, category: 'Brakes', sku: 'AP-BP-CER' },
    { id: 'prod-14', name: 'LED Headlight Bulbs H11', description: '6000K white, 12000 lumens, pair', image: '/mock-images/products/headlights.jpg', quantity: 1, price: 59.99, category: 'Lighting', sku: 'AP-LED-H11' },
    { id: 'prod-15', name: 'All-Weather Floor Mats', description: 'Custom fit, heavy duty rubber, Black', image: '/mock-images/products/floor-mats.jpg', quantity: 1, price: 119.99, category: 'Interior', sku: 'AP-FM-AWB' },
  ],
  'Wellness Warehouse': [
    { id: 'prod-16', name: 'Yoga Mat Premium 6mm', description: 'Non-slip, eco-friendly TPE, Purple', image: '/mock-images/products/yoga-mat.jpg', quantity: 1, price: 49.99, category: 'Fitness', sku: 'WW-YM-6PR' },
    { id: 'prod-17', name: 'Resistance Band Set', description: '5 levels, includes door anchor & bag', image: '/mock-images/products/resistance-bands.jpg', quantity: 1, price: 34.99, category: 'Fitness', sku: 'WW-RB-5PC' },
    { id: 'prod-18', name: 'Essential Oil Diffuser', description: '400ml, 7 LED colors, auto shutoff', image: '/mock-images/products/diffuser.jpg', quantity: 1, price: 39.99, category: 'Wellness', sku: 'WW-EO-400' },
    { id: 'prod-19', name: 'Foam Roller 18"', description: 'High density EVA foam, textured surface', image: '/mock-images/products/foam-roller.jpg', quantity: 1, price: 29.99, category: 'Recovery', sku: 'WW-FR-18' },
  ],
}

const routes = ['LAX → NYC', 'CHI → MIA', 'SEA → DFW', 'ATL → BOS']
const hubs = ['Phoenix Hub', 'Denver Hub', 'Memphis Hub']

const customerAddresses = [
  { name: 'Alex Chen', street: '742 Evergreen Terrace', city: 'New York', state: 'NY', zip: '10001' },
  { name: 'Alex Chen', street: '742 Evergreen Terrace', city: 'Miami', state: 'FL', zip: '33101' },
  { name: 'Alex Chen', street: '742 Evergreen Terrace', city: 'Dallas', state: 'TX', zip: '75201' },
  { name: 'Alex Chen', street: '742 Evergreen Terrace', city: 'Boston', state: 'MA', zip: '02101' },
]

function generateScanHistory(status: ShipmentStatus, route: string, hub: string): Shipment['scanHistory'] {
  const [origin, dest] = route.split(' → ')
  const baseDate = new Date()
  baseDate.setDate(baseDate.getDate() - Math.floor(Math.random() * 5))
  
  const scans = [
    { timestamp: new Date(baseDate.getTime()).toISOString(), location: `${origin} Origin Facility`, status: 'Package received', hub: undefined },
    { timestamp: new Date(baseDate.getTime() + 3600000).toISOString(), location: `${origin} Sort Center`, status: 'In transit to hub', hub: undefined },
    { timestamp: new Date(baseDate.getTime() + 14400000).toISOString(), location: hub, status: 'Arrived at hub', hub: hub },
  ]

  if (status === 'delivered' || status === 'on_time') {
    scans.push(
      { timestamp: new Date(baseDate.getTime() + 28800000).toISOString(), location: hub, status: 'Departed hub', hub: hub },
      { timestamp: new Date(baseDate.getTime() + 43200000).toISOString(), location: `${dest} Distribution Center`, status: 'Out for delivery', hub: undefined }
    )
    if (status === 'delivered') {
      scans.push({ timestamp: new Date(baseDate.getTime() + 50400000).toISOString(), location: dest, status: 'Delivered', hub: undefined })
    }
  }

  if (status === 'exception') {
    scans.push({ timestamp: new Date(baseDate.getTime() + 28800000).toISOString(), location: hub, status: 'Exception - Package held for inspection', hub: hub })
  }

  return scans
}

function getRandomProducts(shipperName: string, count: number = 1): OrderItem[] {
  const products = productCatalog[shipperName] || productCatalog['TechFlow Electronics']
  const shuffled = [...products].sort(() => 0.5 - Math.random())
  return shuffled.slice(0, Math.min(count, shuffled.length)).map((p, idx) => ({
    ...p,
    id: `${p.id}-${Date.now()}-${idx}`,
    quantity: Math.random() > 0.7 ? 2 : 1
  }))
}

function calculateTotals(items: OrderItem[]) {
  const subtotal = items.reduce((sum, item) => sum + (item.price * item.quantity), 0)
  const shippingCost = subtotal > 100 ? 0 : 9.99 + Math.random() * 10
  return {
    subtotal: Math.round(subtotal * 100) / 100,
    shippingCost: Math.round(shippingCost * 100) / 100,
    totalAmount: Math.round((subtotal + shippingCost) * 100) / 100
  }
}

function generateOrderNumber(index: number): string {
  const prefix = '114'
  const random = Math.floor(Math.random() * 9000000) + 1000000
  return `${prefix}-${random}-${String(index).padStart(4, '0')}`
}

// Customer's specific shipments with realistic product data
const customerShipments: Partial<Shipment>[] = [
  {
    id: 'ship-001',
    trackingNumber: 'CRG7821456789',
    orderNumber: generateOrderNumber(1),
    origin: 'Los Angeles, CA',
    destination: 'New York, NY',
    status: 'delivered',
    shipperId: 'shipper-1',
    customerId: 'user-customer-1',
    shipperName: 'TechFlow Electronics',
    route: 'LAX → NYC',
    hub: 'Memphis Hub',
    items: [
      { id: 'order-1-item-1', name: 'Wireless Noise-Canceling Headphones', description: 'Premium over-ear headphones with 40hr battery life, Active Noise Cancellation, Hi-Res Audio certified', image: '/mock-images/products/headphones.jpg', quantity: 1, price: 299.99, category: 'Audio', sku: 'TF-WH-001' },
      { id: 'order-1-item-2', name: 'USB-C Hub 7-in-1', description: 'Multi-port adapter with HDMI 4K@60Hz, USB 3.0 x3, SD/MicroSD, USB-C PD 100W', image: '/mock-images/products/usb-hub.jpg', quantity: 1, price: 49.99, category: 'Accessories', sku: 'TF-HUB-007' },
    ],
    deliveryAddress: customerAddresses[0],
  },
  {
    id: 'ship-002',
    trackingNumber: 'CRG7821456790',
    orderNumber: generateOrderNumber(2),
    origin: 'Chicago, IL',
    destination: 'Miami, FL',
    status: 'on_time',
    shipperId: 'shipper-2',
    customerId: 'user-customer-1',
    shipperName: 'HomeGoods Direct',
    route: 'CHI → MIA',
    hub: 'Phoenix Hub',
    items: [
      { id: 'order-2-item-1', name: 'Cast Iron Dutch Oven 6Qt', description: 'Enameled cast iron in Flame Orange, oven safe to 500°F, dishwasher safe', image: '/mock-images/products/dutch-oven.jpg', quantity: 1, price: 89.99, category: 'Cookware', sku: 'HG-CI-006' },
    ],
    deliveryAddress: customerAddresses[1],
  },
  {
    id: 'ship-003',
    trackingNumber: 'CRG7821456791',
    orderNumber: generateOrderNumber(3),
    origin: 'Seattle, WA',
    destination: 'Dallas, TX',
    status: 'delayed',
    shipperId: 'shipper-1',
    customerId: 'user-customer-1',
    shipperName: 'TechFlow Electronics',
    route: 'SEA → DFW',
    hub: 'Denver Hub',
    hasProactiveAlert: true,
    proactiveAlertReason: 'No scan in 24 hours at Denver Hub',
    items: [
      { id: 'order-3-item-1', name: '27" 4K Monitor', description: 'IPS panel with 99% sRGB coverage, USB-C 65W power delivery, height adjustable stand', image: '/mock-images/products/monitor.jpg', quantity: 1, price: 449.99, category: 'Displays', sku: 'TF-MON-27' },
    ],
    deliveryAddress: customerAddresses[2],
  },
  {
    id: 'ship-004',
    trackingNumber: 'CRG7821456792',
    orderNumber: generateOrderNumber(4),
    origin: 'Atlanta, GA',
    destination: 'Boston, MA',
    status: 'exception',
    shipperId: 'shipper-4',
    customerId: 'user-customer-1',
    shipperName: 'AutoParts Express',
    route: 'ATL → BOS',
    hub: 'Memphis Hub',
    items: [
      { id: 'order-4-item-1', name: 'Premium Brake Pad Set', description: 'Ceramic compound for quiet operation, low dust formula, includes hardware kit', image: '/mock-images/products/brake-pads.jpg', quantity: 2, price: 89.99, category: 'Brakes', sku: 'AP-BP-CER' },
      { id: 'order-4-item-2', name: 'LED Headlight Bulbs H11', description: '6000K pure white, 12000 lumens per pair, plug & play installation', image: '/mock-images/products/headlights.jpg', quantity: 1, price: 59.99, category: 'Lighting', sku: 'AP-LED-H11' },
    ],
    deliveryAddress: customerAddresses[3],
  },
  {
    id: 'ship-005',
    trackingNumber: 'CRG7821456793',
    orderNumber: generateOrderNumber(5),
    origin: 'Los Angeles, CA',
    destination: 'New York, NY',
    status: 'on_time',
    shipperId: 'shipper-3',
    customerId: 'user-customer-1',
    shipperName: 'Fashion Forward Co',
    route: 'LAX → NYC',
    hub: 'Phoenix Hub',
    items: [
      { id: 'order-5-item-1', name: 'Leather Crossbody Bag', description: 'Genuine full-grain leather, adjustable strap, interior zip pocket, Black', image: '/mock-images/products/bag.jpg', quantity: 1, price: 159.99, category: 'Bags', sku: 'FF-CB-BLK' },
      { id: 'order-5-item-2', name: 'Aviator Sunglasses', description: 'Polarized lenses with UV400 protection, gold metal frame, includes case', image: '/mock-images/products/sunglasses.jpg', quantity: 1, price: 129.99, category: 'Accessories', sku: 'FF-AV-GLD' },
    ],
    deliveryAddress: customerAddresses[0],
  },
  {
    id: 'ship-006',
    trackingNumber: 'CRG7821456794',
    orderNumber: generateOrderNumber(6),
    origin: 'Seattle, WA',
    destination: 'Dallas, TX',
    status: 'delivered',
    shipperId: 'shipper-5',
    customerId: 'user-customer-1',
    shipperName: 'Wellness Warehouse',
    route: 'SEA → DFW',
    hub: 'Denver Hub',
    items: [
      { id: 'order-6-item-1', name: 'Yoga Mat Premium 6mm', description: 'Non-slip TPE material, eco-friendly, includes carrying strap, Purple', image: '/mock-images/products/yoga-mat.jpg', quantity: 1, price: 49.99, category: 'Fitness', sku: 'WW-YM-6PR' },
      { id: 'order-6-item-2', name: 'Resistance Band Set', description: '5 resistance levels (10-50lbs), includes door anchor, ankle straps, and carry bag', image: '/mock-images/products/resistance-bands.jpg', quantity: 1, price: 34.99, category: 'Fitness', sku: 'WW-RB-5PC' },
      { id: 'order-6-item-3', name: 'Foam Roller 18"', description: 'High density EVA foam, textured surface for deep tissue massage', image: '/mock-images/products/foam-roller.jpg', quantity: 1, price: 29.99, category: 'Recovery', sku: 'WW-FR-18' },
    ],
    deliveryAddress: customerAddresses[2],
  },
]

// Generate all shipments
function generateShipments(): Shipment[] {
  const statuses: ShipmentStatus[] = ['on_time', 'delayed', 'delivered', 'exception']
  const shipments: Shipment[] = []
  const shipperNames = ['TechFlow Electronics', 'HomeGoods Direct', 'Fashion Forward Co', 'AutoParts Express', 'Wellness Warehouse']
  
  // Add customer's specific shipments
  customerShipments.forEach((template, idx) => {
    const status = template.status!
    const route = template.route || routes[idx % routes.length]
    const hub = template.hub || hubs[idx % hubs.length]
    const orderDate = new Date()
    orderDate.setDate(orderDate.getDate() - (idx + 3))
    const createdDate = new Date(orderDate)
    createdDate.setDate(createdDate.getDate() + 1)
    
    const items = template.items || getRandomProducts(template.shipperName!, Math.floor(Math.random() * 3) + 1)
    const totals = calculateTotals(items)
    
    shipments.push({
      ...template as Shipment,
      weight: items.reduce((sum, item) => sum + item.quantity * 0.5, 0) + Math.random() * 2,
      dimensions: `${Math.floor(Math.random() * 10 + 8)}x${Math.floor(Math.random() * 8 + 6)}x${Math.floor(Math.random() * 6 + 4)}`,
      orderDate: orderDate.toISOString(),
      estimatedDelivery: new Date(Date.now() + (status === 'delivered' ? -86400000 : 86400000 * (2 + idx))).toISOString(),
      actualDelivery: status === 'delivered' ? new Date(Date.now() - 86400000).toISOString() : undefined,
      createdAt: createdDate.toISOString(),
      lastScanLocation: hub,
      lastScanTime: new Date(Date.now() - 3600000 * (idx + 1)).toISOString(),
      scanHistory: generateScanHistory(status, route, hub),
      items,
      ...totals,
    })
  })

  // Generate additional shipments for other customers/shippers
  for (let i = 7; i <= 45; i++) {
    const status = statuses[Math.floor(Math.random() * statuses.length)]
    const route = routes[Math.floor(Math.random() * routes.length)]
    const hub = hubs[Math.floor(Math.random() * hubs.length)]
    const shipperIndex = Math.floor(Math.random() * 5)
    const shipperId = `shipper-${shipperIndex + 1}`
    const shipperName = shipperNames[shipperIndex]
    const [origin, dest] = route.split(' → ')
    const originCities: Record<string, string> = { 'LAX': 'Los Angeles, CA', 'CHI': 'Chicago, IL', 'SEA': 'Seattle, WA', 'ATL': 'Atlanta, GA' }
    const destCities: Record<string, string> = { 'NYC': 'New York, NY', 'MIA': 'Miami, FL', 'DFW': 'Dallas, TX', 'BOS': 'Boston, MA' }
    
    const orderDate = new Date()
    orderDate.setDate(orderDate.getDate() - Math.floor(Math.random() * 30))
    const createdDate = new Date(orderDate)
    createdDate.setDate(createdDate.getDate() + 1)
    
    const items = getRandomProducts(shipperName, Math.floor(Math.random() * 3) + 1)
    const totals = calculateTotals(items)

    shipments.push({
      id: `ship-${String(i).padStart(3, '0')}`,
      trackingNumber: `CRG78214${56788 + i}`,
      orderNumber: generateOrderNumber(i),
      origin: originCities[origin] || 'Los Angeles, CA',
      destination: destCities[dest] || 'New York, NY',
      status,
      estimatedDelivery: new Date(Date.now() + (status === 'delivered' ? -86400000 * Math.random() * 5 : 86400000 * (1 + Math.random() * 5))).toISOString(),
      actualDelivery: status === 'delivered' ? new Date(Date.now() - 86400000 * Math.random() * 3).toISOString() : undefined,
      weight: items.reduce((sum, item) => sum + item.quantity * 0.5, 0) + Math.random() * 2,
      dimensions: `${Math.floor(Math.random() * 20 + 5)}x${Math.floor(Math.random() * 15 + 4)}x${Math.floor(Math.random() * 10 + 3)}`,
      shipperId,
      customerId: `customer-${Math.floor(Math.random() * 20) + 1}`,
      shipperName,
      orderDate: orderDate.toISOString(),
      createdAt: createdDate.toISOString(),
      lastScanLocation: hub,
      lastScanTime: new Date(Date.now() - 3600000 * Math.random() * 48).toISOString(),
      route,
      hub,
      hasProactiveAlert: Math.random() > 0.9,
      proactiveAlertReason: Math.random() > 0.5 ? 'No scan in 24 hours' : 'Temperature excursion detected',
      scanHistory: generateScanHistory(status, route, hub),
      items,
      ...totals,
      deliveryAddress: {
        name: `Customer ${i}`,
        street: `${Math.floor(Math.random() * 9000) + 1000} Main Street`,
        city: destCities[dest]?.split(',')[0] || 'New York',
        state: destCities[dest]?.split(', ')[1] || 'NY',
        zip: String(Math.floor(Math.random() * 90000) + 10000),
      },
    })
  }

  return shipments
}

export const shipments = generateShipments()

export function getShipmentsByCustomer(customerId: string): Shipment[] {
  return shipments.filter(s => s.customerId === customerId)
}

export function getShipmentsByShipper(shipperId: string): Shipment[] {
  return shipments.filter(s => s.shipperId === shipperId)
}

export function getShipmentById(id: string): Shipment | undefined {
  return shipments.find(s => s.id === id)
}

export function getShipmentByTracking(trackingNumber: string): Shipment | undefined {
  return shipments.find(s => s.trackingNumber === trackingNumber)
}
