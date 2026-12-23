import React from 'react';
import { cn } from "@/lib/utils";

export interface SelectProps extends React.HTMLAttributes<HTMLDivElement> {}

const Select = React.forwardRef<HTMLDivElement, SelectProps>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn("flex items-center justify-between rounded-md border bg-popover px-3 py-2 text-sm shadow-sm ring-offset-background focus-within:outline-none focus-within:ring-2 focus-within:ring-ring focus-within:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50", className)}
    {...props}
  />
));
Select.displayName = "Select";

export { Select };