import { useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Textarea } from '@/components/ui/textarea'
import { StatusPill } from '@/components/StatusPill'
import { Timeline } from '@/components/Timeline'
import { DamageAnalysis } from '@/components/DamageAnalysis'
import { getClaimById, claims } from '@/mock-data/claims'
import { formatDateTime, formatCurrency, formatTimeAgo, generateId } from '@/lib/utils'
import { ArrowLeft, MessageSquare, Image, Send, User, Clock, AlertCircle, CheckCircle, FileText } from 'lucide-react'
import { cn } from '@/lib/utils'

export function CustomerClaimDetail() {
  const { claimId } = useParams<{ claimId: string }>()
  const [newMessage, setNewMessage] = useState('')
  const [localMessages, setLocalMessages] = useState<typeof claims[0]['messages']>([])

  const claim = claimId ? getClaimById(claimId) : claims[0]

  if (!claim) {
    return (
      <div className="flex flex-col items-center justify-center py-12">
        <p className="text-lg font-medium text-surface-900 dark:text-white">Claim not found</p>
        <Link to="/app/customer/claims" className="mt-4">
          <Button variant="outline">Back to Claims</Button>
        </Link>
      </div>
    )
  }

  const allMessages = [...claim.messages.filter(m => !m.isInternal), ...localMessages]

  const handleSendMessage = () => {
    if (!newMessage.trim()) return

    const message = {
      id: generateId(),
      timestamp: new Date().toISOString(),
      author: 'You',
      authorRole: 'CUSTOMER' as const,
      content: newMessage,
      isInternal: false
    }

    setLocalMessages([...localMessages, message])
    setNewMessage('')
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <Link 
            to="/app/customer/claims" 
            className="inline-flex items-center gap-2 text-sm text-surface-500 hover:text-surface-900 dark:hover:text-white mb-2"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Claims
          </Link>
          <div className="flex flex-wrap items-center gap-3">
            <h1 className="text-2xl font-bold text-surface-900 dark:text-white">
              Claim #{claim.id.split('-')[1]}
            </h1>
            <StatusPill status={claim.status} size="lg" />
          </div>
          <p className="mt-1 text-surface-500">
            Tracking: {claim.trackingNumber}
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Badge variant="secondary" className="capitalize text-sm">
            {claim.type.replace('_', ' ')}
          </Badge>
          {claim.createdBy === 'system' && (
            <Badge variant="info" className="text-sm">Proactive Case</Badge>
          )}
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Main content */}
        <div className="space-y-6 lg:col-span-2">
          {/* What we need from you */}
          {claim.needsCustomerInput && claim.customerInputRequest && (
            <Card className="border-warning-500/50 bg-gradient-to-r from-warning-500/10 to-transparent">
              <CardHeader className="pb-3">
                <CardTitle className="flex items-center gap-2 text-base">
                  <AlertCircle className="h-5 w-5 text-warning-500" />
                  What we need from you
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-surface-700 dark:text-surface-300">
                  {claim.customerInputRequest}
                </p>
                <Button className="mt-4" size="sm">
                  Upload Documents
                </Button>
              </CardContent>
            </Card>
          )}

          {/* Latest Updates */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Clock className="h-5 w-5 text-primary-500" />
                Latest Updates
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {claim.publicUpdates.slice().reverse().map((update, index) => (
                  <div 
                    key={update.id} 
                    className={cn(
                      'relative pl-6 pb-4',
                      index < claim.publicUpdates.length - 1 && 'border-l-2 border-surface-200 dark:border-surface-700'
                    )}
                  >
                    <div className="absolute -left-1.5 top-0 h-3 w-3 rounded-full bg-primary-500" />
                    <p className="text-sm text-surface-600 dark:text-surface-400">
                      {update.message}
                    </p>
                    <p className="mt-1 text-xs text-surface-400">
                      {formatDateTime(update.timestamp)}
                    </p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Evidence */}
          {claim.evidence.length > 0 && (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Image className="h-5 w-5 text-primary-500" />
                  Evidence ({claim.evidence.length})
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
                  {claim.evidence.map((ev) => (
                    <div key={ev.id} className="group relative aspect-square overflow-hidden rounded-lg bg-surface-100 dark:bg-surface-800">
                      <img
                        src={ev.url}
                        alt={ev.description}
                        className="h-full w-full object-cover transition-transform group-hover:scale-105"
                        onError={(e) => {
                          const target = e.target as HTMLImageElement
                          target.style.display = 'none'
                          target.parentElement?.classList.add('flex', 'items-center', 'justify-center')
                          const placeholder = document.createElement('div')
                          placeholder.className = 'text-surface-400 text-xs text-center p-2'
                          placeholder.textContent = 'Image not available'
                          target.parentElement?.appendChild(placeholder)
                        }}
                      />
                      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent p-2">
                        <p className="text-xs text-white truncate">{ev.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}

          {/* AI Analysis for damage claims */}
          {claim.type === 'damage' && claim.damageAnalysis && (
            <DamageAnalysis 
              initialAnalysis={claim.damageAnalysis} 
              imageUrl={claim.evidence.find(e => e.type === 'image')?.url}
              claimId={claim.id}
            />
          )}

          {/* Message Thread */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <MessageSquare className="h-5 w-5 text-primary-500" />
                Messages
              </CardTitle>
            </CardHeader>
            <CardContent>
              {allMessages.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-6 text-center">
                  <MessageSquare className="h-10 w-10 text-surface-300" />
                  <p className="mt-2 text-sm text-surface-500">No messages yet</p>
                  <p className="text-xs text-surface-400">Send a message to our claims team</p>
                </div>
              ) : (
                <div className="space-y-4 mb-4">
                  {allMessages.map((message) => (
                    <div
                      key={message.id}
                      className={cn(
                        'flex gap-3',
                        message.authorRole === 'CUSTOMER' && 'flex-row-reverse'
                      )}
                    >
                      <div className="flex h-8 w-8 items-center justify-center rounded-full bg-surface-100 dark:bg-surface-800">
                        <User className="h-4 w-4 text-surface-500" />
                      </div>
                      <div
                        className={cn(
                          'max-w-[80%] rounded-lg p-3',
                          message.authorRole === 'CUSTOMER'
                            ? 'bg-primary-500 text-white'
                            : 'bg-surface-100 dark:bg-surface-800'
                        )}
                      >
                        <p className="text-sm">{message.content}</p>
                        <p className={cn(
                          'mt-1 text-xs',
                          message.authorRole === 'CUSTOMER' 
                            ? 'text-primary-100' 
                            : 'text-surface-400'
                        )}>
                          {formatTimeAgo(message.timestamp)}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* Message input */}
              <div className="flex gap-2">
                <Textarea
                  placeholder="Type a message..."
                  value={newMessage}
                  onChange={(e) => setNewMessage(e.target.value)}
                  rows={2}
                  className="flex-1"
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && !e.shiftKey) {
                      e.preventDefault()
                      handleSendMessage()
                    }
                  }}
                />
                <Button onClick={handleSendMessage} disabled={!newMessage.trim()}>
                  <Send className="h-4 w-4" />
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Claim Summary */}
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Claim Details</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <p className="text-xs text-surface-500">Claim Value</p>
                <p className="text-lg font-semibold text-surface-900 dark:text-white">
                  {formatCurrency(claim.claimValue)}
                </p>
              </div>
              {claim.approvedAmount && (
                <div>
                  <p className="text-xs text-surface-500">Approved Amount</p>
                  <p className="text-lg font-semibold text-success-600">
                    {formatCurrency(claim.approvedAmount)}
                  </p>
                </div>
              )}
              <div>
                <p className="text-xs text-surface-500">Filed</p>
                <p className="text-sm text-surface-900 dark:text-white">
                  {formatDateTime(claim.createdAt)}
                </p>
              </div>
              <div>
                <p className="text-xs text-surface-500">Last Updated</p>
                <p className="text-sm text-surface-900 dark:text-white">
                  {formatTimeAgo(claim.updatedAt)}
                </p>
              </div>
              <div>
                <p className="text-xs text-surface-500">Shipper</p>
                <p className="text-sm text-surface-900 dark:text-white">
                  {claim.shipperName}
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Timeline */}
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Progress</CardTitle>
            </CardHeader>
            <CardContent>
              <Timeline events={claim.timeline} currentStatus={claim.status} />
            </CardContent>
          </Card>

          {/* Help */}
          <Card className="bg-surface-50 dark:bg-surface-800/50">
            <CardContent className="p-4">
              <p className="text-sm font-medium text-surface-900 dark:text-white">Need help?</p>
              <p className="mt-1 text-xs text-surface-500">
                Our claims team typically responds within 24 hours. Use the message thread above to communicate.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}

