import * as React from "react";
import { cn } from "@/lib/utils";

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, type, ...props }, ref) => (
    <input
      ref={ref}
      type={type}
      className={cn(
        "h-10 w-full rounded-2xl border border-slate-200/70 bg-white/70 px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-slate-400 dark:border-slate-800/80 dark:bg-slate-950/60 dark:text-white dark:placeholder:text-slate-500 dark:focus:ring-slate-700",
        className
      )}
      {...props}
    />
  )
);
Input.displayName = "Input";
