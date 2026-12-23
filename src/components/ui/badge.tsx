import React from 'react';
import { cn } from "@/lib/utils";

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: "default" | "secondary" | "destructive" | "outline";
}

const Badge = React.forwardRef<HTMLSpanElement, BadgeProps>(({ className, variant = "default", ...props }, ref) => (
  <span
    ref={ref}
    className={cn(
      "inline-flex items-center rounded-full border px-2 py-1 text-xs font-semibold whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-all disabled:opacity-50",
      variant === "default" && "bg-primary text-primary-foreground border-transparent",
      variant === "secondary" && "bg-secondary text-secondary-foreground border-transparent",
      variant === "destructive" && "bg-destructive text-destructive-foreground border-transparent",
      variant === "outline" && "border bg-card text-card-foreground",
      className
    )}
    {...props}
  />
));

Badge.displayName = "Badge";

export { Badge };