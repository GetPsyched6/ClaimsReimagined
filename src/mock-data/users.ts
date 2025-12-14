import { User } from '@/types'

export const users: User[] = [
  {
    id: 'user-customer-1',
    email: 'customer@demo.com',
    name: 'Alex Chen',
    role: 'CUSTOMER',
    avatar: '/mock-images/avatars/customer.jpg'
  },
  {
    id: 'user-shipper-1',
    email: 'shipper@demo.com',
    name: 'Jordan Rivera',
    role: 'SHIPPER',
    avatar: '/mock-images/avatars/shipper.jpg',
    companyName: 'TechFlow Electronics'
  },
  {
    id: 'user-admin-1',
    email: 'admin@demo.com',
    name: 'Sam Mitchell',
    role: 'ADMIN',
    avatar: '/mock-images/avatars/admin.jpg'
  }
]

export const credentials: Record<string, { password: string; userId: string }> = {
  'customer@demo.com': { password: 'demo123', userId: 'user-customer-1' },
  'shipper@demo.com': { password: 'demo123', userId: 'user-shipper-1' },
  'admin@demo.com': { password: 'demo123', userId: 'user-admin-1' }
}

export function validateLogin(email: string, password: string): User | null {
  const cred = credentials[email.toLowerCase()]
  if (!cred || cred.password !== password) return null
  return users.find(u => u.id === cred.userId) || null
}

