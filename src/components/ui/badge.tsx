import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"

const badgeVariants = cva(
  "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium transition-colors",
  {
    variants: {
      variant: {
        default:
          "bg-primary-100 text-primary-700 dark:bg-primary-900/30 dark:text-primary-300",
        secondary:
          "bg-surface-100 text-surface-700 dark:bg-surface-800 dark:text-surface-300",
        success:
          "bg-success-500/15 text-success-600 dark:bg-success-500/20 dark:text-success-400",
        warning:
          "bg-warning-500/15 text-warning-600 dark:bg-warning-500/20 dark:text-warning-400",
        error:
          "bg-error-500/15 text-error-600 dark:bg-error-500/20 dark:text-error-400",
        info:
          "bg-info-500/15 text-info-600 dark:bg-info-500/20 dark:text-info-400",
        outline:
          "border border-current bg-transparent",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <div className={cn(badgeVariants({ variant }), className)} {...props} />
  )
}

export { Badge, badgeVariants }

