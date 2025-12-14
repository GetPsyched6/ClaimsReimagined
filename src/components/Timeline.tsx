import { cn, formatDateTime } from '@/lib/utils'
import { TimelineEvent, ClaimStatus } from '@/types'
import { Check, Clock, AlertCircle, FileSearch, DollarSign, XCircle, Send } from 'lucide-react'

interface TimelineProps {
  events: TimelineEvent[]
  currentStatus: string
  compact?: boolean
}

const statusIcons = {
  submitted: Send,
  triage: Clock,
  investigation: FileSearch,
  decision: AlertCircle,
  payout: DollarSign,
  closed: Check,
  denied: XCircle
}

const allStatuses: ClaimStatus[] = ['submitted', 'triage', 'investigation', 'decision', 'payout', 'closed']

export function Timeline({ events, currentStatus, compact = false }: TimelineProps) {
  const eventMap = new Map<ClaimStatus, TimelineEvent>(events.map(e => [e.status, e]))
  const statusToFind = (currentStatus === 'denied' ? 'decision' : currentStatus) as ClaimStatus
  const currentIndex = allStatuses.indexOf(statusToFind)

  if (compact) {
    return (
      <div className="flex items-center gap-1">
        {allStatuses.map((status, index) => {
          const isComplete = index <= currentIndex
          const isCurrent = status === currentStatus || (currentStatus === 'denied' && status === 'decision')
          const isDenied = currentStatus === 'denied' && status === 'decision'
          
          return (
            <div key={status} className="flex items-center">
              <div
                className={cn(
                  'h-2 w-2 rounded-full transition-all',
                  isComplete
                    ? isDenied
                      ? 'bg-error-500'
                      : 'bg-primary-500'
                    : 'bg-surface-200 dark:bg-surface-700',
                  isCurrent && !isDenied && 'ring-4 ring-primary-500/20',
                  isCurrent && isDenied && 'ring-4 ring-error-500/20'
                )}
              />
              {index < allStatuses.length - 1 && (
                <div
                  className={cn(
                    'h-0.5 w-4',
                    index < currentIndex
                      ? 'bg-primary-500'
                      : 'bg-surface-200 dark:bg-surface-700'
                  )}
                />
              )}
            </div>
          )
        })}
      </div>
    )
  }

  return (
    <div className="relative">
      {/* Progress line */}
      <div className="absolute left-4 top-0 h-full w-0.5 bg-surface-200 dark:bg-surface-700" />
      
      <div className="space-y-6">
        {allStatuses.map((status, index) => {
          const event = eventMap.get(status)
          const isComplete = index <= currentIndex
          const isCurrent = status === currentStatus || (currentStatus === 'denied' && status === 'decision')
          const isDenied = currentStatus === 'denied' && status === 'decision'
          const Icon = statusIcons[status as keyof typeof statusIcons] || Clock

          return (
            <div key={status} className="relative flex gap-4">
              {/* Icon circle */}
              <div
                className={cn(
                  'relative z-10 flex h-8 w-8 items-center justify-center rounded-full border-2 transition-all',
                  isComplete
                    ? isDenied
                      ? 'border-error-500 bg-error-500 text-white'
                      : 'border-primary-500 bg-primary-500 text-white'
                    : 'border-surface-300 bg-white text-surface-400 dark:border-surface-600 dark:bg-surface-900',
                  isCurrent && !isDenied && 'ring-4 ring-primary-500/20',
                  isCurrent && isDenied && 'ring-4 ring-error-500/20'
                )}
              >
                {isDenied ? <XCircle className="h-4 w-4" /> : <Icon className="h-4 w-4" />}
              </div>

              {/* Content */}
              <div className="flex-1 pb-2">
                <div className="flex items-center gap-2">
                  <span
                    className={cn(
                      'font-medium capitalize',
                      isComplete
                        ? isDenied
                          ? 'text-error-600 dark:text-error-400'
                          : 'text-surface-900 dark:text-surface-100'
                        : 'text-surface-400 dark:text-surface-500'
                    )}
                  >
                    {isDenied ? 'Denied' : status.replace('_', ' ')}
                  </span>
                  {isCurrent && (
                    <span className={cn(
                      'rounded-full px-2 py-0.5 text-xs font-medium',
                      isDenied
                        ? 'bg-error-500/15 text-error-600 dark:text-error-400'
                        : 'bg-primary-500/15 text-primary-600 dark:text-primary-400'
                    )}>
                      Current
                    </span>
                  )}
                </div>
                {event && (
                  <div className="mt-1 text-sm text-surface-500 dark:text-surface-400">
                    <p>{event.description}</p>
                    <p className="mt-0.5 text-xs">{formatDateTime(event.timestamp)}</p>
                  </div>
                )}
                {!event && !isComplete && (
                  <p className="mt-1 text-sm text-surface-400 dark:text-surface-500">
                    Pending
                  </p>
                )}
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

