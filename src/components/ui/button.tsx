import { cn } from "@/lib/cn";
import * as React from "react";
import { Slot } from "@radix-ui/react-slot";

type Variant = "primary" | "secondary" | "outline" | "ghost";
type Size = "sm" | "md" | "lg";

const variantClass: Record<Variant, string> = {
  primary:  "bg-black text-white hover:bg-neutral-800",
  secondary:"bg-neutral-100 text-neutral-900 hover:bg-neutral-200",
  outline:  "border border-neutral-300 bg-white text-neutral-900 hover:bg-neutral-50",
  ghost:    "bg-transparent text-neutral-900 hover:bg-neutral-100",
};
const sizeClass: Record<Size, string> = {
  sm: "h-9 px-3 text-sm",
  md: "h-10 px-4 text-sm",
  lg: "h-11 px-6 text-base",
};

type BaseProps = {
  variant?: Variant;
  size?: Size;
  asChild?: boolean;
  className?: string;
};

type ButtonProps = BaseProps & React.ButtonHTMLAttributes<HTMLButtonElement>;

export default function Button({
  className,
  variant = "primary",
  size = "md",
  asChild,
  ...props
}: ButtonProps) {
  const Comp = asChild ? Slot : "button";
  return (
    <Comp
      className={cn(
        "inline-flex items-center justify-center rounded-xl font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-black/20 disabled:opacity-60 disabled:cursor-not-allowed",
        variantClass[variant],
        sizeClass[size],
        className
      )}
      {...props}
    />
  );
}
