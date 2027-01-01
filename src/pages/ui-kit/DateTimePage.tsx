import { useState } from "react";
import { Card, SectionHeading, UiKitPageShell } from "./shared";
import { Calendar } from "../../components/ui-kit/date-time/Calendar/Calendar";
import { RangeCalendar, type DateRange } from "../../components/ui-kit/date-time/RangeCalendar/RangeCalendar";
import { DateField } from "../../components/ui-kit/date-time/DateField/DateField";
import { TimeField } from "../../components/ui-kit/date-time/TimeField/TimeField";
import { DatePicker } from "../../components/ui-kit/date-time/DatePicker/DatePicker";
import { DateRangePicker } from "../../components/ui-kit/date-time/DateRangePicker/DateRangePicker";

export function DateTimePage() {
  const [date, setDate] = useState<Date | null>(new Date());
  const [range, setRange] = useState<DateRange>({ start: null, end: null });
  const [fieldDate, setFieldDate] = useState<Date | null>(new Date());
  const [time, setTime] = useState({ hour: 9, minute: 30 });
  const [pickerDate, setPickerDate] = useState<Date | null>(null);
  const [pickerRange, setPickerRange] = useState<DateRange>({ start: null, end: null });

  return (
    <UiKitPageShell>
      <SectionHeading title="Date & Time" description="Calendar, RangeCalendar, DateField, TimeField, DatePicker, DateRangePicker." />
      <div className="mt-10 grid gap-6 md:grid-cols-2">
        <Card name="Calendar" description="Single-month grid, arrow-key navigation.">
          <Calendar value={date} onChange={setDate} />
        </Card>
        <Card name="RangeCalendar" description="Click a start day, then an end day.">
          <RangeCalendar value={range} onChange={setRange} />
        </Card>
        <Card name="DateField" description="Segmented month/day/year entry.">
          <DateField value={fieldDate} onChange={setFieldDate} />
        </Card>
        <Card name="TimeField" description="Segmented hour:minute entry, 24-hour.">
          <TimeField value={time} onChange={setTime} />
        </Card>
        <Card name="DatePicker" description="Button + popover Calendar.">
          <DatePicker value={pickerDate} onChange={setPickerDate} />
        </Card>
        <Card name="DateRangePicker" description="Button + popover RangeCalendar.">
          <DateRangePicker value={pickerRange} onChange={setPickerRange} />
        </Card>
      </div>
    </UiKitPageShell>
  );
}
