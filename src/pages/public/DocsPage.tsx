import { Link } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { ArrowLeft, Users, Shield, Database, Zap, FileText, Package } from 'lucide-react'

export function DocsPage() {
  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="mx-auto max-w-4xl px-6">
        <Link to="/" className="inline-flex items-center gap-2 text-sm text-surface-500 hover:text-surface-900 dark:hover:text-white mb-8">
          <ArrowLeft className="h-4 w-4" />
          Back to Home
        </Link>

        <h1 className="text-4xl font-bold text-surface-900 dark:text-white">
          Documentation
        </h1>
        <p className="mt-4 text-lg text-surface-600 dark:text-surface-400">
          Everything you need to know about this demo application
        </p>

        {/* Demo Overview */}
        <Card className="mt-12">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Zap className="h-5 w-5 text-primary-500" />
              About This Demo
            </CardTitle>
          </CardHeader>
          <CardContent className="prose dark:prose-invert max-w-none">
            <p>
              This is a <strong>demo-only prototype</strong> of ClaimsIQ, a "Claims-as-a-Service" platform designed for courier companies. 
              The application showcases the art of the possible for modern claims management.
            </p>
            <div className="mt-4 p-4 rounded-lg bg-warning-500/10 border border-warning-500/20">
              <p className="text-sm text-warning-700 dark:text-warning-400 m-0">
                ⚠️ <strong>Important:</strong> There is NO backend, NO real ML, NO real policy system, and NO real tracking integrations. 
                Everything is mocked, faked, or randomized to make the demo feel real.
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Roles */}
        <Card className="mt-8">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Users className="h-5 w-5 text-primary-500" />
              Demo Roles
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-surface-600 dark:text-surface-400 mb-6">
              The demo includes three distinct user roles, each with their own portal:
            </p>
            <div className="space-y-4">
              <div className="p-4 rounded-lg bg-surface-50 dark:bg-surface-800">
                <h4 className="font-semibold text-surface-900 dark:text-white">🧑‍💼 Customer (customer@demo.com)</h4>
                <p className="text-sm text-surface-600 dark:text-surface-400 mt-1">
                  End consumers who receive packages. Can view shipments, file claims, and track claim status. 
                  Sees limited, public-safe information only.
                </p>
              </div>
              <div className="p-4 rounded-lg bg-surface-50 dark:bg-surface-800">
                <h4 className="font-semibold text-surface-900 dark:text-white">📦 Shipper (shipper@demo.com)</h4>
                <p className="text-sm text-surface-600 dark:text-surface-400 mt-1">
                  B2B partners who ship products. Can view claims against their shipments, provide documentation, 
                  access insights, and receive packaging feedback.
                </p>
              </div>
              <div className="p-4 rounded-lg bg-surface-50 dark:bg-surface-800">
                <h4 className="font-semibold text-surface-900 dark:text-white">🔧 Admin/Adjuster (admin@demo.com)</h4>
                <p className="text-sm text-surface-600 dark:text-surface-400 mt-1">
                  Claims team members who process and investigate claims. Full access to all data, 
                  decision support tools, and the Evolution Engine.
                </p>
              </div>
            </div>
            <p className="mt-4 text-sm text-surface-500">
              All accounts use password: <code className="px-2 py-0.5 rounded bg-surface-100 dark:bg-surface-700">demo123</code>
            </p>
          </CardContent>
        </Card>

        {/* Mock Data */}
        <Card className="mt-8">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Database className="h-5 w-5 text-primary-500" />
              Mock Data
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-surface-600 dark:text-surface-400 mb-4">
              The demo is populated with realistic mock data:
            </p>
            <ul className="space-y-2 text-sm text-surface-600 dark:text-surface-400">
              <li>• <strong>45+ shipments</strong> with various statuses (on time, delayed, delivered, exception)</li>
              <li>• <strong>25+ claims</strong> across all stages of the claim lifecycle</li>
              <li>• <strong>6 proactive system-created claims</strong> demonstrating anomaly detection</li>
              <li>• <strong>5 shippers</strong> with different claim patterns and packaging scores</li>
              <li>• <strong>3 warehouses/hubs</strong> and <strong>4 routes</strong> with seeded problem patterns</li>
              <li>• <strong>Pre-aggregated analytics</strong> for dashboards and insights</li>
            </ul>
            <div className="mt-6 p-4 rounded-lg bg-info-500/10 border border-info-500/20">
              <p className="text-sm text-info-700 dark:text-info-400">
                💡 <strong>Seeded Patterns:</strong> The data includes intentional patterns for the Evolution Engine:
                <br />
                - Denver Hub has higher damage rates
                <br />
                - ATL → BOS route has more lost claims
                <br />
                - AutoParts Express has frequent packaging-related flags
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Fake Integrations */}
        <Card className="mt-8">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Package className="h-5 w-5 text-primary-500" />
              Fake Integrations
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-surface-600 dark:text-surface-400 mb-4">
              The demo simulates various integrations that would exist in a real product:
            </p>
            <ul className="space-y-3 text-sm text-surface-600 dark:text-surface-400">
              <li className="flex items-start gap-2">
                <span className="font-medium text-surface-900 dark:text-white">🔍 AI Damage Analysis:</span>
                <span>Randomly selects from a list of damage causes with randomized confidence scores. 
                The "Reroll" button lets you see different results for demo purposes.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="font-medium text-surface-900 dark:text-white">📊 Tracking Data:</span>
                <span>Scan histories are generated based on shipment status. No real carrier integration.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="font-medium text-surface-900 dark:text-white">💳 Payouts:</span>
                <span>Approval and payout actions update local state only. No payment processing.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="font-medium text-surface-900 dark:text-white">📧 Notifications:</span>
                <span>No emails are sent. Status changes are reflected in the UI immediately.</span>
              </li>
            </ul>
          </CardContent>
        </Card>

        {/* Demo Story */}
        <Card className="mt-8">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <FileText className="h-5 w-5 text-primary-500" />
              Demo Story
            </CardTitle>
          </CardHeader>
          <CardContent className="prose dark:prose-invert max-w-none">
            <p>
              To get the most out of this demo, try following this narrative:
            </p>
            <ol className="mt-4">
              <li>
                <strong>Start as Customer:</strong> Login as customer@demo.com. Notice the proactive alert on the homepage. 
                View your shipments and file a claim on one that has an issue.
              </li>
              <li>
                <strong>Switch to Shipper:</strong> Login as shipper@demo.com. Review claims against your shipments, 
                check the insights dashboard, and see packaging feedback for improvement.
              </li>
              <li>
                <strong>Experience Admin:</strong> Login as admin@demo.com. Process claims through the queue, 
                use the Claim Workspace with its decision support tools, and explore the Evolution Engine 
                to see how claims feed operational improvements.
              </li>
            </ol>
            <p className="mt-4">
              The demo showcases the full claims lifecycle from customer-centric filing to operational learning.
            </p>
          </CardContent>
        </Card>

        {/* Technical Notes */}
        <Card className="mt-8">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Shield className="h-5 w-5 text-primary-500" />
              Technical Notes
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2 text-sm text-surface-600 dark:text-surface-400">
              <li>• Built with React + TypeScript + Vite</li>
              <li>• Styled with Tailwind CSS 4 + custom design system</li>
              <li>• UI components inspired by shadcn/ui patterns</li>
              <li>• Charts powered by Recharts</li>
              <li>• Routing via React Router v6</li>
              <li>• Auth persisted to localStorage (survives refresh)</li>
              <li>• All state is client-side only</li>
              <li>• No external API calls or backend required</li>
            </ul>
          </CardContent>
        </Card>

        <div className="mt-12 text-center">
          <Link to="/login">
            <Button size="lg">
              Try the Demo Now
            </Button>
          </Link>
        </div>
      </div>
    </div>
  )
}

