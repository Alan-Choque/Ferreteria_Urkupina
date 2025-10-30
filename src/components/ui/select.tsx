"use client";
import * as React from "react";
import * as Select from "@radix-ui/react-select";
import { cn } from "@/lib/cn";

export function SelectRoot(props: Select.SelectProps) {
  return <Select.Root {...props} />;
}

export function SelectTrigger({ className, ...props }: Select.SelectTriggerProps) {
  return (
    <Select.Trigger
      className={cn(
        "h-10 rounded-xl border border-neutral-300 bg-white px-3 text-sm",
        "inline-flex items-center justify-between w-full focus-visible:ring-2 focus-visible:ring-black/20",
        className
      )}
      {...props}
    />
  );
}

export function SelectContent(props: Select.SelectContentProps) {
  return (
    <Select.Portal>
      <Select.Content
        className="z-50 p-1 bg-white border rounded-xl border-neutral-200 shadow-card"
        {...props}
      >
        <Select.Viewport />
      </Select.Content>
    </Select.Portal>
  );
}

export function SelectItem({ className, ...props }: Select.SelectItemProps) {
  return (
    <Select.Item
      className={cn(
        "relative flex cursor-pointer select-none items-center rounded-lg px-3 py-2 text-sm text-neutral-900 outline-none",
        "data-[highlighted]:bg-neutral-100 data-[state=checked]:font-medium",
        className
      )}
      {...props}
    >
      <Select.ItemText />
    </Select.Item>
  );
}
