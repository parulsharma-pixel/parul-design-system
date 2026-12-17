// Picture-style Do / Don't examples for the 12 core components.
// Each pair is built from the real components, so it always matches the system.
import * as React from "react";
import { CircleAlertIcon, CircleCheckIcon, InfoIcon, PlusIcon, SparklesIcon, Trash2Icon, TriangleAlertIcon, XIcon } from "lucide-react";
import {
  Alert, AlertDescription, AlertTitle, Badge, Button, Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle, Checkbox,
  Field, FieldDescription, FieldError, FieldLabel, Input, Label, Select, SelectTrigger, SelectValue, Switch, Tabs, TabsList, TabsTrigger,
} from "@/index";
import { Rule, RulePair } from "@/docs/ui";

/** A still picture of a dialog (the real one covers the whole page). */
function DialogMock({ title, body, children }: { title: string; body: string; children: React.ReactNode }) {
  return (
    <div className="relative w-full max-w-[340px] rounded-lg border border-border bg-popover p-24 text-popover-foreground shadow-lg">
      <XIcon className="absolute top-16 right-16 size-icon text-muted-foreground" aria-hidden />
      <div className="type-h3">{title}</div>
      <p className="mt-8 type-body text-muted-foreground">{body}</p>
      <div className="mt-24 flex justify-end gap-8">{children}</div>
    </div>
  );
}

/** A still picture of a tooltip above a control. */
function TooltipMock({ text, children }: { text: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col items-center gap-6">
      <div className="max-w-[240px] rounded-md bg-primary px-12 py-6 type-small text-primary-foreground shadow-md">{text}</div>
      {children}
    </div>
  );
}

