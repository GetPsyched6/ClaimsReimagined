import * as React from "react"
import { cn } from "@/lib/utils"

export interface InputProps
  extends React.InputHTMLAttributes<HTMLInputElement> {}

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, type, ...props }, ref) => {
    return (
      <input
        type={type}
        className={cn(
          "flex h-11 w-full rounded-lg border-2 border-surface-200 bg-white px-4 py-2 text-sm transition-all duration-200",
          "placeholder:text-surface-400",
          "focus:border-primary-500 focus:outline-none focus:ring-4 focus:ring-primary-500/10",
          "disabled:cursor-not-allowed disabled:opacity-50",
          "dark:border-surface-700 dark:bg-surface-900 dark:placeholder:text-surface-500 dark:focus:border-primary-400 dark:focus:ring-primary-400/10",
          className
        )}
        ref={ref}
        {...props}
      />
    )
  }
)
Input.displayName = "Input"

export { Input }

