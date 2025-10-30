import { formatBOV } from "@/lib/format";

export default function Price({ value }: { value: number }) {
  return <span className="font-bold">{formatBOV(value)}</span>;
}
