import { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { evolutionActions } from '@/mock-data/analytics'
import { formatDate } from '@/lib/utils'
import { Wrench, CheckCircle, Clock, AlertCircle, TrendingDown, Plus, Link as LinkIcon, User, Calendar } from 'lucide-react'
import { cn } from '@/lib/utils'
import { EvolutionAction } from '@/types'

export function AdminActions() {
  const [filter, setFilter] = useState<'all' | 'planned' | 'in_progress' | 'done'>('all')

  const filteredActions = filter === 'all' 
    ? evolutionActions 
    : evolutionActions.filter(a => a.status === filter)

  const getStatusIcon = (status: EvolutionAction['status']) => {
    switch (status) {
      case 'done': return CheckCircle
      case 'in_progress': return Clock
      case 'planned': return AlertCircle
    }
  }

  const getStatusColor = (status: EvolutionAction['status']) => {
    switch (status) {
      case 'done': return 'text-success-500'
      case 'in_progress': return 'text-info-500'
      case 'planned': return 'text-warning-500'
    }
  }

  const stats = {
    planned: evolutionActions.filter(a => a.status === 'planned').length,
    in_progress: evolutionActions.filter(a => a.status === 'in_progress').length,
    done: evolutionActions.filter(a => a.status === 'done').length,
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-surface-900 dark:text-white">Action Tracker</h1>
          <p className="mt-1 text-surface-500">
            Track improvement actions from insight to impact
          </p>
        </div>
        <Button className="gap-2">
          <Plus className="h-4 w-4" />
          New Action
        </Button>
      </div>

      {/* Stats */}
      <div className="grid gap-4 sm:grid-cols-3">
        <Card 
          className={cn('cursor-pointer transition-all', filter === 'planned' && 'ring-2 ring-warning-500')}
          onClick={() => setFilter(filter === 'planned' ? 'all' : 'planned')}
        >
          <CardContent className="flex items-center gap-4 p-4">
            <div className="rounded-full bg-warning-500/10 p-3">
              <AlertCircle className="h-6 w-6 text-warning-500" />
            </div>
            <div>
              <p className="text-2xl font-bold text-surface-900 dark:text-white">{stats.planned}</p>
              <p className="text-sm text-surface-500">Planned</p>
            </div>
          </CardContent>
        </Card>
        <Card 
          className={cn('cursor-pointer transition-all', filter === 'in_progress' && 'ring-2 ring-info-500')}
          onClick={() => setFilter(filter === 'in_progress' ? 'all' : 'in_progress')}
        >
          <CardContent className="flex items-center gap-4 p-4">
            <div className="rounded-full bg-info-500/10 p-3">
              <Clock className="h-6 w-6 text-info-500" />
            </div>
            <div>
              <p className="text-2xl font-bold text-surface-900 dark:text-white">{stats.in_progress}</p>
              <p className="text-sm text-surface-500">In Progress</p>
            </div>
          </CardContent>
        </Card>
        <Card 
          className={cn('cursor-pointer transition-all', filter === 'done' && 'ring-2 ring-success-500')}
          onClick={() => setFilter(filter === 'done' ? 'all' : 'done')}
        >
          <CardContent className="flex items-center gap-4 p-4">
            <div className="rounded-full bg-success-500/10 p-3">
              <CheckCircle className="h-6 w-6 text-success-500" />
            </div>
            <div>
              <p className="text-2xl font-bold text-surface-900 dark:text-white">{stats.done}</p>
              <p className="text-sm text-surface-500">Completed</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Actions List - New compact card layout */}
      <div className="space-y-3">
        {filteredActions.map((action) => {
          const StatusIcon = getStatusIcon(action.status)
          
          return (
            <Card key={action.id} className="overflow-hidden">
              <CardContent className="p-4">
                <div className="flex items-start gap-4">
                  {/* Status Icon */}
                  <div className={cn(
                    'rounded-lg p-2 flex-shrink-0',
                    action.status === 'done' && 'bg-success-500/10',
                    action.status === 'in_progress' && 'bg-info-500/10',
                    action.status === 'planned' && 'bg-warning-500/10'
                  )}>
                    <StatusIcon className={cn('h-5 w-5', getStatusColor(action.status))} />
                  </div>
                  
                  {/* Content */}
                  <div className="flex-1 min-w-0">
                    {/* Title Row */}
                    <div className="flex items-start justify-between gap-3 mb-2">
                      <h3 className="font-semibold text-surface-900 dark:text-white">
                        {action.title}
                      </h3>
                      <Badge 
                        variant={
                          action.status === 'done' ? 'success' :
                          action.status === 'in_progress' ? 'info' :
                          'warning'
                        }
                        className="capitalize flex-shrink-0"
                      >
                        {action.status.replace('_', ' ')}
                      </Badge>
                    </div>
                    
                    {/* Meta Row */}
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-surface-500">
                      <span className="flex items-center gap-1.5">
                        <User className="h-3.5 w-3.5" />
                        {action.owner}
                      </span>
                      <span className="flex items-center gap-1.5">
                        <LinkIcon className="h-3.5 w-3.5" />
                        {action.linkedHotspotName}
                      </span>
                      <span className="flex items-center gap-1.5">
                        <Calendar className="h-3.5 w-3.5" />
                        {formatDate(action.createdAt)}
                      </span>
                    </div>
                    
                    {/* Impact Section - Only if has impact data */}
                    {action.impact && (
                      <div className="mt-3 pt-3 border-t border-surface-200 dark:border-surface-700">
                        <div className="flex items-center gap-6">
                          <div className="flex-1">
                            <div className="flex items-center justify-between text-xs mb-1">
                              <span className="text-surface-500">Before: {action.impact.before}</span>
                              <span className="text-primary-500 font-medium">After: {action.impact.after}</span>
                            </div>
                            <div className="relative h-2 bg-surface-200 dark:bg-surface-700 rounded-full overflow-hidden">
                              <div 
                                className="absolute inset-y-0 left-0 bg-surface-400 rounded-full"
                                style={{ width: `${(action.impact.before / Math.max(action.impact.before, 30)) * 100}%` }}
                              />
                              <div 
                                className="absolute inset-y-0 left-0 bg-primary-500 rounded-full"
                                style={{ width: `${(action.impact.after / Math.max(action.impact.before, 30)) * 100}%` }}
                              />
                            </div>
                            <p className="text-xs text-surface-500 mt-1">{action.impact.metric}</p>
                          </div>
                          <div className="flex items-center gap-1 text-success-500 flex-shrink-0">
                            <TrendingDown className="h-4 w-4" />
                            <span className="text-sm font-semibold">
                              {((action.impact.before - action.impact.after) / action.impact.before * 100).toFixed(0)}%
                            </span>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>

      {filteredActions.length === 0 && (
        <Card>
          <CardContent className="flex flex-col items-center justify-center py-12 text-center">
            <Wrench className="h-12 w-12 text-surface-300" />
            <p className="mt-4 font-medium text-surface-900 dark:text-white">No actions found</p>
            <p className="text-sm text-surface-500">
              {filter !== 'all' ? 'Try changing the filter' : 'Create your first action from a hotspot'}
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
