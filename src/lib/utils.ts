import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(amount)
}

export function formatDate(date: Date | string): string {
  const d = typeof date === 'string' ? new Date(date) : date
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  }).format(d)
}

export function formatDateTime(date: Date | string): string {
  const d = typeof date === 'string' ? new Date(date) : date
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
  }).format(d)
}

export function formatTimeAgo(date: Date | string): string {
  const d = typeof date === 'string' ? new Date(date) : date
  const now = new Date()
  const diffMs = now.getTime() - d.getTime()
  const diffMins = Math.floor(diffMs / 60000)
  const diffHours = Math.floor(diffMs / 3600000)
  const diffDays = Math.floor(diffMs / 86400000)

  if (diffMins < 1) return 'Just now'
  if (diffMins < 60) return `${diffMins}m ago`
  if (diffHours < 24) return `${diffHours}h ago`
  if (diffDays < 7) return `${diffDays}d ago`
  return formatDate(d)
}

export function generateId(): string {
  return Math.random().toString(36).substring(2, 9)
}

export function randomBetween(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min
}

export function randomChoice<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)]
}

// Physical damage causes that match what you can SEE in damage photos
export const DAMAGE_CAUSES = [
  "Sharp drop detected",
  "Crush pressure damage",
  "Water/moisture exposure",
  "Tampering indicators",
  "Insufficient cushioning",
  "Forklift/equipment strike",
  "Conveyor jam damage",
  "Thermal exposure"
] as const

// Get deterministic damage analysis based on claim ID
export function getRandomDamageAnalysis(claimId?: string) {
  // If claimId provided, generate deterministic result
  if (claimId) {
    const num = parseInt(claimId.replace(/\D/g, '')) || 0
    const causeIndex = num % DAMAGE_CAUSES.length
    // Generate deterministic confidence based on claim ID
    const baseConfidence = 75 + (num * 7) % 23 // Range: 75-97
    return {
      cause: DAMAGE_CAUSES[causeIndex],
      confidence: baseConfidence
    }
  }
  // Fallback to random
  return {
    cause: randomChoice([...DAMAGE_CAUSES]),
    confidence: randomBetween(75, 97)
  }
}

