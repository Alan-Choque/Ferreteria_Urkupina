import { cn } from "@/lib/cn";

type Props = React.HTMLAttributes<HTMLSpanElement> & {
  variant?: "neutral" | "success" | "warning";
};

export default function Badge({ className, variant = "neutral", ...props }: Props) {
  const styles =
    variant === "success"
      ? "bg-green-100 text-green-800"
      : variant === "warning"
      ? "bg-yellow-100 text-yellow-800"
      : "bg-neutral-100 text-neutral-800";

  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium",
        styles,
        className
      )}
      {...props}
    />
  );
}
