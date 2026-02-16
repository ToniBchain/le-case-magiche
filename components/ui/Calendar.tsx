"use client";

import { DayPicker } from "react-day-picker";
import { it } from "react-day-picker/locale";
import "react-day-picker/style.css";

interface CalendarProps {
  selected?: Date;
  onSelect: (date: Date | undefined) => void;
  disabled?: (date: Date) => boolean;
  fromDate?: Date;
}

export default function Calendar({
  selected,
  onSelect,
  disabled,
  fromDate,
}: CalendarProps) {
  return (
    <DayPicker
      mode="single"
      locale={it}
      selected={selected}
      onSelect={onSelect}
      disabled={disabled}
      startMonth={fromDate}
      classNames={{
        root: "rdp-custom",
        month_caption: "font-heading text-sm font-semibold text-brown",
        day: "text-sm",
        selected: "bg-terracotta text-cream rounded-lg",
        today: "font-bold text-terracotta",
        disabled: "text-brown/20",
      }}
    />
  );
}
