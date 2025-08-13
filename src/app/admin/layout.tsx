import Link from 'next/link';
import {
  Home,
  Users,
  ClipboardList,
  BarChart2,
  Settings,
  LogOut,
  HelpCircle,
} from 'lucide-react';
import {
  SidebarProvider,
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarFooter,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarInset,
  SidebarTrigger,
} from '@/components/ui/sidebar';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <SidebarProvider>
      <div className="flex min-h-screen bg-background">
        <Sidebar collapsible="icon" side="right" className="border-l">
          <SidebarHeader>
            <div className="flex items-center gap-2 p-2">
              <Avatar>
                <AvatarImage src="https://github.com/shadcn.png" alt="مدیر" />
                <AvatarFallback>م</AvatarFallback>
              </Avatar>
              <div className="text-right">
                <p className="font-semibold">مدیر کل</p>
                <p className="text-xs text-muted-foreground">ادمین</p>
              </div>
            </div>
          </SidebarHeader>
          <SidebarContent>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton asChild isActive>
                  <Link href="/admin/dashboard">
                    <BarChart2 />
                    داشبورد
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton asChild>
                  <Link href="#">
                    <Users />
                    مدیریت کاربران
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton asChild>
                  <Link href="#">
                    <HelpCircle />
                    مدیریت سوالات
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton asChild>
                  <Link href="#">
                    <ClipboardList />
                    جملات ساخته شده
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarContent>
          <SidebarFooter>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton asChild>
                  <Link href="#">
                    <Settings />
                    تنظیمات
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton asChild>
                  <Link href="/">
                    <LogOut />
                    خروج
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarFooter>
        </Sidebar>

        <SidebarInset className="max-w-full">
          <header className="flex items-center justify-between p-4 border-b">
            <h1 className="text-2xl font-semibold">داشبورد مدیریت</h1>
            <div className="flex items-center gap-2">
               <SidebarTrigger className="md:hidden" />
               <Button asChild>
                <Link href="/">
                  <Home className="ml-2"/> صفحه اصلی
                </Link>
              </Button>
            </div>
          </header>
          <main className="p-4 md:p-6">{children}</main>
        </SidebarInset>
      </div>
    </SidebarProvider>
  );
}
