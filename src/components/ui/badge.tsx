import * as React from "react"
import { cn } from "@/lib/utils"

export interface BadgeProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: "default" | "secondary" | "success" | "warning" | "destructive"
}

function Badge({ className, variant = "default", ...props }: BadgeProps) {
  return (
    <div
      className={cn(
        "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium transition-colors",
        {
          "bg-primary/15 text-orange-400 border border-orange-500/20":
            variant === "default",
          "bg-white/[0.06] text-muted-foreground border border-white/[0.06]":
            variant === "secondary",
          "bg-emerald-500/15 text-emerald-400 border border-emerald-500/20":
            variant === "success",
          "bg-amber-500/15 text-amber-400 border border-amber-500/20":
            variant === "warning",
          "bg-red-500/15 text-red-400 border border-red-500/20":
            variant === "destructive",
        },
        className
      )}
      {...props}
    />
  )
}

export { Badge }
