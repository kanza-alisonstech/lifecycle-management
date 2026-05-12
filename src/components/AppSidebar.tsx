// import { Link, useRouterState } from "@tanstack/react-router";
// import {
//   Sidebar, SidebarContent, SidebarGroup, SidebarGroupContent, SidebarGroupLabel,
//   SidebarHeader, SidebarMenu, SidebarMenuButton, SidebarMenuItem, SidebarFooter,
// } from "@/components/ui/sidebar";
// import { MODULES, DASHBOARD_ICON } from "@/lib/modules";
// import { Button } from "@/components/ui/button";
// import { LogOut, Shell } from "lucide-react";
// import { useAuth } from "@/hooks/use-auth";

// export function AppSidebar() {
//   const path = useRouterState({ select: (r) => r.location.pathname });
//   const { signOut, user } = useAuth();

//   return (
//     <Sidebar>
//       <SidebarHeader className="border-b">
//         <div className="flex items-center gap-2 px-2 py-2">
//           <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-primary to-accent text-primary-foreground">
//             <Shell className="h-5 w-5" />
//           </div>
//           <div className="leading-tight">
//             <div className="text-sm font-bold">Alisons Technology</div>
//             <div className="text-[10px] text-muted-foreground">Aquaculture Suite</div>
//           </div>
//         </div>
//       </SidebarHeader>

import { Link, useRouterState } from "@tanstack/react-router";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarFooter,
} from "@/components/ui/sidebar";
import { MODULES, DASHBOARD_ICON } from "@/lib/modules";
import { Button } from "@/components/ui/button";
import { LogOut } from "lucide-react";
import { useAuth } from "@/hooks/use-auth";
import AlisonsLogo from "@/assets/AlisonsTech.png";

export function AppSidebar() {
  const path = useRouterState({ select: (r) => r.location.pathname });
  const { signOut, user } = useAuth();

  return (
    <Sidebar>
      <SidebarHeader className="border-b">
        <div className="flex items-center gap-2 px-2 py-2">
          {/* <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-primary to-accent text-primary-foreground overflow-hidden"> */}
          <div className="flex h-9 w-9 items-center justify-center rounded-lg overflow-hidden">
            <img
              src={AlisonsLogo}
              alt="Alisons Technology Logo"
              className="h-8 w-8 object-contain"
            />
          </div>
          <div className="leading-tight">
            <div className="text-sm font-bold">Alisons Technology</div>
            <div className="text-[10px] text-muted-foreground">Aquaculture Suite</div>
          </div>
        </div>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Overview</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton asChild isActive={path === "/dashboard"}>
                  <Link to="/dashboard">
                    <DASHBOARD_ICON className="h-4 w-4" />
                    <span>Dashboard</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
        <SidebarGroup>
          <SidebarGroupLabel>Lifecycle Modules</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {MODULES.map((m) => {
                const to = `/m/${m.slug}`;
                const Icon = m.icon;
                return (
                  <SidebarMenuItem key={m.slug}>
                    <SidebarMenuButton asChild isActive={path === to}>
                      <Link to={to}>
                        <Icon className="h-4 w-4" />
                        <span>{m.title}</span>
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                );
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter className="border-t">
        <div className="px-2 py-2">
          <div className="mb-2 truncate text-xs text-muted-foreground">{user?.email}</div>
          <Button variant="outline" size="sm" className="w-full gap-2" onClick={() => signOut()}>
            <LogOut className="h-4 w-4" /> Sign out
          </Button>
        </div>
      </SidebarFooter>
    </Sidebar>
  );
}
