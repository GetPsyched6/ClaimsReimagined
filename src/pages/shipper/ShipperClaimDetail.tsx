import { useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Textarea } from '@/components/ui/textarea'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { StatusPill } from '@/components/StatusPill'
import { Timeline } from '@/components/Timeline'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog'
import { getClaimById, claims } from '@/mock-data/claims'
import { formatDateTime, formatCurrency, formatTimeAgo, formatDate } from '@/lib/utils'
import { 
  ArrowLeft, Upload, FileText, MessageSquare, Check, Package, AlertTriangle, 
  X, File, Image as ImageIcon, Clock, DollarSign, Scale, ChevronRight,
  CheckCircle, AlertCircle
} from 'lucide-react'
import { cn } from '@/lib/utils'

interface UploadedDocument {
  id: string
  name: string
  type: 'invoice' | 'packaging' | 'other'
  uploadedAt: string
  size: string
}

export function ShipperClaimDetail() {
  const { claimId } = useParams<{ claimId: string }>()
  
  // Response state
  const [perspective, setPerspective] = useState('')
  const [perspectiveSubmitted, setPerspectiveSubmitted] = useState(false)
  
  // Value state
  const [valueConfirmed, setValueConfirmed] = useState(false)
  const [valueDisputed, setValueDisputed] = useState(false)
  const [disputeDialogOpen, setDisputeDialogOpen] = useState(false)
  const [disputedValue, setDisputedValue] = useState('')
  const [disputeReason, setDisputeReason] = useState('')
  
  // Upload state
  const [uploadDialogOpen, setUploadDialogOpen] = useState(false)
  const [uploadType, setUploadType] = useState<'invoice' | 'packaging' | 'other'>('invoice')
  const [uploadingFile, setUploadingFile] = useState(false)
  const [uploadedDocuments, setUploadedDocuments] = useState<UploadedDocument[]>([
    // Pre-populated with some docs for demo
  ])

  const claim = claimId ? getClaimById(claimId) : claims[0]

  if (!claim) {
    return (
      <div className="flex flex-col items-center justify-center py-12">
        <p className="text-lg font-medium text-surface-900 dark:text-white">Claim not found</p>
        <Link to="/app/shipper/claims" className="mt-4">
          <Button variant="outline">Back to Claims</Button>
        </Link>
      </div>
    )
  }

  // Calculate response deadline using slaDeadline from claim
  const responseDeadline = new Date(claim.slaDeadline || new Date(new Date(claim.createdAt).getTime() + 5 * 24 * 60 * 60 * 1000))
  const now = new Date()
  const hoursUntilDeadline = Math.max(0, (responseDeadline.getTime() - now.getTime()) / (1000 * 60 * 60))
  const isUrgent = hoursUntilDeadline < 48

  const handleOpenUpload = (type: 'invoice' | 'packaging' | 'other') => {
    setUploadType(type)
    setUploadDialogOpen(true)
  }

  const handleUpload = () => {
    setUploadingFile(true)
    // Simulate upload
    setTimeout(() => {
      const typeNames = {
        invoice: 'Invoice',
        packaging: 'Packaging Proof',
        other: 'Document'
      }
      setUploadedDocuments(prev => [...prev, {
        id: `doc-${Date.now()}`,
        name: `${typeNames[uploadType]}_${claim.id}.pdf`,
        type: uploadType,
        uploadedAt: new Date().toISOString(),
        size: '245 KB'
      }])
      setUploadingFile(false)
      setUploadDialogOpen(false)
    }, 1500)
  }

  const handleConfirmValue = () => {
    setValueConfirmed(true)
    setValueDisputed(false)
  }

  const handleDisputeValue = () => {
    if (disputedValue && disputeReason) {
      setValueDisputed(true)
      setValueConfirmed(false)
      setDisputeDialogOpen(false)
    }
  }

  const handleSubmitPerspective = () => {
    if (perspective.trim()) {
      setPerspectiveSubmitted(true)
    }
  }

  const hasInvoice = uploadedDocuments.some(d => d.type === 'invoice')
  const hasPackagingProof = uploadedDocuments.some(d => d.type === 'packaging')
  
  // Calculate response completeness
  const responseSteps = [
    { label: 'Value Response', done: valueConfirmed || valueDisputed },
    { label: 'Invoice Uploaded', done: hasInvoice },
    { label: 'Perspective Provided', done: perspectiveSubmitted },
  ]
  const completedSteps = responseSteps.filter(s => s.done).length

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <Link 
            to="/app/shipper/claims" 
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
          {claim.packagingRelated && (
            <Badge variant="warning" className="text-sm">Packaging Issue</Badge>
          )}
        </div>
      </div>

      {/* Response Deadline Alert */}
      {claim.status !== 'closed' && claim.status !== 'denied' && claim.status !== 'payout' && (
        <Card className={cn(
          "border-l-4",
          isUrgent ? "border-l-error-500 bg-error-500/5" : "border-l-warning-500 bg-warning-500/5"
        )}>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className={cn(
                  "rounded-lg p-2",
                  isUrgent ? "bg-error-500/10" : "bg-warning-500/10"
                )}>
                  <Clock className={cn("h-5 w-5", isUrgent ? "text-error-500" : "text-warning-500")} />
                </div>
                <div>
                  <p className="font-medium text-surface-900 dark:text-white">
                    {isUrgent ? 'Urgent: Response Needed' : 'Response Requested'}
                  </p>
                  <p className="text-sm text-surface-500">
                    Please respond by {formatDate(responseDeadline.toISOString())} ({Math.ceil(hoursUntilDeadline)} hours remaining)
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-sm text-surface-500">{completedSteps}/{responseSteps.length} complete</span>
                <div className="flex gap-1">
                  {responseSteps.map((step, i) => (
                    <div 
                      key={i} 
                      className={cn(
                        "h-2 w-2 rounded-full",
                        step.done ? "bg-success-500" : "bg-surface-300 dark:bg-surface-600"
                      )}
                      title={step.label}
                    />
                  ))}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Main content */}
        <div className="space-y-6 lg:col-span-2">
          {/* Value Response Panel */}
          <Card className="border-primary-500/30">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <DollarSign className="h-5 w-5 text-primary-500" />
                Value Response
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between p-4 rounded-lg bg-surface-50 dark:bg-surface-800 mb-4">
                <div>
                  <p className="text-sm text-surface-500">Claimed Value</p>
                  <p className="text-2xl font-bold text-surface-900 dark:text-white">
                    {formatCurrency(claim.claimValue)}
                  </p>
                </div>
                {valueDisputed && (
                  <div className="text-right">
                    <p className="text-sm text-surface-500">Your Counter-Value</p>
                    <p className="text-2xl font-bold text-warning-500">
                      {formatCurrency(parseFloat(disputedValue))}
                    </p>
                  </div>
                )}
              </div>

              {!valueConfirmed && !valueDisputed ? (
                <div className="flex gap-3">
                  <Button 
                    className="flex-1 gap-2" 
                    onClick={handleConfirmValue}
                  >
                    <Check className="h-4 w-4" />
                    Confirm Value is Accurate
                  </Button>
                  <Button 
                    variant="outline" 
                    className="flex-1 gap-2 border-warning-500 text-warning-600 hover:bg-warning-50"
                    onClick={() => setDisputeDialogOpen(true)}
                  >
                    <Scale className="h-4 w-4" />
                    Dispute Value
                  </Button>
                </div>
              ) : (
                <div className={cn(
                  "flex items-center gap-3 p-3 rounded-lg",
                  valueConfirmed ? "bg-success-500/10" : "bg-warning-500/10"
                )}>
                  {valueConfirmed ? (
                    <>
                      <CheckCircle className="h-5 w-5 text-success-500" />
                      <div>
                        <p className="font-medium text-success-700 dark:text-success-400">Value Confirmed</p>
                        <p className="text-sm text-success-600 dark:text-success-500">You confirmed the claimed value is accurate</p>
                      </div>
                    </>
                  ) : (
                    <>
                      <AlertCircle className="h-5 w-5 text-warning-500" />
                      <div className="flex-1">
                        <p className="font-medium text-warning-700 dark:text-warning-400">Value Disputed</p>
                        <p className="text-sm text-warning-600 dark:text-warning-500">{disputeReason}</p>
                      </div>
                      <Button variant="ghost" size="sm" onClick={() => setDisputeDialogOpen(true)}>
                        Edit
                      </Button>
                    </>
                  )}
                </div>
              )}
            </CardContent>
          </Card>

          {/* Document Uploads */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <FileText className="h-5 w-5 text-primary-500" />
                Supporting Documents
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Upload Buttons */}
              <div className="grid gap-3 sm:grid-cols-3">
                <Button
                  variant={hasInvoice ? 'secondary' : 'outline'}
                  className="justify-start gap-2 h-auto py-3"
                  onClick={() => handleOpenUpload('invoice')}
                >
                  <div className={cn(
                    "rounded-lg p-2",
                    hasInvoice ? "bg-success-500/20" : "bg-surface-100 dark:bg-surface-800"
                  )}>
                    {hasInvoice ? (
                      <Check className="h-4 w-4 text-success-500" />
                    ) : (
                      <Upload className="h-4 w-4 text-surface-500" />
                    )}
                  </div>
                  <div className="text-left">
                    <p className="font-medium">{hasInvoice ? 'Invoice Uploaded' : 'Upload Invoice'}</p>
                    <p className="text-xs text-surface-500">Proof of item value</p>
                  </div>
                </Button>

                <Button
                  variant={hasPackagingProof ? 'secondary' : 'outline'}
                  className="justify-start gap-2 h-auto py-3"
                  onClick={() => handleOpenUpload('packaging')}
                >
                  <div className={cn(
                    "rounded-lg p-2",
                    hasPackagingProof ? "bg-success-500/20" : "bg-surface-100 dark:bg-surface-800"
                  )}>
                    {hasPackagingProof ? (
                      <Check className="h-4 w-4 text-success-500" />
                    ) : (
                      <Package className="h-4 w-4 text-surface-500" />
                    )}
                  </div>
                  <div className="text-left">
                    <p className="font-medium">{hasPackagingProof ? 'Packaging Proof Uploaded' : 'Upload Packaging Proof'}</p>
                    <p className="text-xs text-surface-500">Photos of packaging</p>
                  </div>
                </Button>

                <Button
                  variant="outline"
                  className="justify-start gap-2 h-auto py-3"
                  onClick={() => handleOpenUpload('other')}
                >
                  <div className="rounded-lg p-2 bg-surface-100 dark:bg-surface-800">
                    <File className="h-4 w-4 text-surface-500" />
                  </div>
                  <div className="text-left">
                    <p className="font-medium">Other Documents</p>
                    <p className="text-xs text-surface-500">Additional evidence</p>
                  </div>
                </Button>
              </div>

              {/* Uploaded Documents List */}
              {uploadedDocuments.length > 0 && (
                <div className="border-t border-surface-200 dark:border-surface-700 pt-4">
                  <p className="text-sm font-medium text-surface-500 mb-3">Uploaded Documents</p>
                  <div className="space-y-2">
                    {uploadedDocuments.map((doc) => (
                      <div 
                        key={doc.id}
                        className="flex items-center justify-between p-3 rounded-lg bg-surface-50 dark:bg-surface-800"
                      >
                        <div className="flex items-center gap-3">
                          <div className="rounded-lg p-2 bg-primary-500/10">
                            <FileText className="h-4 w-4 text-primary-500" />
                          </div>
                          <div>
                            <p className="text-sm font-medium text-surface-900 dark:text-white">{doc.name}</p>
                            <p className="text-xs text-surface-500">{doc.size} • {formatTimeAgo(doc.uploadedAt)}</p>
                          </div>
                        </div>
                        <Badge variant="secondary" className="capitalize">{doc.type}</Badge>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Shipper Perspective */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <MessageSquare className="h-5 w-5 text-primary-500" />
                Shipper Perspective
              </CardTitle>
            </CardHeader>
            <CardContent>
              {!perspectiveSubmitted ? (
                <div className="space-y-3">
                  <Textarea
                    placeholder="Provide your perspective on this claim. Include details about packaging, handling instructions, shipment conditions, or any other relevant information..."
                    value={perspective}
                    onChange={(e) => setPerspective(e.target.value)}
                    rows={4}
                  />
                  <div className="flex items-center justify-between">
                    <p className="text-xs text-surface-500">
                      Your response helps us investigate and resolve this claim faster
                    </p>
                    <Button 
                      onClick={handleSubmitPerspective}
                      disabled={!perspective.trim()}
                    >
                      Submit Response
                    </Button>
                  </div>
                </div>
              ) : (
                <div className="p-4 rounded-lg bg-success-500/10 border border-success-500/20">
                  <div className="flex items-start gap-3">
                    <CheckCircle className="h-5 w-5 text-success-500 mt-0.5" />
                    <div>
                      <p className="font-medium text-success-700 dark:text-success-400">Perspective Submitted</p>
                      <p className="text-sm text-surface-600 dark:text-surface-400 mt-1">{perspective}</p>
                      <Button 
                        variant="ghost" 
                        size="sm" 
                        className="mt-2 -ml-2"
                        onClick={() => setPerspectiveSubmitted(false)}
                      >
                        Edit Response
                      </Button>
                    </div>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Packaging Feedback (if applicable) */}
          {claim.packagingRelated && (
            <Card className="border-warning-500/30 bg-gradient-to-r from-warning-500/5 to-transparent">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-base">
                  <AlertTriangle className="h-5 w-5 text-warning-500" />
                  Packaging Feedback
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-surface-700 dark:text-surface-300 mb-4">
                  This claim has been flagged as potentially packaging-related. Here are some insights:
                </p>
                <ul className="space-y-2 text-sm text-surface-600 dark:text-surface-400">
                  <li className="flex items-start gap-2">
                    <span className="mt-1 h-1.5 w-1.5 rounded-full bg-warning-500" />
                    Consider using 32 ECT or higher cardboard for items over 5 lbs
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="mt-1 h-1.5 w-1.5 rounded-full bg-warning-500" />
                    Ensure void fill is used to prevent movement during transit
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="mt-1 h-1.5 w-1.5 rounded-full bg-warning-500" />
                    Apply FRAGILE labels if contents are breakable
                  </li>
                </ul>
                <Link to="/app/shipper/packaging">
                  <Button variant="outline" size="sm" className="mt-4 gap-2">
                    View Packaging Guidelines
                    <ChevronRight className="h-4 w-4" />
                  </Button>
                </Link>
              </CardContent>
            </Card>
          )}

          {/* Claim Details */}
          <Card>
            <CardHeader>
              <CardTitle>Claim Details</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-surface-700 dark:text-surface-300">
                {claim.description}
              </p>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <p className="text-xs text-surface-500">Filed By</p>
                  <p className="text-sm text-surface-900 dark:text-white capitalize">
                    {claim.createdBy}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-surface-500">Created</p>
                  <p className="text-sm text-surface-900 dark:text-white">
                    {formatDateTime(claim.createdAt)}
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
              </div>
            </CardContent>
          </Card>

          {/* Evidence */}
          {claim.evidence.length > 0 && (
            <Card>
              <CardHeader>
                <CardTitle>Customer Evidence</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
                  {claim.evidence.map((ev) => (
                    <div key={ev.id} className="group relative aspect-square overflow-hidden rounded-lg bg-surface-100 dark:bg-surface-800 flex items-center justify-center">
                      <img
                        src={ev.url}
                        alt={ev.description}
                        className="h-full w-full object-cover"
                        onError={(e) => {
                          const target = e.target as HTMLImageElement
                          target.style.display = 'none'
                        }}
                      />
                      <div className="absolute inset-0 bg-surface-100 dark:bg-surface-800 flex items-center justify-center">
                        <ImageIcon className="h-8 w-8 text-surface-400" />
                      </div>
                      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent p-2">
                        <p className="text-xs text-white truncate">{ev.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Response Progress */}
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Your Response</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {responseSteps.map((step, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <div className={cn(
                      "h-6 w-6 rounded-full flex items-center justify-center",
                      step.done ? "bg-success-500" : "bg-surface-200 dark:bg-surface-700"
                    )}>
                      {step.done && <Check className="h-4 w-4 text-white" />}
                    </div>
                    <span className={cn(
                      "text-sm",
                      step.done ? "text-surface-500 line-through" : "text-surface-900 dark:text-white"
                    )}>
                      {step.label}
                    </span>
                  </div>
                ))}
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

          {/* Summary */}
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Summary</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div>
                <p className="text-xs text-surface-500">Last Updated</p>
                <p className="text-sm text-surface-900 dark:text-white">
                  {formatTimeAgo(claim.updatedAt)}
                </p>
              </div>
              {claim.rootCauseTags && claim.rootCauseTags.length > 0 && (
                <div>
                  <p className="text-xs text-surface-500 mb-1">Root Causes</p>
                  <div className="flex flex-wrap gap-1">
                    {claim.rootCauseTags.map((tag) => (
                      <Badge key={tag} variant="secondary" className="text-xs capitalize">
                        {tag.replace('_', ' ')}
                      </Badge>
                    ))}
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Value Dispute Dialog */}
      <Dialog open={disputeDialogOpen} onOpenChange={setDisputeDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Dispute Claimed Value</DialogTitle>
            <DialogDescription>
              Provide your counter-value and supporting evidence
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 mt-4">
            <div className="p-3 rounded-lg bg-surface-50 dark:bg-surface-800">
              <p className="text-sm text-surface-500">Current Claimed Value</p>
              <p className="text-xl font-bold text-surface-900 dark:text-white">
                {formatCurrency(claim.claimValue)}
              </p>
            </div>
            <div className="space-y-2">
              <Label>Your Counter-Value</Label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-surface-500">$</span>
                <Input
                  type="number"
                  placeholder="0.00"
                  value={disputedValue}
                  onChange={(e) => setDisputedValue(e.target.value)}
                  className="pl-7"
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label>Reason for Dispute</Label>
              <Textarea
                placeholder="Explain why you believe the claimed value is incorrect..."
                value={disputeReason}
                onChange={(e) => setDisputeReason(e.target.value)}
                rows={3}
              />
            </div>
            <p className="text-xs text-surface-500">
              Tip: Upload an invoice or receipt to support your counter-value
            </p>
          </div>
          <div className="flex gap-2 mt-6">
            <Button variant="outline" className="flex-1" onClick={() => setDisputeDialogOpen(false)}>
              Cancel
            </Button>
            <Button 
              className="flex-1" 
              onClick={handleDisputeValue}
              disabled={!disputedValue || !disputeReason}
            >
              Submit Dispute
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Upload Dialog */}
      <Dialog open={uploadDialogOpen} onOpenChange={setUploadDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>
              Upload {uploadType === 'invoice' ? 'Invoice' : uploadType === 'packaging' ? 'Packaging Proof' : 'Document'}
            </DialogTitle>
            <DialogDescription>
              {uploadType === 'invoice' && 'Upload an invoice or receipt showing the item value'}
              {uploadType === 'packaging' && 'Upload photos showing your packaging methods'}
              {uploadType === 'other' && 'Upload any additional supporting documents'}
            </DialogDescription>
          </DialogHeader>
          <div className="mt-4">
            <div 
              className="border-2 border-dashed border-surface-300 dark:border-surface-600 rounded-xl p-8 text-center cursor-pointer hover:border-primary-500 transition-colors"
              onClick={() => !uploadingFile && handleUpload()}
            >
              {uploadingFile ? (
                <div className="flex flex-col items-center">
                  <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-500 mb-3" />
                  <p className="text-surface-500">Uploading...</p>
                </div>
              ) : (
                <>
                  <Upload className="h-8 w-8 mx-auto text-surface-400 mb-3" />
                  <p className="text-surface-900 dark:text-white font-medium">Click to upload</p>
                  <p className="text-sm text-surface-500 mt-1">PDF, PNG, or JPG up to 10MB</p>
                </>
              )}
            </div>
          </div>
          <div className="flex gap-2 mt-6">
            <Button variant="outline" className="flex-1" onClick={() => setUploadDialogOpen(false)}>
              Cancel
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  )
}
