import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center rounded-md font-mono text-[11px] font-bold uppercase tracking-wider",
  {
    variants: {
      variant: {
        orange: "bg-orange-500 text-[#1A1A1A] border border-black px-2.5 py-0.5",
        softOrange: "bg-orange-100 text-orange-700 px-2.5 py-0.5",
        outline: "border border-black bg-white text-[#1A1A1A] px-2.5 py-0.5",
        dark: "bg-[#1A1A1A] text-white px-2.5 py-0.5",
      },
    },
    defaultVariants: {
      variant: "softOrange",
    },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

export function Badge({ className, variant, children, ...props }: BadgeProps) {
  return (
    <span className={cn(badgeVariants({ variant }), className)} {...props}>
      {children}
    </span>
  );
}
