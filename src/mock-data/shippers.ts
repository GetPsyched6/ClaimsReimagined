import { Shipper } from '@/types'

export const shippers: Shipper[] = [
  {
    id: 'shipper-1',
    name: 'TechFlow Electronics',
    contactEmail: 'shipping@techflow.com',
    tier: 'enterprise',
    claimsCount: 12,
    packagingScore: 72,
    avgResolutionDays: 4.2
  },
  {
    id: 'shipper-2',
    name: 'HomeGoods Direct',
    contactEmail: 'logistics@homegoods.com',
    tier: 'premium',
    claimsCount: 8,
    packagingScore: 85,
    avgResolutionDays: 3.8
  },
  {
    id: 'shipper-3',
    name: 'Fashion Forward Co',
    contactEmail: 'fulfillment@fashionforward.com',
    tier: 'standard',
    claimsCount: 5,
    packagingScore: 91,
    avgResolutionDays: 5.1
  },
  {
    id: 'shipper-4',
    name: 'AutoParts Express',
    contactEmail: 'shipping@autoparts.com',
    tier: 'premium',
    claimsCount: 15,
    packagingScore: 65,
    avgResolutionDays: 6.3
  },
  {
    id: 'shipper-5',
    name: 'Wellness Warehouse',
    contactEmail: 'orders@wellnesswarehouse.com',
    tier: 'enterprise',
    claimsCount: 3,
    packagingScore: 94,
    avgResolutionDays: 2.9
  }
]

