"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  FileText,
  FolderTree,
  Tags,
  MessageSquare,
  Users,
  GraduationCap,
  Award,
  ClipboardList,
  Settings,
  Globe,
} from "lucide-react";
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
import { OceanedWhiteLogo } from "@/icons";

const groups = [
  {
    label: "Overview",
    items: [{ title: "Dashboard", href: "/admin", icon: LayoutDashboard }],
  },
  {
    label: "Blog",
    items: [
      { title: "Posts", href: "/admin/posts", icon: FileText },
      { title: "Categories", href: "/admin/categories", icon: FolderTree },
      { title: "Tags", href: "/admin/tags", icon: Tags },
      { title: "Comments", href: "/admin/comments", icon: MessageSquare },
    ],
  },
  {
    label: "Platform",
    items: [
      { title: "Users", href: "/admin/users", icon: Users },
      { title: "Schools", href: "/admin/schools", icon: GraduationCap },
      { title: "Scholarships", href: "/admin/scholarships", icon: Award },
      { title: "Applications", href: "/admin/applications", icon: ClipboardList },
    ],
  },
  {
    label: "System",
    items: [{ title: "Settings", href: "/admin/settings", icon: Settings }],
  },
];

export default function AdminSidebar() {
  const pathname = usePathname();
  const isActive = (href: string) =>
    href === "/admin" ? pathname === "/admin" : pathname.startsWith(href);

  return (
    <Sidebar>
      <SidebarHeader className="border-b">
        <Link href="/admin" className="flex items-center gap-2 px-2 py-3">
          <div className="flex h-9 items-center justify-center rounded-md bg-primary px-2">
            <OceanedWhiteLogo />
          </div>
          <div className="leading-tight">
            <p className="text-sm font-bold">OCEANED</p>
            <p className="text-xs text-muted-foreground">Admin Console</p>
          </div>
        </Link>
      </SidebarHeader>

      <SidebarContent>
        {groups.map((group) => (
          <SidebarGroup key={group.label}>
            <SidebarGroupLabel>{group.label}</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                {group.items.map((item) => (
                  <SidebarMenuItem key={item.href}>
                    <SidebarMenuButton asChild isActive={isActive(item.href)}>
                      <Link href={item.href}>
                        <item.icon />
                        <span>{item.title}</span>
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        ))}
      </SidebarContent>

      <SidebarFooter className="border-t">
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton asChild>
              <Link href="/" target="_blank">
                <Globe />
                <span>View website</span>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  );
}
