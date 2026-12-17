import * as React from "react";
import * as RechartsPrimitive from "recharts";
import { cn } from "@/lib/utils";

/** Each series names its colour job, e.g. { revenue: { label: "Revenue", color: "var(--chart-1)" } }. */
export type ChartConfig = Record<string, { label?: React.ReactNode; icon?: React.ComponentType; color?: string }>;

const ChartContext = React.createContext<{ config: ChartConfig } | null>(null);
function useChart() {
  const c = React.useContext(ChartContext);
  if (!c) throw new Error("useChart must be used within a <ChartContainer />");
  return c;
}

function ChartContainer({
  id,
  className,
  children,
  config,
  ...props
}: React.ComponentProps<"div"> & { config: ChartConfig; children: React.ComponentProps<typeof RechartsPrimitive.ResponsiveContainer>["children"] }) {
  const uid = React.useId();
  const chartId = `chart-${id || uid.replace(/:/g, "")}`;
  const vars = Object.fromEntries(Object.entries(config).filter(([, c]) => c.color).map(([k, c]) => [`--color-${k}`, c.color]));
  return (
    <ChartContext.Provider value={{ config }}>
      <div
        data-slot="chart"
        data-chart={chartId}
        style={vars as React.CSSProperties}
        className={cn(
          "flex aspect-video justify-center type-small",
          "[&_.recharts-cartesian-axis-tick_text]:fill-muted-foreground [&_.recharts-cartesian-grid_line[stroke='#ccc']]:stroke-border [&_.recharts-curve.recharts-tooltip-cursor]:stroke-border",
          "[&_.recharts-rectangle.recharts-tooltip-cursor]:fill-muted [&_.recharts-reference-line_[stroke='#ccc']]:stroke-border [&_.recharts-sector]:outline-hidden [&_.recharts-surface]:outline-hidden [&_.recharts-layer]:outline-hidden",
          className,
        )}
        {...props}
      >
        <RechartsPrimitive.ResponsiveContainer>{children}</RechartsPrimitive.ResponsiveContainer>
      </div>
    </ChartContext.Provider>
  );
}

const ChartTooltip = RechartsPrimitive.Tooltip;

type TooltipItem = { dataKey?: string | number; name?: string | number; value?: number | string; color?: string; payload?: Record<string, unknown> };

function ChartTooltipContent({ active, payload, label, hideLabel = false, className }: { active?: boolean; payload?: TooltipItem[]; label?: React.ReactNode; hideLabel?: boolean; className?: string }) {
  const { config } = useChart();
  if (!active || !payload?.length) return null;
  return (
    <div className={cn("grid min-w-[128px] items-start gap-6 rounded-md border border-border bg-popover px-10 py-6 type-small text-popover-foreground shadow-md", className)}>
      {!hideLabel && <div className="font-medium">{label}</div>}
      <div className="grid gap-4">
        {payload.map((item) => {
          const key = String(item.dataKey ?? item.name ?? "value");
          const conf = config[key];
          return (
            <div key={key} className="flex w-full items-center gap-8">
              <div className="size-10 shrink-0 rounded-[2px]" style={{ background: item.color ?? `var(--color-${key})` }} />
              <span className="text-muted-foreground">{conf?.label ?? item.name}</span>
              <span className="ml-auto font-mono font-medium tabular-nums text-foreground">{typeof item.value === "number" ? item.value.toLocaleString() : item.value}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

const ChartLegend = RechartsPrimitive.Legend;

function ChartLegendContent({ className, payload }: { className?: string; payload?: { value?: string; dataKey?: string | number; color?: string }[] }) {
  const { config } = useChart();
  if (!payload?.length) return null;
  return (
    <div className={cn("flex items-center justify-center gap-16 pt-12", className)}>
      {payload.map((item) => {
        const key = String(item.dataKey ?? item.value ?? "value");
        return (
          <div key={key} className="flex items-center gap-6">
            <div className="size-8 shrink-0 rounded-[2px]" style={{ background: item.color }} />
            {config[key]?.label ?? item.value}
          </div>
        );
      })}
    </div>
  );
}

export { ChartContainer, ChartTooltip, ChartTooltipContent, ChartLegend, ChartLegendContent };
