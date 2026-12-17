// Live examples shown on each component's docs page.
// Moved here from the old one-page preview (v0.2).
import * as React from "react";
import { Area, AreaChart, Bar, BarChart, CartesianGrid, XAxis } from "recharts";
import {
  BoldIcon, ItalicIcon, UnderlineIcon, ChevronsUpDownIcon, CopyIcon, CreditCardIcon, FileTextIcon, HomeIcon, InboxIcon, LogOutIcon,
  MailIcon, PlusIcon, SearchIcon, SettingsIcon, SparklesIcon, UserIcon, CalendarIcon, FolderIcon, ArrowUpIcon, ChevronDownIcon, ChartBarIcon,
  InfoIcon, CircleAlertIcon, CircleCheckIcon, TriangleAlertIcon, ArrowRightIcon, Trash2Icon,
} from "lucide-react";
import { Row } from "@/docs/ui";
import {
  Accordion, AccordionContent, AccordionItem, AccordionTrigger,
  AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger,
  AspectRatio, Avatar, AvatarFallback, Badge, Breadcrumb, BreadcrumbEllipsis, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator,
  Button, ButtonGroup, ButtonGroupSeparator, ButtonGroupText, Calendar, Card, CardContent, Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious,
  ChartContainer, ChartLegend, ChartLegendContent, ChartTooltip, ChartTooltipContent, type ChartConfig, Checkbox, Collapsible, CollapsibleContent, CollapsibleTrigger,
  Combobox, Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList, CommandSeparator, CommandShortcut,
  ContextMenu, ContextMenuContent, ContextMenuItem, ContextMenuSeparator, ContextMenuShortcut, ContextMenuTrigger, ContextMenuCheckboxItem,
  DatePicker, Drawer, DrawerClose, DrawerContent, DrawerDescription, DrawerFooter, DrawerHeader, DrawerTitle, DrawerTrigger,
  DropdownMenu, DropdownMenuCheckboxItem, DropdownMenuContent, DropdownMenuGroup, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuShortcut, DropdownMenuTrigger,
  Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle, Field, FieldLabel,
  HoverCard, HoverCardContent, HoverCardTrigger, Input, InputGroup, InputGroupAddon, InputGroupButton, InputGroupInput, InputGroupText, InputGroupTextarea,
  InputOTP, InputOTPGroup, InputOTPSeparator, InputOTPSlot, Item, ItemActions, ItemContent, ItemDescription, ItemGroup, ItemMedia, ItemSeparator, ItemTitle, Kbd, KbdGroup, Label,
  Menubar, MenubarContent, MenubarItem, MenubarMenu, MenubarSeparator, MenubarShortcut, MenubarTrigger,
  NavigationMenu, NavigationMenuContent, NavigationMenuItem, NavigationMenuLink, NavigationMenuList, NavigationMenuTrigger, navigationMenuTriggerStyle,
  Pagination, PaginationContent, PaginationEllipsis, PaginationItem, PaginationLink, PaginationNext, PaginationPrevious,
  Popover, PopoverContent, PopoverTrigger, Progress, RadioGroup, RadioGroupItem, ResizableHandle, ResizablePanel, ResizablePanelGroup, ScrollArea,
  Separator, Sheet, SheetContent, SheetDescription, SheetFooter, SheetHeader, SheetTitle, SheetTrigger,
  Sidebar, SidebarContent, SidebarFooter, SidebarGroup, SidebarGroupContent, SidebarGroupLabel, SidebarHeader, SidebarInset, SidebarMenu, SidebarMenuBadge,
  SidebarMenuButton, SidebarMenuItem, SidebarProvider, SidebarTrigger, Skeleton, Slider, Spinner,
  Table, TableBody, TableCaption, TableCell, TableHead, TableHeader, TableRow, Textarea, Toggle, ToggleGroup, ToggleGroupItem, toast,
} from "@/index";
import {
  Alert, AlertDescription, AlertTitle, CardAction, CardDescription, CardFooter, CardHeader, CardTitle,
  Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger,
  FieldDescription, FieldError, FieldGroup, Select, SelectContent, SelectGroup, SelectItem, SelectLabel, SelectTrigger, SelectValue,
  Switch, Tabs, TabsContent, TabsList, TabsTrigger, Tooltip, TooltipContent, TooltipTrigger,
} from "@/index";


const invoices = [
  { id: "INV-2041", client: "Parul Studio", status: "Paid", amount: "£1,200.00" },
  { id: "INV-2042", client: "Oat & Ink", status: "Pending", amount: "£640.00" },
  { id: "INV-2043", client: "Ember Labs", status: "Overdue", amount: "£2,150.00" },
];
const statusVariant = { Paid: "success", Pending: "warning", Overdue: "destructive" } as const;

const chartData = [
  { month: "Jul", requests: 186, automated: 80 }, { month: "Aug", requests: 305, automated: 200 }, { month: "Sep", requests: 237, automated: 120 },
  { month: "Oct", requests: 273, automated: 190 }, { month: "Nov", requests: 209, automated: 130 }, { month: "Dec", requests: 314, automated: 240 },
];
const chartConfig = { requests: { label: "Requests", color: "var(--chart-1)" }, automated: { label: "Automated", color: "var(--chart-2)" } } satisfies ChartConfig;

