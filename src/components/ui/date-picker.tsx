import * as React from "react";
import { format } from "date-fns";
import { CalendarIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";

/** A button that opens a Calendar in a Popover (the shadcn Date picker pattern). */
function DatePicker({
  value,
  onValueChange,
  placeholder = "Pick a date",
  className,
}: {
  value?: Date;
  onValueChange?: (date: Date | undefined) => void;
  placeholder?: string;
  className?: string;
}) {
  const [inner, setInner] = React.useState<Date | undefined>(value);
  const [open, setOpen] = React.useState(false);
  const date = value ?? inner;
  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button variant="outline" data-empty={!date} className={cn("w-[240px] justify-start font-normal data-[empty=true]:text-muted-foreground", className)}>
          <CalendarIcon className="text-muted-foreground" />
          {date ? format(date, "d MMM yyyy") : placeholder}
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-auto p-0" align="start">
        <Calendar
          mode="single"
          selected={date}
          onSelect={(d) => {
            setInner(d);
            onValueChange?.(d);
            setOpen(false);
          }}
        />
      </PopoverContent>
    </Popover>
  );
}

export { DatePicker };
