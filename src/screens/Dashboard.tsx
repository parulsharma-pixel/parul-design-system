import { Area, AreaChart, CartesianGrid, XAxis } from "recharts";
import { ArrowUpRightIcon, PlusIcon, SearchIcon, SparklesIcon, TrendingUpIcon } from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardAction, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ChartContainer, ChartTooltip, ChartTooltipContent, type ChartConfig } from "@/components/ui/chart";
import { InputGroup, InputGroupAddon, InputGroupInput } from "@/components/ui/input-group";
import { Progress } from "@/components/ui/progress";
import { SidebarInset, SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { AppSidebar } from "@/screens/AppSidebar";

const STATS = [
  { label: "Interviews", value: "128", note: "+18 this month" },
  { label: "Insights found", value: "342", note: "+42 this month" },
  { label: "Avg. satisfaction", value: "4.6", note: "+0.3 vs last quarter" },
];

const TREND = [
  { month: "Jul", interviews: 12, insights: 30 },
  { month: "Aug", interviews: 18, insights: 41 },
  { month: "Sep", interviews: 15, insights: 38 },
  { month: "Oct", interviews: 24, insights: 56 },
  { month: "Nov", interviews: 21, insights: 61 },
  { month: "Dec", interviews: 30, insights: 78 },
];
const trendConfig = {
  insights: { label: "Insights", color: "var(--chart-1)" },
  interviews: { label: "Interviews", color: "var(--chart-2)" },
} satisfies ChartConfig;

const STUDIES = [
  { name: "Checkout drop-off", owner: "PS", sessions: 14, status: "Synthesising", tone: "ai" as const, progress: 72 },
  { name: "Onboarding for freelancers", owner: "AK", sessions: 9, status: "Done", tone: "success" as const, progress: 100 },
  { name: "Pricing page clarity", owner: "MR", sessions: 6, status: "Recruiting", tone: "warning" as const, progress: 30 },
  { name: "Mobile search", owner: "JL", sessions: 11, status: "Interviewing", tone: "info" as const, progress: 55 },
];

export function Dashboard() {
  return (
    <SidebarProvider>
      <AppSidebar active="dashboard" />
      <SidebarInset>
        <header className="flex h-[56px] items-center gap-12 border-b px-24">
          <SidebarTrigger />
          <span className="type-body-strong">Overview</span>
          <InputGroup className="ml-auto max-w-[280px]">
            <InputGroupAddon>
              <SearchIcon />
            </InputGroupAddon>
            <InputGroupInput placeholder="Search studies" />
          </InputGroup>
          <Button size="sm">
            <PlusIcon /> New study
          </Button>
        </header>

        <div className="flex flex-col gap-24 p-24">
          <div className="flex flex-wrap items-end justify-between gap-16">
            <div className="flex flex-col gap-4">
              <h1 className="type-h1">Good morning, Parul</h1>
              <p className="text-muted-foreground">Here is what your research says this month.</p>
            </div>
            <Tabs defaultValue="month">
              <TabsList>
                <TabsTrigger value="week">Week</TabsTrigger>
                <TabsTrigger value="month">Month</TabsTrigger>
                <TabsTrigger value="quarter">Quarter</TabsTrigger>
              </TabsList>
            </Tabs>
          </div>

          <div className="grid gap-16 md:grid-cols-4">
            {STATS.map((s) => (
              <Card key={s.label} className="gap-8">
                <CardHeader>
                  <CardDescription>{s.label}</CardDescription>
                  <CardTitle className="type-display">{s.value}</CardTitle>
                </CardHeader>
                <CardContent className="flex items-center gap-4 type-small text-success-text">
                  <TrendingUpIcon className="size-icon" /> {s.note}
                </CardContent>
              </Card>
            ))}
            <Card className="gap-8 border-transparent bg-ai-soft text-ai-soft-foreground">
              <CardHeader>
                <CardDescription className="flex items-center gap-4 text-ai-text">
                  <SparklesIcon className="size-icon" /> AI summary
                </CardDescription>
                <CardTitle className="type-body-large">Price confusion came up in 9 of 14 checkout calls.</CardTitle>
              </CardHeader>
              <CardContent>
                <Button variant="ai" size="sm" asChild>
                  <a href="#agent">
                    Ask the assistant <ArrowUpRightIcon />
                  </a>
                </Button>
              </CardContent>
            </Card>
          </div>

          <div className="grid gap-16 lg:grid-cols-5">
            <Card className="lg:col-span-3">
              <CardHeader>
                <CardTitle>Research activity</CardTitle>
                <CardDescription>Interviews run and insights tagged, last 6 months</CardDescription>
              </CardHeader>
              <CardContent>
                <ChartContainer config={trendConfig} className="aspect-auto h-[240px] w-full">
                  <AreaChart data={TREND} margin={{ left: 16, right: 16 }}>
                    <CartesianGrid vertical={false} />
                    <XAxis dataKey="month" tickLine={false} axisLine={false} tickMargin={8} interval={0} padding={{ left: 8, right: 8 }} />
                    <ChartTooltip content={<ChartTooltipContent />} />
                    <Area dataKey="insights" type="monotone" fill="var(--color-insights)" fillOpacity={0.15} stroke="var(--color-insights)" strokeWidth={2} />
                    <Area dataKey="interviews" type="monotone" fill="var(--color-interviews)" fillOpacity={0.15} stroke="var(--color-interviews)" strokeWidth={2} />
                  </AreaChart>
                </ChartContainer>
              </CardContent>
            </Card>

            <Card className="lg:col-span-2">
              <CardHeader>
                <CardTitle>Top themes</CardTitle>
                <CardDescription>Most mentioned across all studies</CardDescription>
              </CardHeader>
              <CardContent className="flex flex-col gap-16">
                {[
                  ["Unclear pricing", 64],
                  ["Slow checkout", 48],
                  ["Love the templates", 41],
                  ["Hard to find search", 27],
                ].map(([label, value]) => (
                  <div key={label} className="flex flex-col gap-6">
                    <div className="flex justify-between type-small">
                      <span>{label}</span>
                      <span className="text-muted-foreground">{value} mentions</span>
                    </div>
                    <Progress value={Number(value)} />
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Active studies</CardTitle>
              <CardDescription>4 studies running this month</CardDescription>
              <CardAction>
                <Button variant="outline" size="sm">
                  View all
                </Button>
              </CardAction>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Study</TableHead>
                    <TableHead>Owner</TableHead>
                    <TableHead>Sessions</TableHead>
                    <TableHead>Progress</TableHead>
                    <TableHead className="text-right">Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {STUDIES.map((s) => (
                    <TableRow key={s.name}>
                      <TableCell className="font-medium">{s.name}</TableCell>
                      <TableCell>
                        <Avatar className="size-24">
                          <AvatarFallback className="type-label">{s.owner}</AvatarFallback>
                        </Avatar>
                      </TableCell>
                      <TableCell>{s.sessions}</TableCell>
                      <TableCell>
                        <Progress value={s.progress} className="w-[120px]" />
                      </TableCell>
                      <TableCell className="text-right">
                        <Badge variant={s.tone}>{s.status}</Badge>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </div>
      </SidebarInset>
    </SidebarProvider>
  );
}
