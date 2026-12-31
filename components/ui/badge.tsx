import React from "react";
import { cn } from "@/lib/utils";

interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: "default" | "success" | "warning" | "danger" | "secondary" | "outline" | "blue";
}

export function Badge({
  className,
  variant = "default",
  children,
  ...props
}: BadgeProps) {
  const variantStyles = {
    default:
      "bg-[#eef0f8] text-[#2d2a70] border-[#d8dcef]",
    blue:
      "bg-[#2d2a70] text-white border-[#23205a]",
    success:
      "bg-emerald-50 text-emerald-800 border-emerald-200",
    warning:
      "bg-amber-50 text-amber-800 border-amber-200",
    danger:
      "bg-red-50 text-red-700 border-red-200",
    secondary:
      "bg-slate-100 text-slate-700 border-slate-200",
    outline:
      "border-[#e2e6f0] text-slate-700 bg-white",
  };

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-xs font-semibold tracking-tight transition-colors",
        variantStyles[variant],
        className
      )}
      {...props}
    >
      {children}
    </span>
  );
}
