import { cn } from "@/lib/cn";
import React from "react";

type Props = React.InputHTMLAttributes<HTMLInputElement>;

const Input = React.forwardRef<HTMLInputElement, Props>(function Input(
  { className, ...props },
  ref
) {
  return (
    <input
      ref={ref}
      className={cn(
        "h-10 w-full rounded-xl border border-neutral-300 bg-white px-3 text-sm",
        "outline-none focus-visible:ring-2 focus-visible:ring-black/20",
        className
      )}
      {...props}
    />
  );
});
export default Input;
