import { cn } from "@/lib/cn";

export default function Label(props: React.LabelHTMLAttributes<HTMLLabelElement>) {
  const { className, ...rest } = props;
  return (
    <label
      className={cn("text-sm font-medium text-neutral-800", className)}
      {...rest}
    />
  );
}
