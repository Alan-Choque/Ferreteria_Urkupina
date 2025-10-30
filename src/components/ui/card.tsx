import { cn } from "@/lib/cn";

type Props = React.HTMLAttributes<HTMLDivElement>;

export default function Card({ className, ...props }: Props) {
  return (
    <div
      className={cn("rounded-2xl border border-neutral-200 bg-white p-4 shadow-sm", className)}
      {...props}
    />
  );
}
