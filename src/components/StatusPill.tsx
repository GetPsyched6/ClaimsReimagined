import { cn } from '@/lib/utils'
import { ClaimStatus, ShipmentStatus } from '@/types'

interface StatusPillProps {
  status: ClaimStatus | ShipmentStatus
  size?: 'sm' | 'md' | 'lg'
}

const claimStatusConfig: Record<ClaimStatus, { label: string; className: string }> = {
  submitted: {
    label: 'Submitted',
    className: 'bg-info-500/15 text-info-600 dark:bg-info-500/20 dark:text-info-400'
  },
  triage: {
    label: 'Triage',
    className: 'bg-warning-500/15 text-warning-600 dark:bg-warning-500/20 dark:text-warning-400'
  },
  investigation: {
    label: 'Investigation',
    className: 'bg-purple-500/15 text-purple-600 dark:bg-purple-500/20 dark:text-purple-400'
  },
  decision: {
    label: 'Decision',
    className: 'bg-amber-500/15 text-amber-600 dark:bg-amber-500/20 dark:text-amber-400'
  },
  payout: {
    label: 'Payout',
    className: 'bg-success-500/15 text-success-600 dark:bg-success-500/20 dark:text-success-400'
  },
  closed: {
    label: 'Closed',
    className: 'bg-surface-200 text-surface-600 dark:bg-surface-700 dark:text-surface-300'
  },
  denied: {
    label: 'Denied',
    className: 'bg-error-500/15 text-error-600 dark:bg-error-500/20 dark:text-error-400'
  }
}

const shipmentStatusConfig: Record<ShipmentStatus, { label: string; className: string }> = {
  on_time: {
    label: 'On Time',
    className: 'bg-success-500/15 text-success-600 dark:bg-success-500/20 dark:text-success-400'
  },
  delayed: {
    label: 'Delayed',
    className: 'bg-warning-500/15 text-warning-600 dark:bg-warning-500/20 dark:text-warning-400'
  },
  delivered: {
    label: 'Delivered',
    className: 'bg-primary-500/15 text-primary-600 dark:bg-primary-500/20 dark:text-primary-400'
  },
  exception: {
    label: 'Exception',
    className: 'bg-error-500/15 text-error-600 dark:bg-error-500/20 dark:text-error-400'
  }
}

export function StatusPill({ status, size = 'md' }: StatusPillProps) {
  const config = claimStatusConfig[status as ClaimStatus] || shipmentStatusConfig[status as ShipmentStatus]
  
  if (!config) return null

  const sizeClasses = {
    sm: 'px-2 py-0.5 text-xs',
    md: 'px-2.5 py-1 text-xs',
    lg: 'px-3 py-1.5 text-sm'
  }

  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full font-medium',
        config.className,
        sizeClasses[size]
      )}
    >
      <span className={cn(
        'mr-1.5 h-1.5 w-1.5 rounded-full',
        config.className.includes('success') ? 'bg-success-500' :
        config.className.includes('warning') ? 'bg-warning-500' :
        config.className.includes('error') ? 'bg-error-500' :
        config.className.includes('info') ? 'bg-info-500' :
        config.className.includes('purple') ? 'bg-purple-500' :
        config.className.includes('amber') ? 'bg-amber-500' :
        config.className.includes('primary') ? 'bg-primary-500' :
        'bg-surface-400'
      )} />
      {config.label}
    </span>
  )
}

