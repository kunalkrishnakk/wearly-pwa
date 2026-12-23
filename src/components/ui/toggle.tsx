import React from 'react';
import { cn } from "@/lib/utils";

export interface ToggleProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {}

const Toggle = React.forwardRef<HTMLButtonElement, ToggleProps>(
  ({ className, ...props }, ref) => {
    return (
      <button
        className={cn(
          "inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 data-[state=on]:bg-secondary data-[state=on]:text-secondary-foreground hover:bg-secondary hover:text-secondary-foreground",
          className,
        )}
        ref={ref}
        {...props}
      />
    );
  },
);

Toggle.displayName = "Toggle";

export { Toggle };