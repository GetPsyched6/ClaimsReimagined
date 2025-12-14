import { cn } from '@/lib/utils'
import { LucideIcon, TrendingUp, TrendingDown, Minus } from 'lucide-react'

interface KPICardProps {
  title: string
  value: string | number
  subtitle?: string
  icon?: LucideIcon
  trend?: 'up' | 'down' | 'stable'
  trendValue?: string
  trendPositive?: boolean
  className?: string
}

export function KPICard({
  title,
  value,
  subtitle,
  icon: Icon,
  trend,
  trendValue,
  trendPositive,
  className
}: KPICardProps) {
  const TrendIcon = trend === 'up' ? TrendingUp : trend === 'down' ? TrendingDown : Minus

  return (
    <div
      className={cn(
        'group relative overflow-hidden rounded-xl border border-surface-200 bg-white p-6 transition-all hover:shadow-lg dark:border-surface-700 dark:bg-surface-900',
        className
      )}
    >
      {/* Background decoration */}
      <div className="absolute -right-4 -top-4 h-24 w-24 rounded-full bg-primary-500/5 transition-transform group-hover:scale-150" />
      
      <div className="relative">
        <div className="flex items-start justify-between">
          <div>
            <p className="text-sm font-medium text-surface-500 dark:text-surface-400">
              {title}
            </p>
            <p className="mt-2 text-3xl font-bold tracking-tight text-surface-900 dark:text-surface-100">
              {value}
            </p>
            {subtitle && (
              <p className="mt-1 text-sm text-surface-500 dark:text-surface-400">
                {subtitle}
              </p>
            )}
          </div>
          {Icon && (
            <div className="rounded-lg bg-primary-500/10 p-2.5">
              <Icon className="h-5 w-5 text-primary-500" />
            </div>
          )}
        </div>

        {trend && trendValue && (
          <div className="mt-4 flex items-center gap-2">
            <div
              className={cn(
                'flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-medium',
                trendPositive
                  ? 'bg-success-500/15 text-success-600 dark:text-success-400'
                  : trend === 'stable'
                  ? 'bg-surface-200 text-surface-600 dark:bg-surface-700 dark:text-surface-300'
                  : 'bg-error-500/15 text-error-600 dark:text-error-400'
              )}
            >
              <TrendIcon className="h-3 w-3" />
              {trendValue}
            </div>
            <span className="text-xs text-surface-400">vs last period</span>
          </div>
        )}
      </div>
    </div>
  )
}

