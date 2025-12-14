import { useState } from 'react'
import { cn } from '@/lib/utils'
import { ImageOff } from 'lucide-react'

interface ImageProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  fallback?: React.ReactNode
  fallbackText?: string
}

export function Image({ className, alt, fallback, fallbackText, ...props }: ImageProps) {
  const [error, setError] = useState(false)
  const [loading, setLoading] = useState(true)

  if (error) {
    return (
      <div className={cn(
        'flex items-center justify-center bg-surface-100 dark:bg-surface-800',
        className
      )}>
        {fallback ? fallback : fallbackText ? (
          <span className="text-sm font-medium text-surface-500">{fallbackText}</span>
        ) : (
          <div className="flex flex-col items-center gap-2 text-surface-400">
            <ImageOff className="h-8 w-8" />
            <span className="text-xs">Image not found</span>
          </div>
        )}
      </div>
    )
  }

  return (
    <>
      {loading && (
        <div className={cn(
          'animate-pulse bg-surface-200 dark:bg-surface-700',
          className
        )} />
      )}
      <img
        {...props}
        alt={alt}
        className={cn(
          'object-cover',
          loading && 'hidden',
          className
        )}
        onLoad={() => setLoading(false)}
        onError={() => {
          setError(true)
          setLoading(false)
        }}
      />
    </>
  )
}

// Avatar-specific image component
interface AvatarImageProps {
  src?: string
  alt: string
  fallbackInitials?: string
  className?: string
}

export function AvatarImg({ src, alt, fallbackInitials, className }: AvatarImageProps) {
  const [error, setError] = useState(false)

  if (error || !src) {
    return (
      <div className={cn(
        'flex items-center justify-center bg-gradient-to-br from-primary-400 to-primary-600 text-white font-semibold',
        className
      )}>
        {fallbackInitials || alt.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2)}
      </div>
    )
  }

  return (
    <img
      src={src}
      alt={alt}
      className={cn('object-cover', className)}
      onError={() => setError(true)}
    />
  )
}

