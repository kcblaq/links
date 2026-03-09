"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { format } from "date-fns";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface MonthPickerProps {
  value: Date;
  onChange: (date: Date) => void;
  className?: string;
}

export function MonthPicker({ value, onChange, className }: MonthPickerProps) {
  const prev = () => {
    const d = new Date(value);
    d.setMonth(d.getMonth() - 1);
    onChange(d);
  };
  const next = () => {
    const d = new Date(value);
    d.setMonth(d.getMonth() + 1);
    onChange(d);
  };
  const thisMonth = new Date();
  const isCurrent = value.getMonth() === thisMonth.getMonth() && value.getFullYear() === thisMonth.getFullYear();

  return (
    <div className={cn("flex items-center gap-2", className)}>
      <Button variant="outline" size="icon" onClick={prev} aria-label="Previous month">
        <ChevronLeft className="h-4 w-4" />
      </Button>
      <span className="min-w-[140px] text-center font-medium">
        {format(value, "MMMM yyyy")}
      </span>
      <Button variant="outline" size="icon" onClick={next} aria-label="Next month">
        <ChevronRight className="h-4 w-4" />
      </Button>
      {!isCurrent && (
        <Button
          variant="secondary"
          size="sm"
          onClick={() => onChange(new Date())}
        >
          This month
        </Button>
      )}
    </div>
  );
}
