import { Sparkles, AlertTriangle, ImageIcon, Scan } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { getRandomDamageAnalysis } from '@/lib/utils'
import { cn } from '@/lib/utils'

// Reasoning hints based on damage cause - matches DAMAGE_CAUSES in utils.ts
const reasoningHints: Record<string, string[]> = {
  'Sharp drop detected': ['Corner impact visible', 'Internal displacement', 'Acceleration damage pattern'],
  'Crush pressure damage': ['Compression marks', 'Uniform deformation', 'Structural collapse'],
  'Water/moisture exposure': ['Discoloration patterns', 'Material warping', 'Staining detected'],
  'Tampering indicators': ['Seal breach detected', 'Irregular opening', 'Re-tape evidence'],
  'Insufficient cushioning': ['Direct impact marks', 'No buffer protection', 'Content-wall contact'],
  'Forklift/equipment strike': ['Puncture trajectory', 'Industrial pattern', 'External force damage'],
  'Conveyor jam damage': ['Linear abrasion', 'Belt friction marks', 'Consistent pressure line'],
  'Thermal exposure': ['Heat distortion', 'Material degradation', 'Temperature damage'],
}

interface DamageAnalysisProps {
  initialAnalysis?: { cause: string; confidence: number }
  imageUrl?: string
  claimId?: string
}

export function DamageAnalysis({ initialAnalysis, imageUrl, claimId }: DamageAnalysisProps) {
  // Use provided analysis or generate a consistent one based on claim ID
  const analysis = initialAnalysis || getRandomDamageAnalysis(claimId)
  
  // Pick a damage image based on claim ID or random
  const damageImageIndex = claimId 
    ? (parseInt(claimId.replace(/\D/g, '')) % 8) + 1
    : Math.floor(Math.random() * 8) + 1
  const displayImage = imageUrl || `/mock-images/evidence/damage-${damageImageIndex}.jpg`
  
  // Get reasoning hints for this cause
  const hints = reasoningHints[analysis.cause] || ['Pattern recognition', 'Structural analysis', 'Comparison match']

  const confidenceColor = 
    analysis.confidence >= 85 ? 'text-success-500' :
    analysis.confidence >= 70 ? 'text-warning-500' :
    'text-error-500'
    
  const confidenceBgColor = 
    analysis.confidence >= 85 ? 'bg-success-500' :
    analysis.confidence >= 70 ? 'bg-warning-500' :
    'bg-error-500'

  return (
    <Card className="overflow-hidden border-primary-500/20 bg-gradient-to-br from-primary-500/5 to-transparent">
      <CardHeader className="pb-2">
        <CardTitle className="flex items-center gap-2 text-base">
          <Sparkles className="h-4 w-4 text-primary-500" />
          AI Damage Analysis
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Analyzed Image with overlay */}
        <div className="relative rounded-lg overflow-hidden bg-surface-100 dark:bg-surface-800">
          <img 
            src={displayImage}
            alt="Analyzed damage"
            className="w-full h-40 object-cover"
            onError={(e) => {
              const target = e.target as HTMLImageElement
              target.src = '/mock-images/evidence/damage-1.jpg'
            }}
          />
          {/* Scanning overlay effect */}
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary-500/10 to-transparent pointer-events-none" />
          <div className="absolute top-2 left-2 flex items-center gap-1.5 px-2 py-1 rounded-md bg-black/60 text-white text-xs">
            <Scan className="h-3 w-3" />
            <span>Analyzed</span>
          </div>
          <div className="absolute bottom-2 right-2">
            <Badge variant="secondary" className="bg-black/60 text-white border-0 text-xs">
              AI Vision v2.1
            </Badge>
          </div>
        </div>

        {/* Detection Result */}
        <div className="flex items-start gap-3">
          <div className="rounded-lg bg-warning-500/10 p-2 shrink-0">
            <AlertTriangle className="h-5 w-5 text-warning-500" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="font-semibold text-surface-900 dark:text-surface-100">
              {analysis.cause}
            </p>
            <p className="mt-0.5 text-sm text-surface-500">
              Primary damage classification
            </p>
          </div>
        </div>

        {/* Confidence Meter */}
        <div className="space-y-2">
          <div className="flex items-center justify-between text-sm">
            <span className="text-surface-500">Confidence Score</span>
            <span className={cn('font-mono font-bold text-lg', confidenceColor)}>
              {analysis.confidence}%
            </span>
          </div>
          <div className="h-3 overflow-hidden rounded-full bg-surface-200 dark:bg-surface-700">
            <div
              className={cn(
                'h-full rounded-full transition-all duration-500',
                confidenceBgColor
              )}
              style={{ width: `${analysis.confidence}%` }}
            />
          </div>
        </div>

        {/* Reasoning Hints */}
        <div className="space-y-2">
          <p className="text-xs font-medium text-surface-500 uppercase tracking-wider">
            Detection Reasoning
          </p>
          <div className="flex flex-wrap gap-1.5">
            {hints.map((hint, i) => (
              <Badge 
                key={i} 
                variant="outline" 
                className="text-xs bg-surface-50 dark:bg-surface-800"
              >
                {hint}
              </Badge>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
