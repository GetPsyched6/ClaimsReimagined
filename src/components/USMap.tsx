import { useState, memo } from 'react'
import { ComposableMap, Geographies, Geography, Marker, ZoomableGroup } from 'react-simple-maps'
import { hubs, Hub } from '@/mock-data/geography'
import { cn } from '@/lib/utils'
import { Badge } from '@/components/ui/badge'

// US TopoJSON - using a CDN for the geography data
const geoUrl = 'https://cdn.jsdelivr.net/npm/us-atlas@3/states-10m.json'

interface USMapProps {
  onHubSelect?: (hub: Hub | null) => void
  selectedHub?: string | null
}

export const USMap = memo(function USMap({ onHubSelect, selectedHub }: USMapProps) {
  const [hoveredHub, setHoveredHub] = useState<Hub | null>(null)
  const [tooltipPos, setTooltipPos] = useState({ x: 0, y: 0 })

  const getSeverityColor = (rate: number, avgRate: number) => {
    const ratio = rate / avgRate
    if (ratio >= 1.5) return '#ef4444' // error-500
    if (ratio >= 1.1) return '#f59e0b' // warning-500
    return '#10b981' // success-500
  }

  const getMarkerSize = (claimsCount: number) => {
    if (claimsCount >= 40) return 12
    if (claimsCount >= 25) return 10
    return 8
  }

  const handleMouseMove = (e: React.MouseEvent) => {
    setTooltipPos({ x: e.clientX, y: e.clientY })
  }

  return (
    <div className="relative w-full aspect-[16/10] bg-gradient-to-br from-surface-100 to-surface-200 dark:from-surface-800 dark:to-surface-900 rounded-xl overflow-hidden" onMouseMove={handleMouseMove}>
      <ComposableMap
        projection="geoAlbersUsa"
        projectionConfig={{
          scale: 1000,
        }}
        style={{ width: '100%', height: '100%' }}
      >
        <ZoomableGroup center={[-96, 38]} zoom={1}>
          <Geographies geography={geoUrl}>
            {({ geographies }) =>
              geographies.map((geo) => (
                <Geography
                  key={geo.rsmKey}
                  geography={geo}
                  fill="#e5e7eb"
                  stroke="#d1d5db"
                  strokeWidth={0.5}
                  className="dark:fill-surface-700 dark:stroke-surface-600 outline-none"
                  style={{
                    default: { outline: 'none' },
                    hover: { fill: '#d1d5db', outline: 'none' },
                    pressed: { outline: 'none' },
                  }}
                />
              ))
            }
          </Geographies>

          {/* Hub Markers */}
          {hubs.map((hub) => {
            const isSelected = selectedHub === hub.id
            const isHovered = hoveredHub?.id === hub.id
            const color = getSeverityColor(hub.claimsRate, hub.avgRate)
            const size = getMarkerSize(hub.claimsCount)

            return (
              <Marker
                key={hub.id}
                coordinates={[hub.lon, hub.lat]}
                onClick={() => onHubSelect?.(isSelected ? null : hub)}
                onMouseEnter={() => setHoveredHub(hub)}
                onMouseLeave={() => setHoveredHub(null)}
              >
                {/* Pulse animation for high-risk hubs */}
                {hub.claimsRate > hub.avgRate * 1.3 && (
                  <circle
                    r={size + 8}
                    fill={color}
                    opacity={0.2}
                    className="animate-ping"
                  />
                )}

                {/* Selection ring */}
                {isSelected && (
                  <circle
                    r={size + 4}
                    fill="none"
                    stroke="#00c5ff"
                    strokeWidth={2}
                  />
                )}

                {/* Hub marker */}
                <circle
                  r={isSelected || isHovered ? size + 2 : size}
                  fill={color}
                  stroke="#fff"
                  strokeWidth={2}
                  className="transition-all duration-200"
                  style={{
                    filter: isSelected || isHovered ? 'drop-shadow(0 4px 6px rgba(0,0,0,0.3))' : 'none'
                  }}
                />

                {/* Hub label for selected/hovered */}
                {(isSelected || isHovered) && (
                  <text
                    textAnchor="middle"
                    y={size + 16}
                    className="fill-surface-700 dark:fill-surface-300 text-[10px] font-medium pointer-events-none"
                  >
                    {hub.city}
                  </text>
                )}
              </Marker>
            )
          })}
        </ZoomableGroup>
      </ComposableMap>

      {/* Hover Tooltip */}
      {hoveredHub && (
        <div 
          className="fixed z-50 bg-white dark:bg-surface-900 rounded-lg shadow-xl border border-surface-200 dark:border-surface-700 p-3 pointer-events-none"
          style={{
            left: tooltipPos.x + 12,
            top: tooltipPos.y - 10,
            transform: 'translateY(-50%)',
          }}
        >
          <p className="font-semibold text-surface-900 dark:text-white">{hoveredHub.name}</p>
          <p className="text-sm text-surface-500">{hoveredHub.city}, {hoveredHub.state}</p>
          <div className="flex items-center gap-2 mt-2">
            <span className="text-sm text-surface-600 dark:text-surface-400">Claims:</span>
            <span className="font-semibold text-surface-900 dark:text-white">{hoveredHub.claimsCount}</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-sm text-surface-600 dark:text-surface-400">Rate:</span>
            <Badge variant={hoveredHub.claimsRate > hoveredHub.avgRate * 1.3 ? 'error' : hoveredHub.claimsRate > hoveredHub.avgRate ? 'warning' : 'success'}>
              {hoveredHub.claimsRate}%
            </Badge>
          </div>
          {hoveredHub.primaryIssue && (
            <p className="text-xs text-surface-500 mt-2 max-w-[200px] border-t border-surface-200 dark:border-surface-700 pt-2">{hoveredHub.primaryIssue}</p>
          )}
        </div>
      )}

      {/* Legend */}
      <div className="absolute bottom-4 left-4 bg-white/90 dark:bg-surface-900/90 backdrop-blur-sm rounded-lg p-3 border border-surface-200 dark:border-surface-700">
        <p className="text-xs font-medium text-surface-500 mb-2">Claims Rate vs Network Avg</p>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1">
            <div className="h-3 w-3 rounded-full bg-success-500" />
            <span className="text-xs text-surface-600 dark:text-surface-400">Normal</span>
          </div>
          <div className="flex items-center gap-1">
            <div className="h-3 w-3 rounded-full bg-warning-500" />
            <span className="text-xs text-surface-600 dark:text-surface-400">+10-50%</span>
          </div>
          <div className="flex items-center gap-1">
            <div className="h-3 w-3 rounded-full bg-error-500" />
            <span className="text-xs text-surface-600 dark:text-surface-400">+50%+</span>
          </div>
        </div>
      </div>

      {/* Selected Hub Info Panel */}
      {selectedHub && (
        <div className="absolute top-4 right-4 bg-white dark:bg-surface-900 rounded-lg shadow-lg border border-primary-500/30 p-4 w-64">
          {(() => {
            const hub = hubs.find(h => h.id === selectedHub)
            if (!hub) return null
            return (
              <>
                <div className="flex items-center justify-between mb-3">
                  <p className="font-semibold text-surface-900 dark:text-white">{hub.name}</p>
                  <button 
                    onClick={() => onHubSelect?.(null)}
                    className="text-surface-400 hover:text-surface-600 text-lg leading-none"
                  >
                    ×
                  </button>
                </div>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-surface-500">Total Claims</span>
                    <span className="font-medium text-surface-900 dark:text-white">{hub.claimsCount}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-surface-500">Claims Rate</span>
                    <span className="font-medium text-surface-900 dark:text-white">{hub.claimsRate}%</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-surface-500">vs Network Avg</span>
                    <span className={cn(
                      "font-medium",
                      hub.claimsRate > hub.avgRate ? 'text-error-500' : 'text-success-500'
                    )}>
                      {hub.claimsRate > hub.avgRate ? '+' : ''}{((hub.claimsRate / hub.avgRate - 1) * 100).toFixed(0)}%
                    </span>
                  </div>
                </div>
                {hub.primaryIssue && (
                  <p className="text-xs text-surface-500 mt-3 pt-3 border-t border-surface-200 dark:border-surface-700">
                    <span className="font-medium text-surface-700 dark:text-surface-300">Primary Issue:</span> {hub.primaryIssue}
                  </p>
                )}
              </>
            )
          })()}
        </div>
      )}
    </div>
  )
})
