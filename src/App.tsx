import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider } from '@/contexts/AuthContext'
import { ThemeProvider } from '@/contexts/ThemeContext'
import { ProtectedRoute } from '@/components/ProtectedRoute'
import { PublicLayout } from '@/layouts/PublicLayout'
import { PortalLayout } from '@/layouts/PortalLayout'

// Public pages
import { HomePage } from '@/pages/public/HomePage'
import { DocsPage } from '@/pages/public/DocsPage'
import { LoginPage } from '@/pages/public/LoginPage'

// Customer pages
import { CustomerHome } from '@/pages/customer/CustomerHome'
import { CustomerShipments } from '@/pages/customer/CustomerShipments'
import { CustomerShipmentDetail } from '@/pages/customer/CustomerShipmentDetail'
import { CustomerFileClaim } from '@/pages/customer/CustomerFileClaim'
import { CustomerClaims } from '@/pages/customer/CustomerClaims'
import { CustomerClaimDetail } from '@/pages/customer/CustomerClaimDetail'

// Shipper pages
import { ShipperOverview } from '@/pages/shipper/ShipperOverview'
import { ShipperClaims } from '@/pages/shipper/ShipperClaims'
import { ShipperClaimDetail } from '@/pages/shipper/ShipperClaimDetail'
import { ShipperInsights } from '@/pages/shipper/ShipperInsights'
import { ShipperPackaging } from '@/pages/shipper/ShipperPackaging'

// Admin pages
import { AdminQueue } from '@/pages/admin/AdminQueue'
import { AdminClaimWorkspace } from '@/pages/admin/AdminClaimWorkspace'
import { AdminAnalytics } from '@/pages/admin/AdminAnalytics'
import { AdminEvolution } from '@/pages/admin/AdminEvolution'
import { AdminHotspots } from '@/pages/admin/AdminHotspots'
import { AdminCaseReview } from '@/pages/admin/AdminCaseReview'
import { AdminActions } from '@/pages/admin/AdminActions'
import { AdminPolicyHub } from '@/pages/admin/AdminPolicyHub'

function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <BrowserRouter>
          <Routes>
            {/* Public routes */}
            <Route element={<PublicLayout />}>
              <Route path="/" element={<HomePage />} />
              <Route path="/docs" element={<DocsPage />} />
              <Route path="/login" element={<LoginPage />} />
            </Route>

            {/* Customer Portal */}
            <Route
              path="/app/customer"
              element={
                <ProtectedRoute allowedRoles={['CUSTOMER']}>
                  <PortalLayout />
                </ProtectedRoute>
              }
            >
              <Route index element={<CustomerHome />} />
              <Route path="shipments" element={<CustomerShipments />} />
              <Route path="shipments/:shipmentId" element={<CustomerShipmentDetail />} />
              <Route path="shipments/:shipmentId/file-claim" element={<CustomerFileClaim />} />
              <Route path="claims" element={<CustomerClaims />} />
              <Route path="claims/:claimId" element={<CustomerClaimDetail />} />
            </Route>

            {/* Shipper Portal */}
            <Route
              path="/app/shipper"
              element={
                <ProtectedRoute allowedRoles={['SHIPPER']}>
                  <PortalLayout />
                </ProtectedRoute>
              }
            >
              <Route index element={<ShipperOverview />} />
              <Route path="claims" element={<ShipperClaims />} />
              <Route path="claims/:claimId" element={<ShipperClaimDetail />} />
              <Route path="insights" element={<ShipperInsights />} />
              <Route path="packaging" element={<ShipperPackaging />} />
            </Route>

            {/* Admin Portal */}
            <Route
              path="/app/admin"
              element={
                <ProtectedRoute allowedRoles={['ADMIN']}>
                  <PortalLayout />
                </ProtectedRoute>
              }
            >
              <Route index element={<AdminQueue />} />
              <Route path="claims/:claimId" element={<AdminClaimWorkspace />} />
              <Route path="analytics" element={<AdminAnalytics />} />
              <Route path="policies" element={<AdminPolicyHub />} />
              <Route path="evolution" element={<AdminEvolution />} />
              <Route path="evolution/hotspots" element={<AdminHotspots />} />
              <Route path="evolution/case-review" element={<AdminCaseReview />} />
              <Route path="evolution/actions" element={<AdminActions />} />
            </Route>

            {/* Redirect /app to login */}
            <Route path="/app" element={<Navigate to="/login" replace />} />

            {/* Catch all - redirect to home */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </BrowserRouter>
      </AuthProvider>
    </ThemeProvider>
  )
}

export default App
