import { Navigate, useLocation } from 'react-router-dom'
import { useAuth } from '@/contexts/AuthContext'
import { UserRole } from '@/types'

interface ProtectedRouteProps {
  children: React.ReactNode
  allowedRoles?: UserRole[]
}

export function ProtectedRoute({ children, allowedRoles }: ProtectedRouteProps) {
  const { user, isAuthenticated } = useAuth()
  const location = useLocation()

  if (!isAuthenticated) {
    return <Navigate to="/login" state={{ from: location }} replace />
  }

  if (allowedRoles && user && !allowedRoles.includes(user.role)) {
    // Redirect to the correct portal based on role
    const redirectPath = 
      user.role === 'CUSTOMER' ? '/app/customer' :
      user.role === 'SHIPPER' ? '/app/shipper' :
      '/app/admin'
    return <Navigate to={redirectPath} replace />
  }

  return <>{children}</>
}

