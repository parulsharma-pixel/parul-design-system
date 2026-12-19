import { ArrowUpIcon, BotIcon, CopyIcon, FileTextIcon, PaperclipIcon, QuoteIcon, SparklesIcon, ThumbsUpIcon } from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { InputGroup, InputGroupAddon, InputGroupButton, InputGroupTextarea } from "@/components/ui/input-group";
import { Separator } from "@/components/ui/separator";
import { SidebarInset, SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { AppSidebar } from "@/screens/AppSidebar";

const THEMES = [
  { title: "Hidden fees feel like a trick", count: 9, quote: "I only saw the delivery fee on the last step. I almost closed the tab." },
  { title: "Too many steps on mobile", count: 6, quote: "Why do I need to type my address twice?" },
  { title: "Guest checkout is hard to find", count: 4, quote: "I didn't want an account, I just wanted to pay." },
];

const SOURCES = ["Call 03 · Priya", "Call 07 · Tom", "Call 11 · Aisha"];

export function Agent() {
  return (
    <SidebarProvider>
      <AppSidebar active="agent" />
      <SidebarInset className="h-svh">
        <header className="flex h-[56px] shrink-0 items-center gap-12 border-b px-24">
          <SidebarTrigger />
          <span className="flex items-center gap-8 type-body-strong">
            <BotIcon className="size-icon text-ai-text" /> Research assistant
          </span>
          <Badge variant="outline">Checkout drop-off · 14 calls</Badge>
          <Button variant="outline" size="sm" className="ml-auto">
            <FileTextIcon /> Export report
          </Button>
        </header>

        <div className="flex min-h-0 flex-1 flex-col overflow-auto">
          <div className="mx-auto flex w-full max-w-[760px] flex-1 flex-col gap-24 px-24 py-32">
            {/* The person's question */}
            <div className="flex justify-end gap-12">
              <div className="max-w-[480px] rounded-xl rounded-tr-sm bg-secondary px-16 py-12 text-secondary-foreground">
                Why are people dropping off at checkout? Give me the top reasons with quotes.
              </div>
              <Avatar>
                <AvatarFallback>PS</AvatarFallback>
              </Avatar>
            </div>

            {/* The assistant's answer */}
            <div className="flex gap-12">
              <span className="flex size-control-sm shrink-0 items-center justify-center rounded-full bg-ai text-ai-foreground">
                <SparklesIcon className="size-icon" />
              </span>
              <div className="flex min-w-0 flex-1 flex-col gap-16">
                <p>
                  I read all <strong className="font-medium">14 interviews</strong>. Three reasons explain most drop-offs. The
                  biggest is <span className="rounded-sm bg-ai-soft px-4 text-ai-soft-foreground">surprise fees on the last step</span>.
                </p>

                <div className="flex flex-col gap-12">
                  {THEMES.map((t, i) => (
                    <Card key={t.title} className="gap-8 py-16">
                      <CardHeader className="px-16">
                        <CardTitle className="flex items-center gap-8">
                          <span className="type-label text-muted-foreground">0{i + 1}</span>
                          {t.title}
                        </CardTitle>
                        <CardDescription>{t.count} of 14 participants</CardDescription>
                      </CardHeader>
                      <CardContent className="flex gap-8 px-16 type-small text-muted-foreground">
                        <QuoteIcon className="mt-2 size-icon-sm shrink-0 text-ai-text" />
                        <span className="italic">{t.quote}</span>
                      </CardContent>
                    </Card>
                  ))}
                </div>

                <div className="flex flex-wrap items-center gap-8 type-small text-muted-foreground">
                  Sources:
                  {SOURCES.map((s) => (
                    <Badge key={s} variant="secondary">
                      {s}
                    </Badge>
                  ))}
                </div>

                <div className="flex items-center gap-4">
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <Button variant="ghost" size="icon" className="size-control-sm">
                        <CopyIcon />
                      </Button>
                    </TooltipTrigger>
                    <TooltipContent>Copy</TooltipContent>
                  </Tooltip>
                  <Button variant="ghost" size="icon" className="size-control-sm" aria-label="Good answer">
                    <ThumbsUpIcon />
                  </Button>
                  <Separator orientation="vertical" className="mx-4 h-16" />
                  <Button variant="outline" size="sm">
                    Turn into a report
                  </Button>
                  <Button variant="ai" size="sm">
                    <SparklesIcon /> Suggest fixes
                  </Button>
                </div>
              </div>
            </div>
          </div>

          {/* Prompt box */}
          <div className="sticky bottom-0 bg-background px-24 pb-24">
            <div className="mx-auto flex max-w-[760px] flex-col gap-8">
              <div className="flex flex-wrap gap-8">
                {["Compare with last quarter", "Which users churned?", "Draft a summary for the team"].map((s) => (
                  <Button key={s} variant="outline" size="sm" className="rounded-full">
                    {s}
                  </Button>
                ))}
              </div>
              <InputGroup>
                <InputGroupTextarea placeholder="Ask about your research…" className="min-h-[56px]" />
                <InputGroupAddon align="block-end">
                  <InputGroupButton variant="ghost" size="icon" className="size-24 px-0" aria-label="Attach">
                    <PaperclipIcon />
                  </InputGroupButton>
                  <span className="type-small">Searches 14 calls in this study</span>
                  <InputGroupButton variant="ai" size="icon" className="ml-auto size-24 rounded-full px-0" aria-label="Send">
                    <ArrowUpIcon />
                  </InputGroupButton>
                </InputGroupAddon>
              </InputGroup>
            </div>
          </div>
        </div>
      </SidebarInset>
    </SidebarProvider>
  );
}
