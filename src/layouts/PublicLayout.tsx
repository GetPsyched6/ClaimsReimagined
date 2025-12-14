import { Link, Outlet, useLocation } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { useTheme } from '@/contexts/ThemeContext'
import { Sun, Moon, Menu, X } from 'lucide-react'
import { useState } from 'react'
import { cn } from '@/lib/utils'

export function PublicLayout() {
  const { theme, toggleTheme } = useTheme()
  const location = useLocation()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const isHomePage = location.pathname === '/'

  return (
    <div className="min-h-screen bg-surface-50 dark:bg-surface-950">
      {/* Header */}
      <header className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
        'bg-white/70 backdrop-blur-xl border-b border-surface-200/50',
        'dark:bg-surface-900/70 dark:border-surface-800/50',
        !isHomePage && 'bg-white/90 dark:bg-surface-900/90 border-surface-200 dark:border-surface-800'
      )}>
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <Link to="/" className="flex items-center gap-3">
            <img src="/mock-images/logos/logo-icon.svg" alt="ClaimsIQ" className="h-9 w-9" />
            <span className="text-xl font-bold text-surface-900 dark:text-white">ClaimsIQ</span>
          </Link>

          {/* Desktop navigation */}
          <div className="hidden items-center gap-8 md:flex">
            <Link to="/" className="text-sm font-medium text-surface-600 hover:text-surface-900 dark:text-surface-300 dark:hover:text-white transition-colors">
              Home
            </Link>
            <Link to="/docs" className="text-sm font-medium text-surface-600 hover:text-surface-900 dark:text-surface-300 dark:hover:text-white transition-colors">
              Docs
            </Link>
            <a href="#features" className="text-sm font-medium text-surface-600 hover:text-surface-900 dark:text-surface-300 dark:hover:text-white transition-colors">
              Features
            </a>
            <a href="#pricing" className="text-sm font-medium text-surface-600 hover:text-surface-900 dark:text-surface-300 dark:hover:text-white transition-colors">
              Pricing
            </a>
          </div>

          <div className="hidden items-center gap-3 md:flex">
            <Button variant="ghost" size="icon" onClick={toggleTheme}>
              {theme === 'light' ? <Moon className="h-5 w-5" /> : <Sun className="h-5 w-5" />}
            </Button>
            <Link to="/login">
              <Button variant="outline">Log in</Button>
            </Link>
            <Link to="/login">
              <Button>View Demo</Button>
            </Link>
          </div>

          {/* Mobile menu button */}
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </Button>
        </nav>

        {/* Mobile menu */}
        {mobileMenuOpen && (
          <div className="absolute left-0 right-0 top-full bg-white/95 backdrop-blur-xl border-b border-surface-200 dark:bg-surface-900/95 dark:border-surface-800 md:hidden">
            <div className="flex flex-col gap-4 p-6">
              <Link to="/" className="text-sm font-medium" onClick={() => setMobileMenuOpen(false)}>Home</Link>
              <Link to="/docs" className="text-sm font-medium" onClick={() => setMobileMenuOpen(false)}>Docs</Link>
              <a href="#features" className="text-sm font-medium" onClick={() => setMobileMenuOpen(false)}>Features</a>
              <a href="#pricing" className="text-sm font-medium" onClick={() => setMobileMenuOpen(false)}>Pricing</a>
              <div className="flex gap-3 pt-4 border-t border-surface-200 dark:border-surface-700">
                <Link to="/login" className="flex-1" onClick={() => setMobileMenuOpen(false)}>
                  <Button variant="outline" className="w-full">Log in</Button>
                </Link>
                <Link to="/login" className="flex-1" onClick={() => setMobileMenuOpen(false)}>
                  <Button className="w-full">Demo</Button>
                </Link>
              </div>
            </div>
          </div>
        )}
      </header>

      {/* Main content */}
      <main>
        <Outlet />
      </main>
    </div>
  )
}