export const GUIDANCE: Record<string, React.FC> = {
  button: () => (
    <>
      <RulePair>
        <Rule kind="do" caption="One main action. The other is outline, so the eye knows where to go.">
          <div className="flex gap-8"><Button variant="outline">Cancel</Button><Button>Send invoice</Button></div>
        </Rule>
        <Rule kind="dont" caption="Two default buttons side by side compete for attention.">
          <div className="flex gap-8"><Button>Cancel</Button><Button>Send invoice</Button></div>
        </Rule>
      </RulePair>
      <RulePair>
        <Rule kind="do" caption="Ember (ai) only for actions that use AI.">
          <Button variant="ai"><SparklesIcon />Summarise</Button>
        </Rule>
        <Rule kind="dont" caption="Ember on an everyday action. It stops meaning “AI”.">
          <Button variant="ai"><PlusIcon />New invoice</Button>
        </Rule>
      </RulePair>
      <RulePair>
        <Rule kind="do" caption="Say what will happen.">
          <Button variant="destructive"><Trash2Icon />Delete project</Button>
        </Rule>
        <Rule kind="dont" caption="Vague words make people stop and think.">
          <Button>OK</Button>
        </Rule>
      </RulePair>
    </>
  ),
  input: () => (
    <>
      <RulePair>
        <Rule kind="do" caption="A label that stays visible, with a format hint underneath.">
          <Field className="w-[260px]">
            <FieldLabel htmlFor="g-due">Due date</FieldLabel>
            <Input id="g-due" placeholder="17/12/2026" />
            <FieldDescription>DD/MM/YYYY</FieldDescription>
          </Field>
        </Rule>
        <Rule kind="dont" caption="Placeholder as the only label: it disappears as soon as people type.">
          <Input className="w-[260px]" placeholder="Due date (DD/MM/YYYY)" aria-label="Due date" />
        </Rule>
      </RulePair>
      <RulePair>
        <Rule kind="do" caption="The error says how to fix it.">
          <Field data-invalid="true" className="w-[260px]">
            <FieldLabel htmlFor="g-amt">Amount</FieldLabel>
            <Input id="g-amt" defaultValue="-20" aria-invalid="true" />
            <FieldError>Enter an amount above £0.</FieldError>
          </Field>
        </Rule>
        <Rule kind="dont" caption="A red border with no words. People can't tell what's wrong.">
          <Field data-invalid="true" className="w-[260px]">
            <FieldLabel htmlFor="g-amt2">Amount</FieldLabel>
            <Input id="g-amt2" defaultValue="-20" aria-invalid="true" />
          </Field>
        </Rule>
      </RulePair>
    </>
  ),
  checkbox: () => (
    <RulePair>
      <Rule kind="do" caption="Positive wording: ticked means yes.">
        <div className="flex items-center gap-8"><Checkbox id="g-c1" defaultChecked /><Label htmlFor="g-c1">Email me a weekly summary</Label></div>
      </Rule>
      <Rule kind="dont" caption="Negative wording: people have to untangle what ticking does.">
        <div className="flex items-center gap-8"><Checkbox id="g-c2" /><Label htmlFor="g-c2">Don't stop sending me emails</Label></div>
      </Rule>
    </RulePair>
  ),
  badge: () => (
    <RulePair>
      <Rule kind="do" caption="Icon and one word, so status doesn't rely on colour.">
        <div className="flex gap-8"><Badge variant="success"><CircleCheckIcon />Paid</Badge><Badge variant="warning"><TriangleAlertIcon />Pending</Badge></div>
      </Rule>
      <Rule kind="dont" caption="A sentence in a badge, and too many badges on one item.">
        <div className="flex flex-wrap gap-8"><Badge variant="info">This invoice was sent yesterday</Badge><Badge>New</Badge><Badge variant="outline">v2</Badge></div>
      </Rule>
    </RulePair>
  ),
  card: () => (
    <RulePair>
      <Rule kind="do" caption="One topic, a clear title, actions in the footer.">
        <Card className="w-[280px]">
          <CardHeader><CardTitle>Invoice review</CardTitle><CardDescription>3 invoices need a second look.</CardDescription></CardHeader>
          <CardFooter><Button size="sm">Review</Button></CardFooter>
        </Card>
      </Rule>
      <Rule kind="dont" caption="Cards inside cards add lines and noise.">
        <Card className="w-[280px]">
          <CardHeader><CardTitle>Overview</CardTitle></CardHeader>
          <CardContent><Card className="py-16"><CardContent className="px-16 type-small">Invoices · 3</CardContent></Card></CardContent>
        </Card>
      </Rule>
    </RulePair>
  ),
  alert: () => (
    <RulePair>
      <Rule kind="do" caption="Title says what happened, description says what to do.">
        <Alert variant="destructive" className="w-[300px]"><CircleAlertIcon /><AlertTitle>Payment failed</AlertTitle><AlertDescription>Check your card details and try again.</AlertDescription></Alert>
      </Rule>
      <Rule kind="dont" caption="Several alerts stacked. Combine them into one.">
        <div className="flex w-[300px] flex-col gap-8">
          <Alert variant="warning"><TriangleAlertIcon /><AlertTitle>Storage almost full</AlertTitle></Alert>
          <Alert variant="info"><InfoIcon /><AlertTitle>Plan renews soon</AlertTitle></Alert>
          <Alert variant="warning"><TriangleAlertIcon /><AlertTitle>2 invoices overdue</AlertTitle></Alert>
        </div>
      </Rule>
    </RulePair>
  ),
  select: () => (
    <RulePair>
      <Rule kind="do" caption="5 to 15 options with one answer, with a helpful placeholder.">
        <Field className="w-[240px]"><FieldLabel>Currency</FieldLabel><Select><SelectTrigger className="w-full"><SelectValue placeholder="Choose a currency" /></SelectTrigger></Select></Field>
      </Rule>
      <Rule kind="dont" caption="Only two options hidden in a menu. Show them as a Radio group or Toggle group.">
        <Field className="w-[240px]"><FieldLabel>Billing</FieldLabel><Select><SelectTrigger className="w-full"><SelectValue placeholder="Monthly or yearly" /></SelectTrigger></Select></Field>
      </Rule>
    </RulePair>
  ),
  switch: () => (
    <RulePair>
      <Rule kind="do" caption="Name the setting. It applies the moment it flips.">
        <div className="flex items-center gap-8"><Switch id="g-s1" defaultChecked /><Label htmlFor="g-s1">Notifications</Label></div>
      </Rule>
      <Rule kind="dont" caption="A switch inside a form that only saves on Save. Use a Checkbox there.">
        <div className="flex flex-col items-start gap-12">
          <div className="flex items-center gap-8"><Switch id="g-s2" /><Label htmlFor="g-s2">Add VAT</Label></div>
          <Button size="sm">Save invoice</Button>
        </div>
      </Rule>
    </RulePair>
  ),
  tabs: () => (
    <RulePair>
      <Rule kind="do" caption="2 to 5 short names for views of the same thing.">
        <Tabs defaultValue="o"><TabsList><TabsTrigger value="o">Overview</TabsTrigger><TabsTrigger value="i">Invoices</TabsTrigger><TabsTrigger value="s">Settings</TabsTrigger></TabsList></Tabs>
      </Rule>
      <Rule kind="dont" caption="Steps of a process as tabs. People can skip steps they need.">
        <Tabs defaultValue="1"><TabsList><TabsTrigger value="1">1. Details</TabsTrigger><TabsTrigger value="2">2. Items</TabsTrigger><TabsTrigger value="3">3. Pay</TabsTrigger></TabsList></Tabs>
      </Rule>
    </RulePair>
  ),
  dialog: () => (
    <RulePair>
      <Rule kind="do" caption="A question as the title, and the main button names the action.">
        <DialogMock title="Archive project?" body="You can restore it any time from Archive.">
          <Button variant="outline" size="sm">Cancel</Button><Button size="sm">Archive</Button>
        </DialogMock>
      </Rule>
      <Rule kind="dont" caption="A vague title and an “OK” button. What will OK do?">
        <DialogMock title="Warning" body="Are you sure you want to continue?">
          <Button variant="outline" size="sm">Cancel</Button><Button size="sm">OK</Button>
        </DialogMock>
      </Rule>
    </RulePair>
  ),
  tooltip: () => (
    <RulePair>
      <Rule kind="do" caption="A few words that name an icon-only button.">
        <TooltipMock text="Add to library"><Button variant="outline" size="icon" aria-label="Add to library"><PlusIcon /></Button></TooltipMock>
      </Rule>
      <Rule kind="dont" caption="Important information in a tooltip. People on phones never see it.">
        <TooltipMock text="Deleting removes all invoices for good and can't be undone."><Button variant="destructive" size="sm">Delete</Button></TooltipMock>
      </Rule>
    </RulePair>
  ),
};
