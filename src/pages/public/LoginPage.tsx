import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { useAuth } from '@/contexts/AuthContext'
import { ArrowLeft, Loader2 } from 'lucide-react'
import { cn } from '@/lib/utils'

const demoAccounts = [
  { email: 'customer@demo.com', role: 'Customer', color: 'bg-blue-500' },
  { email: 'shipper@demo.com', role: 'Shipper', color: 'bg-purple-500' },
  { email: 'admin@demo.com', role: 'Admin', color: 'bg-amber-500' },
]

export function LoginPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const { login } = useAuth()
  const navigate = useNavigate()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setIsLoading(true)

    const result = await login(email, password)
    setIsLoading(false)

    if (result.success) {
      // Redirect based on role (the login function updates the user state)
      const storedEmail = email.toLowerCase()
      if (storedEmail === 'customer@demo.com') {
        navigate('/app/customer')
      } else if (storedEmail === 'shipper@demo.com') {
        navigate('/app/shipper')
      } else if (storedEmail === 'admin@demo.com') {
        navigate('/app/admin')
      }
    } else {
      setError(result.error || 'Login failed')
    }
  }

  const handleQuickLogin = (demoEmail: string) => {
    setEmail(demoEmail)
    setPassword('demo123')
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-24">
      {/* Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-1/4 -right-1/4 h-[600px] w-[600px] rounded-full bg-gradient-to-br from-primary-400/10 to-primary-600/5 blur-3xl" />
        <div className="absolute -bottom-1/4 -left-1/4 h-[500px] w-[500px] rounded-full bg-gradient-to-tr from-accent-400/10 to-accent-600/5 blur-3xl" />
      </div>

      <div className="relative w-full max-w-md">
        <Link to="/" className="inline-flex items-center gap-2 text-sm text-surface-500 hover:text-surface-900 dark:hover:text-white mb-8">
          <ArrowLeft className="h-4 w-4" />
          Back to Home
        </Link>

        <Card className="border-2">
          <CardHeader className="text-center">
            <div className="mx-auto mb-4">
              <img src="/mock-images/logos/logo-icon.svg" alt="ClaimsIQ" className="h-12 w-12" />
            </div>
            <CardTitle className="text-2xl">Welcome back</CardTitle>
            <CardDescription>
              Sign in to access the ClaimsIQ demo
            </CardDescription>
          </CardHeader>
          <CardContent>
            {/* Quick login chips */}
            <div className="mb-6">
              <Label className="text-xs text-surface-500 uppercase tracking-wider">Quick Demo Access</Label>
              <div className="mt-2 flex flex-wrap gap-2">
                {demoAccounts.map((account) => (
                  <button
                    key={account.email}
                    onClick={() => handleQuickLogin(account.email)}
                    className={cn(
                      'flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition-all',
                      'bg-surface-100 hover:bg-surface-200 text-surface-900',
                      'dark:bg-surface-800/80 dark:hover:bg-surface-700 dark:text-surface-100',
                      'border border-surface-200 dark:border-surface-700',
                      email === account.email && 'ring-2 ring-primary-500 ring-offset-2 ring-offset-white dark:ring-offset-surface-950'
                    )}
                  >
                    <span className={cn('h-2 w-2 rounded-full', account.color)} />
                    {account.role}
                  </button>
                ))}
              </div>
            </div>

            <div className="relative mb-6">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-surface-200 dark:border-surface-700" />
              </div>
              <div className="relative flex justify-center text-xs uppercase">
                <span className="bg-white dark:bg-surface-950 px-3 text-surface-500">
                  or enter credentials
                </span>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <Input
                  id="password"
                  type="password"
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>

              {error && (
                <div className="rounded-lg bg-error-500/10 p-3 text-sm text-error-600 dark:text-error-400">
                  {error}
                </div>
              )}

              <Button type="submit" className="w-full" disabled={isLoading}>
                {isLoading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Signing in...
                  </>
                ) : (
                  'Sign in'
                )}
              </Button>
            </form>

            <div className="mt-6 rounded-lg bg-surface-50 p-4 dark:bg-surface-800">
              <p className="text-xs text-surface-500 text-center">
                <strong>Demo credentials:</strong>
                <br />
                Any of the emails above with password: <code className="px-1.5 py-0.5 rounded bg-surface-200 dark:bg-surface-700">demo123</code>
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

