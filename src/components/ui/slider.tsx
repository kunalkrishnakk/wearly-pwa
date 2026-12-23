import React from 'react';
import { cn } from "@/lib/utils";

export interface SliderProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  className?: string;
}

export const Slider = React.forwardRef<HTMLButtonElement, SliderProps>((props, ref) => {
  const { className, ...attrs } = props;
  return (
    <button
      className={cn(
        "flex h-5 w-9 items-center rounded-full bg-border hover:bg-border focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 transition-colors disabled:opacity-50",
        className,
      )}
      {...attrs}
      ref={ref}
    />
  );
});

Slider.displayName = "Slider";