function Frame({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <div className={`rounded-lg border border-border bg-card p-24 ${className}`}>{children}</div>;
}

export const EXAMPLES: Record<string, React.FC> = {
  "label": () => (
    <div className="flex max-w-[360px] flex-col gap-16">
      <div className="flex flex-col gap-8"><Label htmlFor="lbl-name">Client name</Label><Input id="lbl-name" placeholder="Oat & Ink" /></div>
      <div className="flex items-center gap-8"><Checkbox id="lbl-terms" /><Label htmlFor="lbl-terms">I agree to the payment terms</Label></div>
    </div>
  ),
  "button": () => (
    <>
      <Row label="variant">
        <Button>Default</Button>
        <Button variant="secondary">Secondary</Button>
        <Button variant="outline">Outline</Button>
        <Button variant="ghost">Ghost</Button>
        <Button variant="link">Link</Button>
        <Button variant="destructive"><Trash2Icon />Delete</Button>
        <Button variant="ai"><SparklesIcon />Summarise</Button>
      </Row>
      <Row label="size">
        <Button size="sm">Small</Button>
        <Button>Default</Button>
        <Button size="lg">Large</Button>
        <Button size="icon" aria-label="Add"><PlusIcon /></Button>
      </Row>
      <Row label="disabled">
        <Button disabled>Default</Button>
        <Button variant="outline" disabled>Outline</Button>
      </Row>

    </>
  ),
  "input": () => (
    <>
      <FieldGroup className="max-w-[360px]">
        <Field>
          <FieldLabel htmlFor="email">Email</FieldLabel>
          <Input id="email" type="email" placeholder="you@parul.studio" />
          <FieldDescription>We'll only use this for receipts.</FieldDescription>
        </Field>
        <Field data-invalid="true">
          <FieldLabel htmlFor="amount">Amount</FieldLabel>
          <Input id="amount" defaultValue="-20" aria-invalid="true" />
          <FieldError>Enter an amount above £0.</FieldError>
        </Field>
        <Field>
          <FieldLabel htmlFor="locked">Workspace ID</FieldLabel>
          <Input id="locked" value="ws_8f3k2" disabled readOnly className="type-data" />
        </Field>
      </FieldGroup>

    </>
  ),
  "checkbox": () => (
    <>
      <div className="flex flex-col gap-12">
        <div className="flex items-center gap-8"><Checkbox id="c1" defaultChecked /><Label htmlFor="c1">Email me a weekly summary</Label></div>
        <div className="flex items-center gap-8"><Checkbox id="c2" /><Label htmlFor="c2">Include archived projects</Label></div>
        <div className="flex items-center gap-8"><Checkbox id="c3" disabled /><Label htmlFor="c3">Share with team (admins only)</Label></div>
      </div>

    </>
  ),
  "badge": () => (
    <>
      <Row>
        <Badge>Default</Badge>
        <Badge variant="secondary">Secondary</Badge>
        <Badge variant="outline">Outline</Badge>
        <Badge variant="destructive">Overdue</Badge>
        <Badge variant="success"><CircleCheckIcon />Paid</Badge>
        <Badge variant="warning">Pending</Badge>
        <Badge variant="info">New</Badge>
        <Badge variant="ai"><SparklesIcon />AI summary</Badge>
      </Row>

    </>
  ),
  "card": () => (
    <>
      <div className="grid gap-24 sm:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Invoice review</CardTitle>
            <CardDescription>3 invoices need a second look.</CardDescription>
            <CardAction><Badge variant="warning">Pending</Badge></CardAction>
          </CardHeader>
          <CardContent>
            <div className="type-display">£1,284</div>
            <div className="type-small text-muted-foreground">Due this week</div>
          </CardContent>
          <CardFooter>
            <Button size="sm">Review<ArrowRightIcon /></Button>
            <Button size="sm" variant="ghost">Later</Button>
          </CardFooter>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Create project</CardTitle>
            <CardDescription>Start a new workspace for a client.</CardDescription>
          </CardHeader>
          <CardContent>
            <Field>
              <FieldLabel htmlFor="pname">Project name</FieldLabel>
              <Input id="pname" placeholder="Parul Studio website" />
            </Field>
          </CardContent>
          <CardFooter className="justify-end">
            <Button variant="outline">Cancel</Button>
            <Button>Create</Button>
          </CardFooter>
        </Card>
      </div>

    </>
  ),
  "alert": () => (
    <>
      <div className="flex max-w-[560px] flex-col gap-12">
        <Alert><InfoIcon /><AlertTitle>Heads up</AlertTitle><AlertDescription>Your plan renews on 1 January.</AlertDescription></Alert>
        <Alert variant="destructive"><CircleAlertIcon /><AlertTitle>Payment failed</AlertTitle><AlertDescription>Check your card details and try again.</AlertDescription></Alert>
        <Alert variant="success"><CircleCheckIcon /><AlertTitle>Saved</AlertTitle><AlertDescription>All changes are saved.</AlertDescription></Alert>
        <Alert variant="warning"><TriangleAlertIcon /><AlertTitle>Almost full</AlertTitle><AlertDescription>You've used 90% of your storage.</AlertDescription></Alert>
        <Alert variant="ai"><SparklesIcon /><AlertTitle>AI summary</AlertTitle><AlertDescription>Spending is up 12% on last week, mostly from travel.</AlertDescription></Alert>
      </div>

    </>
  ),
  "select": () => (
    <>
      <Row>
        <Select defaultValue="week">
          <SelectTrigger className="w-[200px]"><SelectValue /></SelectTrigger>
          <SelectContent>
            <SelectGroup>
              <SelectLabel>Period</SelectLabel>
              <SelectItem value="day">Today</SelectItem>
              <SelectItem value="week">This week</SelectItem>
              <SelectItem value="month">This month</SelectItem>
            </SelectGroup>
          </SelectContent>
        </Select>
        <Select>
          <SelectTrigger size="sm" className="w-[200px]"><SelectValue placeholder="Choose a currency" /></SelectTrigger>
          <SelectContent>
            <SelectItem value="gbp">£ GBP</SelectItem>
            <SelectItem value="eur">€ EUR</SelectItem>
            <SelectItem value="inr">₹ INR</SelectItem>
          </SelectContent>
        </Select>
      </Row>

    </>
  ),
  "switch": () => (
    <>
      <div className="flex flex-col gap-12">
        <div className="flex items-center gap-8"><Switch id="s1" defaultChecked /><Label htmlFor="s1">Notifications</Label></div>
        <div className="flex items-center gap-8"><Switch id="s2" /><Label htmlFor="s2">Compact tables</Label></div>
        <div className="flex items-center gap-8"><Switch id="s3" disabled /><Label htmlFor="s3">Beta features</Label></div>
      </div>

    </>
  ),
  "tabs": () => (
    <>
      <Tabs defaultValue="overview" className="max-w-[480px]">
        <TabsList>
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="invoices">Invoices</TabsTrigger>
          <TabsTrigger value="settings">Settings</TabsTrigger>
        </TabsList>
        <TabsContent value="overview"><Card><CardContent className="type-body text-muted-foreground">Requests handled by your tools this week.</CardContent></Card></TabsContent>
        <TabsContent value="invoices"><Card><CardContent className="type-body text-muted-foreground">INV-2041 · INV-2042 · INV-2043</CardContent></Card></TabsContent>
        <TabsContent value="settings"><Card><CardContent className="type-body text-muted-foreground">Workspace settings live here.</CardContent></Card></TabsContent>
      </Tabs>

    </>
  ),
  "dialog": () => (
    <>
      <Dialog>
        <DialogTrigger asChild><Button variant="outline">Open dialog</Button></DialogTrigger>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Archive project?</DialogTitle>
            <DialogDescription>Parul Studio website will move to Archive. You can restore it any time.</DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <DialogClose asChild><Button variant="outline">Cancel</Button></DialogClose>
            <DialogClose asChild><Button>Archive</Button></DialogClose>
          </DialogFooter>
        </DialogContent>
      </Dialog>

    </>
  ),
  "tooltip": () => (
    <>
      <Row>
        <Tooltip>
          <TooltipTrigger asChild><Button variant="outline" size="icon" aria-label="Add"><PlusIcon /></Button></TooltipTrigger>
          <TooltipContent>Add to library</TooltipContent>
        </Tooltip>
        <Tooltip>
          <TooltipTrigger asChild><Button variant="ai"><SparklesIcon />Summarise</Button></TooltipTrigger>
          <TooltipContent side="bottom">Uses AI to summarise this page</TooltipContent>
        </Tooltip>
      </Row>

    </>
  ),
  "textarea": () => (
    <>
      <Field className="max-w-[420px]">
        <FieldLabel htmlFor="notes">Notes for the client</FieldLabel>
        <Textarea id="notes" placeholder="Thanks for your order…" />
      </Field>

    </>
  ),
  "radio-group": () => (
    <>
      <RadioGroup defaultValue="monthly">
        <div className="flex items-center gap-8"><RadioGroupItem value="monthly" id="r1" /><Label htmlFor="r1">Monthly</Label></div>
        <div className="flex items-center gap-8"><RadioGroupItem value="yearly" id="r2" /><Label htmlFor="r2">Yearly (save 20%)</Label></div>
        <div className="flex items-center gap-8"><RadioGroupItem value="custom" id="r3" disabled /><Label htmlFor="r3">Custom (contact us)</Label></div>
      </RadioGroup>

    </>
  ),
  "dropdown-menu": () => (
    <>
      <DropdownMenu>
        <DropdownMenuTrigger asChild><Button variant="outline">Account<ChevronDownIcon /></Button></DropdownMenuTrigger>
        <DropdownMenuContent className="w-[224px]" align="start">
          <DropdownMenuLabel>My account</DropdownMenuLabel>
          <DropdownMenuGroup>
            <DropdownMenuItem><UserIcon />Profile<DropdownMenuShortcut>⇧⌘P</DropdownMenuShortcut></DropdownMenuItem>
            <DropdownMenuItem><CreditCardIcon />Billing<DropdownMenuShortcut>⌘B</DropdownMenuShortcut></DropdownMenuItem>
            <DropdownMenuItem><SettingsIcon />Settings<DropdownMenuShortcut>⌘,</DropdownMenuShortcut></DropdownMenuItem>
          </DropdownMenuGroup>
          <DropdownMenuSeparator />
          <DropdownMenuCheckboxItem checked>Show weekends</DropdownMenuCheckboxItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem variant="destructive"><LogOutIcon />Log out</DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>

    </>
  ),
  "avatar": () => (
    <>
      <Row>
        <Avatar><AvatarFallback>PS</AvatarFallback></Avatar>
        <Avatar className="size-40"><AvatarFallback>OI</AvatarFallback></Avatar>
        <Avatar className="size-48"><AvatarFallback className="bg-ai-soft text-ai-soft-foreground">AI</AvatarFallback></Avatar>
        <div className="flex -space-x-8 *:data-[slot=avatar]:border-2 *:data-[slot=avatar]:border-background">
          <Avatar><AvatarFallback>PS</AvatarFallback></Avatar><Avatar><AvatarFallback>MK</AvatarFallback></Avatar><Avatar><AvatarFallback>+3</AvatarFallback></Avatar>
        </div>
      </Row>

    </>
  ),
  "separator": () => (
    <>
      <div className="max-w-[320px]">
        <div className="type-body-strong">Parul's Design System</div>
        <div className="type-small text-muted-foreground">Tokens, components, docs.</div>
        <Separator className="my-16" />
        <div className="flex h-20 items-center gap-12 type-body">Blog<Separator orientation="vertical" />Docs<Separator orientation="vertical" />Source</div>
      </div>

    </>
  ),
  "skeleton": () => (
    <>
      <div className="flex items-center gap-16">
        <Skeleton className="size-48 rounded-full" />
        <div className="flex flex-col gap-8"><Skeleton className="h-16 w-[240px]" /><Skeleton className="h-16 w-[180px]" /></div>
      </div>

    </>
  ),
  "spinner": () => (
    <>
      <Row><Spinner /><Button disabled><Spinner />Saving</Button><Button variant="outline" disabled><Spinner />Loading</Button></Row>

    </>
  ),
  "kbd": () => (
    <>
      <Row><KbdGroup><Kbd>⌘</Kbd><Kbd>K</Kbd></KbdGroup><span className="type-small text-muted-foreground">to search</span><Kbd>Esc</Kbd></Row>

    </>
  ),
  "progress": function Example() {
    const [progress, setProgress] = React.useState(64);
    return (
      <>
        <div className="flex max-w-[420px] flex-col gap-12">
          <Progress value={progress} />
          <Row><Button size="sm" variant="outline" onClick={() => setProgress((p) => Math.max(0, p - 16))}>−</Button><span className="type-data">{progress}%</span><Button size="sm" variant="outline" onClick={() => setProgress((p) => Math.min(100, p + 16))}>+</Button></Row>
        </div>

      </>
    );
  },
  "slider": () => (
    <>
      <div className="flex max-w-[420px] flex-col gap-24">
        <Slider defaultValue={[40]} max={100} step={1} />
        <Slider defaultValue={[20, 80]} max={100} step={5} />
      </div>

    </>
  ),
  "toggle": () => (
    <>
      <Row label="toggle">
        <Toggle aria-label="Bold"><BoldIcon /></Toggle>
        <Toggle variant="outline" aria-label="Italic" defaultPressed><ItalicIcon /></Toggle>
        <Toggle variant="outline"><SparklesIcon />AI suggestions</Toggle>
      </Row>
      <Row label="toggle group">
        <ToggleGroup type="multiple" variant="outline" defaultValue={["bold"]}>
          <ToggleGroupItem value="bold" aria-label="Bold"><BoldIcon /></ToggleGroupItem>
          <ToggleGroupItem value="italic" aria-label="Italic"><ItalicIcon /></ToggleGroupItem>
          <ToggleGroupItem value="underline" aria-label="Underline"><UnderlineIcon /></ToggleGroupItem>
        </ToggleGroup>
        <ToggleGroup type="single" defaultValue="week">
          <ToggleGroupItem value="day">Day</ToggleGroupItem><ToggleGroupItem value="week">Week</ToggleGroupItem><ToggleGroupItem value="month">Month</ToggleGroupItem>
        </ToggleGroup>
      </Row>

    </>
  ),
  "accordion": () => (
    <>
      <Accordion type="single" collapsible defaultValue="a1" className="max-w-[560px]">
        <AccordionItem value="a1"><AccordionTrigger>What's included in the plan?</AccordionTrigger><AccordionContent>Unlimited invoices, 3 team members and AI summaries for every client.</AccordionContent></AccordionItem>
        <AccordionItem value="a2"><AccordionTrigger>Can I change plans later?</AccordionTrigger><AccordionContent>Yes. Changes take effect at the next billing date.</AccordionContent></AccordionItem>
        <AccordionItem value="a3"><AccordionTrigger>How do refunds work?</AccordionTrigger><AccordionContent>Refunds go back to the original card within 5 working days.</AccordionContent></AccordionItem>
      </Accordion>

    </>
  ),
  "collapsible": () => (
    <>
      <Collapsible className="flex max-w-[360px] flex-col gap-8">
        <div className="flex items-center justify-between gap-16">
          <span className="type-body-strong">3 linked accounts</span>
          <CollapsibleTrigger asChild><Button variant="ghost" size="icon" className="size-control-sm"><ChevronsUpDownIcon /><span className="sr-only">Toggle</span></Button></CollapsibleTrigger>
        </div>
        <div className="rounded-md border border-border px-16 py-8 type-data">Monzo ·· 4102</div>
        <CollapsibleContent className="flex flex-col gap-8">
          <div className="rounded-md border border-border px-16 py-8 type-data">Starling ·· 9917</div>
          <div className="rounded-md border border-border px-16 py-8 type-data">HDFC ·· 2208</div>
        </CollapsibleContent>
      </Collapsible>

    </>
  ),
  "breadcrumb": () => (
    <>
      <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbItem><BreadcrumbLink href="#/components/breadcrumb">Home</BreadcrumbLink></BreadcrumbItem><BreadcrumbSeparator />
          <BreadcrumbItem><BreadcrumbEllipsis /></BreadcrumbItem><BreadcrumbSeparator />
          <BreadcrumbItem><BreadcrumbLink href="#/components/breadcrumb">Invoices</BreadcrumbLink></BreadcrumbItem><BreadcrumbSeparator />
          <BreadcrumbItem><BreadcrumbPage>INV-2041</BreadcrumbPage></BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

    </>
  ),
  "pagination": () => (
    <>
      <Pagination className="justify-start">
        <PaginationContent>
          <PaginationItem><PaginationPrevious href="#/components/pagination" /></PaginationItem>
          <PaginationItem><PaginationLink href="#/components/pagination">1</PaginationLink></PaginationItem>
          <PaginationItem><PaginationLink href="#/components/pagination" isActive>2</PaginationLink></PaginationItem>
          <PaginationItem><PaginationLink href="#/components/pagination">3</PaginationLink></PaginationItem>
          <PaginationItem><PaginationEllipsis /></PaginationItem>
          <PaginationItem><PaginationNext href="#/components/pagination" /></PaginationItem>
        </PaginationContent>
      </Pagination>

    </>
  ),
  "table": () => (
    <>
      <Frame className="p-8">
        <Table>
          <TableCaption>Invoices this month</TableCaption>
          <TableHeader><TableRow><TableHead className="w-[40px]"><Checkbox aria-label="Select all" /></TableHead><TableHead>Invoice</TableHead><TableHead>Client</TableHead><TableHead>Status</TableHead><TableHead className="text-right">Amount</TableHead></TableRow></TableHeader>
          <TableBody>
            {invoices.map((i) => (
              <TableRow key={i.id}>
                <TableCell><Checkbox aria-label={`Select ${i.id}`} /></TableCell>
                <TableCell className="type-data">{i.id}</TableCell><TableCell>{i.client}</TableCell>
                <TableCell><Badge variant={statusVariant[i.status as keyof typeof statusVariant]}>{i.status}</Badge></TableCell>
                <TableCell className="text-right tabular-nums">{i.amount}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Frame>

    </>
  ),
  "empty": () => (
    <>
      <Empty>
        <EmptyHeader>
          <EmptyMedia variant="icon"><FolderIcon /></EmptyMedia>
          <EmptyTitle>No projects yet</EmptyTitle>
          <EmptyDescription>Create your first project to start sending invoices.</EmptyDescription>
        </EmptyHeader>
        <EmptyContent><Button><PlusIcon />Create project</Button></EmptyContent>
      </Empty>

    </>
  ),
  "item": () => (
    <>
      <div className="flex max-w-[520px] flex-col gap-16">
        <Item variant="outline">
          <ItemMedia variant="icon"><MailIcon /></ItemMedia>
          <ItemContent><ItemTitle>Email receipts</ItemTitle><ItemDescription>Send a receipt to the client after every payment.</ItemDescription></ItemContent>
          <ItemActions><Button size="sm" variant="outline">Set up</Button></ItemActions>
        </Item>
        <ItemGroup>
          {["Parul Sharma", "Mira Kapoor"].map((n, i) => (
            <React.Fragment key={n}>
              {i > 0 && <ItemSeparator />}
              <Item size="sm"><ItemMedia><Avatar><AvatarFallback>{n.split(" ").map((x) => x[0]).join("")}</AvatarFallback></Avatar></ItemMedia><ItemContent><ItemTitle>{n}</ItemTitle><ItemDescription>{i ? "Editor" : "Owner"}</ItemDescription></ItemContent></Item>
            </React.Fragment>
          ))}
        </ItemGroup>
      </div>

    </>
  ),
  "popover": () => (
    <>
      <Popover>
        <PopoverTrigger asChild><Button variant="outline">Set budget</Button></PopoverTrigger>
        <PopoverContent>
          <div className="flex flex-col gap-12">
            <div><div className="type-body-strong">Monthly budget</div><div className="type-small text-muted-foreground">You'll get an alert at 90%.</div></div>
            <Field><FieldLabel htmlFor="budget">Amount</FieldLabel><Input id="budget" defaultValue="£2,000" /></Field>
          </div>
        </PopoverContent>
      </Popover>

    </>
  ),
  "hover-card": () => (
    <>
      <HoverCard>
        <HoverCardTrigger asChild><a href="#/components/hover-card" className="type-body-strong underline underline-offset-4">@parulstudio</a></HoverCardTrigger>
        <HoverCardContent>
          <div className="flex gap-12"><Avatar><AvatarFallback>PS</AvatarFallback></Avatar><div><div className="type-body-strong">Parul Studio</div><div className="type-small text-muted-foreground">Product design for fintech and SaaS. Joined December 2026.</div></div></div>
        </HoverCardContent>
      </HoverCard>

    </>
  ),
  "sheet": () => (
    <>
      <Row>
        {(["right", "left"] as const).map((side) => (
          <Sheet key={side}>
            <SheetTrigger asChild><Button variant="outline">Open {side}</Button></SheetTrigger>
            <SheetContent side={side}>
              <SheetHeader><SheetTitle>Edit client</SheetTitle><SheetDescription>Changes are saved when you click Save.</SheetDescription></SheetHeader>
              <div className="flex flex-col gap-16 px-24"><Field><FieldLabel htmlFor={`n-${side}`}>Name</FieldLabel><Input id={`n-${side}`} defaultValue="Oat & Ink" /></Field></div>
              <SheetFooter><Button>Save</Button></SheetFooter>
            </SheetContent>
          </Sheet>
        ))}
      </Row>

    </>
  ),
  "drawer": () => (
    <>
      <Drawer>
        <DrawerTrigger asChild><Button variant="outline">Open drawer</Button></DrawerTrigger>
        <DrawerContent>
          <div className="mx-auto w-full max-w-[384px]">
            <DrawerHeader><DrawerTitle>Daily goal</DrawerTitle><DrawerDescription>Set how many invoices to review each day.</DrawerDescription></DrawerHeader>
            <div className="p-16 text-center type-display">12</div>
            <DrawerFooter><Button>Save goal</Button><DrawerClose asChild><Button variant="outline">Cancel</Button></DrawerClose></DrawerFooter>
          </div>
        </DrawerContent>
      </Drawer>

    </>
  ),
  "alert-dialog": () => (
    <>
      <AlertDialog>
        <AlertDialogTrigger asChild><Button variant="destructive">Delete workspace</Button></AlertDialogTrigger>
        <AlertDialogContent>
          <AlertDialogHeader><AlertDialogTitle>Delete this workspace?</AlertDialogTitle><AlertDialogDescription>All projects and invoices in it are deleted for good. This can't be undone.</AlertDialogDescription></AlertDialogHeader>
          <AlertDialogFooter><AlertDialogCancel>Cancel</AlertDialogCancel><AlertDialogAction className="bg-destructive text-destructive-foreground hover:bg-destructive/90">Delete</AlertDialogAction></AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

    </>
  ),
  "toast": () => (
    <>
      <Row>
        <Button variant="outline" onClick={() => toast("Invoice sent", { description: "INV-2041 to Parul Studio" })}>Show toast</Button>
        <Button variant="outline" onClick={() => toast.success("Payment received")}>Success</Button>
        <Button variant="outline" onClick={() => toast("Draft deleted", { action: { label: "Undo", onClick: () => {} } })}>With action</Button>
      </Row>

    </>
  ),
  "command": () => (
    <>
      <Command className="max-w-[420px] border border-border shadow-md">
        <CommandInput placeholder="Type a command or search…" />
        <CommandList>
          <CommandEmpty>No results found.</CommandEmpty>
          <CommandGroup heading="Suggestions">
            <CommandItem><CalendarIcon />Calendar</CommandItem>
            <CommandItem><SparklesIcon className="text-ai-text" />Summarise with AI</CommandItem>
            <CommandItem><FileTextIcon />New invoice<CommandShortcut>⌘N</CommandShortcut></CommandItem>
          </CommandGroup>
          <CommandSeparator />
          <CommandGroup heading="Settings">
            <CommandItem><UserIcon />Profile<CommandShortcut>⌘P</CommandShortcut></CommandItem>
            <CommandItem><SettingsIcon />Settings<CommandShortcut>⌘,</CommandShortcut></CommandItem>
          </CommandGroup>
        </CommandList>
      </Command>

    </>
  ),
  "combobox": () => (
    <>
      <Combobox
        placeholder="Choose a client…"
        searchPlaceholder="Search clients…"
        options={[{ value: "ps", label: "Parul Studio" }, { value: "oi", label: "Oat & Ink" }, { value: "el", label: "Ember Labs" }, { value: "nq", label: "Northquay" }]}
      />

    </>
  ),
  "context-menu": () => (
    <>
      <ContextMenu>
        <ContextMenuTrigger className="flex h-[120px] w-[300px] items-center justify-center rounded-lg border border-dashed border-border type-body text-muted-foreground">Right-click here</ContextMenuTrigger>
        <ContextMenuContent className="w-[224px]">
          <ContextMenuItem><CopyIcon />Duplicate<ContextMenuShortcut>⌘D</ContextMenuShortcut></ContextMenuItem>
          <ContextMenuItem><SparklesIcon />Summarise</ContextMenuItem>
          <ContextMenuCheckboxItem checked>Pin to top</ContextMenuCheckboxItem>
          <ContextMenuSeparator />
          <ContextMenuItem variant="destructive">Delete</ContextMenuItem>
        </ContextMenuContent>
      </ContextMenu>

    </>
  ),
  "menubar": () => (
    <>
      <Menubar className="w-fit">
        {[["File", ["New invoice", "Open…", "Export PDF"]], ["Edit", ["Undo", "Redo", "Find"]], ["View", ["Show sidebar", "Zoom in", "Zoom out"]]].map(([m, items]) => (
          <MenubarMenu key={m as string}>
            <MenubarTrigger>{m as string}</MenubarTrigger>
            <MenubarContent>
              {(items as string[]).map((it, i) => (
                <React.Fragment key={it}>{i === 2 && <MenubarSeparator />}<MenubarItem>{it}{i === 0 && <MenubarShortcut>⌘N</MenubarShortcut>}</MenubarItem></React.Fragment>
              ))}
            </MenubarContent>
          </MenubarMenu>
        ))}
      </Menubar>

    </>
  ),
  "navigation-menu": () => (
    <>
      <NavigationMenu viewport={false}>
        <NavigationMenuList>
          <NavigationMenuItem>
            <NavigationMenuTrigger>Product</NavigationMenuTrigger>
            <NavigationMenuContent>
              <ul className="grid w-[400px] grid-cols-2 gap-4">
                {[["Invoices", "Create and send in seconds."], ["Payments", "Get paid by card or bank."], ["AI summaries", "Know where money goes."], ["Reports", "Monthly numbers, done."]].map(([t, d]) => (
                  <li key={t}><NavigationMenuLink href="#/components/navigation-menu"><div className="type-body-strong">{t}</div><div className="type-small text-muted-foreground">{d}</div></NavigationMenuLink></li>
                ))}
              </ul>
            </NavigationMenuContent>
          </NavigationMenuItem>
          <NavigationMenuItem><NavigationMenuLink href="#/components/navigation-menu" className={navigationMenuTriggerStyle()}>Pricing</NavigationMenuLink></NavigationMenuItem>
          <NavigationMenuItem><NavigationMenuLink href="#/components/navigation-menu" className={navigationMenuTriggerStyle()}>Docs</NavigationMenuLink></NavigationMenuItem>
        </NavigationMenuList>
      </NavigationMenu>

    </>
  ),
  "sidebar": () => (
    <>
      <div className="h-[420px] overflow-hidden rounded-lg border border-border [transform:translateZ(0)]">
        <SidebarProvider className="min-h-0 h-full">
          <Sidebar collapsible="icon" className="absolute h-full">
            <SidebarHeader>
              <SidebarMenu><SidebarMenuItem><SidebarMenuButton size="lg"><div className="flex size-32 items-center justify-center rounded-md bg-sidebar-primary text-sidebar-primary-foreground type-body-strong">P</div><div className="flex flex-col"><span className="type-body-strong">Parul Studio</span><span className="type-small text-muted-foreground">Pro plan</span></div></SidebarMenuButton></SidebarMenuItem></SidebarMenu>
            </SidebarHeader>
            <SidebarContent>
              <SidebarGroup>
                <SidebarGroupLabel>Workspace</SidebarGroupLabel>
                <SidebarGroupContent>
                  <SidebarMenu>
                    {[[HomeIcon, "Home", true], [InboxIcon, "Inbox", false, "4"], [FileTextIcon, "Invoices", false], [ChartBarIcon, "Reports", false], [SettingsIcon, "Settings", false]].map(([Icon, label, active, badge]) => {
                      const I = Icon as typeof HomeIcon;
                      return (
                        <SidebarMenuItem key={label as string}>
                          <SidebarMenuButton isActive={active as boolean} tooltip={label as string}><I /><span>{label as string}</span></SidebarMenuButton>
                          {badge && <SidebarMenuBadge>{badge as string}</SidebarMenuBadge>}
                        </SidebarMenuItem>
                      );
                    })}
                  </SidebarMenu>
                </SidebarGroupContent>
              </SidebarGroup>
            </SidebarContent>
            <SidebarFooter><SidebarMenu><SidebarMenuItem><SidebarMenuButton><Avatar className="size-20"><AvatarFallback className="text-[10px]">PS</AvatarFallback></Avatar><span>Parul Sharma</span></SidebarMenuButton></SidebarMenuItem></SidebarMenu></SidebarFooter>
          </Sidebar>
          <SidebarInset className="min-h-0">
            <header className="flex h-48 items-center gap-8 border-b border-border px-12"><SidebarTrigger /><Separator orientation="vertical" className="h-16" /><span className="type-body-strong">Home</span></header>
            <div className="grid flex-1 grid-cols-3 gap-12 p-16">{[1, 2, 3].map((n) => <Skeleton key={n} className="h-[96px]" />)}<Skeleton className="col-span-3 h-[160px]" /></div>
          </SidebarInset>
        </SidebarProvider>
      </div>

    </>
  ),
  "calendar": function Example() {
    const [date, setDate] = React.useState<Date | undefined>(new Date(2026, 11, 17));
    return (
      <>
        <Calendar mode="single" selected={date} onSelect={setDate} defaultMonth={new Date(2026, 11, 1)} className="w-fit rounded-lg border border-border shadow-sm" />

      </>
    );
  },
  "date-picker": () => (
    <>
      <DatePicker />

    </>
  ),
  "input-otp": function Example() {
    const [otp, setOtp] = React.useState("2041");
    return (
      <>
        <InputOTP maxLength={6} value={otp} onChange={setOtp}>
          <InputOTPGroup><InputOTPSlot index={0} /><InputOTPSlot index={1} /><InputOTPSlot index={2} /></InputOTPGroup>
          <InputOTPSeparator />
          <InputOTPGroup><InputOTPSlot index={3} /><InputOTPSlot index={4} /><InputOTPSlot index={5} /></InputOTPGroup>
        </InputOTP>

      </>
    );
  },
  "input-group": () => (
    <>
      <div className="flex max-w-[420px] flex-col gap-16">
        <InputGroup><InputGroupInput placeholder="Search invoices…" /><InputGroupAddon><SearchIcon /></InputGroupAddon><InputGroupAddon align="inline-end">12 results</InputGroupAddon></InputGroup>
        <InputGroup><InputGroupAddon><InputGroupText>£</InputGroupText></InputGroupAddon><InputGroupInput placeholder="0.00" /><InputGroupAddon align="inline-end"><InputGroupText>GBP</InputGroupText></InputGroupAddon></InputGroup>
        <InputGroup>
          <InputGroupTextarea placeholder="Ask AI about your spending…" />
          <InputGroupAddon align="block-end"><InputGroupButton variant="outline" className="rounded-full" size="icon"><PlusIcon /></InputGroupButton><InputGroupButton variant="ai" className="ml-auto rounded-full" size="icon"><ArrowUpIcon /><span className="sr-only">Send</span></InputGroupButton></InputGroupAddon>
        </InputGroup>
      </div>

    </>
  ),
  "button-group": () => (
    <>
      <Row>
        <ButtonGroup><Button variant="outline">Archive</Button><Button variant="outline">Report</Button><Button variant="outline">Snooze</Button></ButtonGroup>
        <ButtonGroup><ButtonGroupText>https://</ButtonGroupText><Input placeholder="parul.studio" className="w-[180px]" /></ButtonGroup>
        <ButtonGroup><Button>Send</Button><ButtonGroupSeparator className="bg-primary-foreground/30" /><Button size="icon" aria-label="More"><ChevronDownIcon /></Button></ButtonGroup>
      </Row>

    </>
  ),
  "carousel": () => (
    <>
      <div className="px-48">
        <Carousel className="w-full max-w-[320px]">
          <CarouselContent>
            {[1, 2, 3, 4, 5].map((n) => (
              <CarouselItem key={n}><Card><CardContent className="flex aspect-square items-center justify-center"><span className="type-display">{n}</span></CardContent></Card></CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious /><CarouselNext />
        </Carousel>
      </div>

    </>
  ),
  "chart": () => (
    <>
      <div className="grid gap-24 lg:grid-cols-2">
        <Frame>
          <div className="mb-12 type-body-strong">Requests per month</div>
          <ChartContainer config={chartConfig} className="h-[220px] w-full">
            <BarChart data={chartData} accessibilityLayer>
              <CartesianGrid vertical={false} />
              <XAxis dataKey="month" tickLine={false} axisLine={false} tickMargin={8} />
              <ChartTooltip cursor={false} content={<ChartTooltipContent />} />
              <ChartLegend content={<ChartLegendContent />} />
              <Bar dataKey="requests" fill="var(--color-requests)" radius={4} />
              <Bar dataKey="automated" fill="var(--color-automated)" radius={4} />
            </BarChart>
          </ChartContainer>
        </Frame>
        <Frame>
          <div className="mb-12 type-body-strong">Automated share</div>
          <ChartContainer config={chartConfig} className="h-[220px] w-full">
            <AreaChart data={chartData}>
              <CartesianGrid vertical={false} />
              <XAxis dataKey="month" tickLine={false} axisLine={false} tickMargin={8} />
              <ChartTooltip content={<ChartTooltipContent />} />
              <Area dataKey="requests" type="natural" fill="var(--color-requests)" fillOpacity={0.15} stroke="var(--color-requests)" />
              <Area dataKey="automated" type="natural" fill="var(--color-automated)" fillOpacity={0.3} stroke="var(--color-automated)" />
            </AreaChart>
          </ChartContainer>
        </Frame>
      </div>

    </>
  ),
  "resizable": () => (
    <>
      <ResizablePanelGroup direction="horizontal" className="max-w-[560px] rounded-lg border border-border bg-card" style={{ height: 200 }}>
        <ResizablePanel defaultSize={40}><div className="flex h-full items-center justify-center type-body-strong">Inbox</div></ResizablePanel>
        <ResizableHandle withHandle />
        <ResizablePanel defaultSize={60}><div className="flex h-full items-center justify-center type-body-strong">Message</div></ResizablePanel>
      </ResizablePanelGroup>

    </>
  ),
  "scroll-area": () => (
    <>
      <ScrollArea className="h-[200px] w-[240px] rounded-lg border border-border bg-card">
        <div className="p-16">
          <div className="mb-8 type-label text-muted-foreground">Tags</div>
          {Array.from({ length: 30 }, (_, i) => `v1.2.0-beta.${30 - i}`).map((t) => (
            <React.Fragment key={t}><div className="type-data">{t}</div><Separator className="my-8" /></React.Fragment>
          ))}
        </div>
      </ScrollArea>

    </>
  ),
  "aspect-ratio": () => (
    <>
      <div className="w-[360px]">
        <AspectRatio ratio={16 / 9} className="flex items-center justify-center rounded-lg bg-muted">
          <span className="type-data text-muted-foreground">16 : 9</span>
        </AspectRatio>
      </div>

    </>
  ),
};
