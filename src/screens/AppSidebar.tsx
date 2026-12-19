import { BotIcon, ChartColumnIcon, FolderIcon, InboxIcon, LayoutDashboardIcon, SettingsIcon, UsersIcon } from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import {
  Sidebar, SidebarContent, SidebarFooter, SidebarGroup, SidebarGroupContent, SidebarGroupLabel, SidebarHeader,
  SidebarMenu, SidebarMenuBadge, SidebarMenuButton, SidebarMenuItem,
} from "@/components/ui/sidebar";
import { BrandMark } from "@/screens/Brand";

const MAIN = [
  { id: "dashboard", label: "Overview", icon: LayoutDashboardIcon, href: "#dashboard" },
  { id: "studies", label: "Studies", icon: FolderIcon, href: "#dashboard", count: 12 },
  { id: "participants", label: "Participants", icon: UsersIcon, href: "#dashboard" },
  { id: "insights", label: "Insights", icon: ChartColumnIcon, href: "#dashboard" },
  { id: "inbox", label: "Inbox", icon: InboxIcon, href: "#dashboard", count: 3 },
];

/** The shared app sidebar for the dashboard and AI agent screens. */
export function AppSidebar({ active }: { active: "dashboard" | "agent" }) {
  return (
    <Sidebar>
      <SidebarHeader className="px-16 pt-16">
        <div className="flex items-center gap-8 type-body-strong">
          <BrandMark />
          Parul Studio
        </div>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Workspace</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {MAIN.map((item) => (
                <SidebarMenuItem key={item.id}>
                  <SidebarMenuButton asChild isActive={active === item.id}>
                    <a href={item.href}>
                      <item.icon />
                      <span>{item.label}</span>
                    </a>
                  </SidebarMenuButton>
                  {item.count ? <SidebarMenuBadge>{item.count}</SidebarMenuBadge> : null}
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
        <SidebarGroup>
          <SidebarGroupLabel>AI</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton asChild isActive={active === "agent"}>
                  <a href="#agent">
                    <BotIcon className="text-ai-text" />
                    <span>Research assistant</span>
                  </a>
                </SidebarMenuButton>
                <SidebarMenuBadge>
                  <Badge variant="ai">New</Badge>
                </SidebarMenuBadge>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter className="p-16">
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton asChild>
              <a href="#dashboard">
                <SettingsIcon />
                <span>Settings</span>
              </a>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
        <div className="flex items-center gap-8 pt-8">
          <Avatar>
            <AvatarFallback>PS</AvatarFallback>
          </Avatar>
          <div className="flex min-w-0 flex-col">
            <span className="type-body-strong">Parul Sharma</span>
            <span className="truncate type-small text-muted-foreground">Product designer</span>
          </div>
        </div>
      </SidebarFooter>
    </Sidebar>
  );
}
