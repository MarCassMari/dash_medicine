"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  CalendarDays,
  HeartPulse,
  LayoutDashboard,
  Sparkles,
  Stethoscope,
  UsersRound,
  X,
} from "lucide-react";

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from "@/components/ui/sidebar";

const upcomingItems = [
  { label: "Pacientes", icon: UsersRound },
  { label: "Profissionais", icon: Stethoscope },
  { label: "Agendamentos", icon: CalendarDays },
  { label: "Orientação com IA", icon: Sparkles },
];

export function AppSidebar() {
  const pathname = usePathname();
  const { setOpenMobile } = useSidebar();
  const isDashboard = pathname === "/dashboard" || pathname?.startsWith("/dashboard/");

  return (
    <Sidebar className="border-r border-slate-200 [&_[data-sidebar=sidebar]]:bg-white">
      <SidebarHeader className="border-b border-slate-100 px-5 py-6">
        <div className="flex items-center gap-3">
          <div className="flex size-11 shrink-0 items-center justify-center rounded-2xl bg-teal-700 text-white shadow-sm">
            <HeartPulse aria-hidden="true" className="size-6" />
          </div>
          <div className="min-w-0 flex-1">
            <p className="truncate text-base font-semibold tracking-tight text-slate-900">Dash Medicine</p>
            <p className="mt-0.5 text-xs text-slate-500">Gestão e cuidado</p>
          </div>
          <button
            type="button"
            aria-label="Fechar menu"
            onClick={() => setOpenMobile(false)}
            className="rounded-lg p-2 text-slate-600 hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700 md:hidden"
          >
            <X aria-hidden="true" className="size-5" />
          </button>
        </div>
      </SidebarHeader>

      <SidebarContent className="gap-3 px-3 py-5">
        <nav aria-label="Menu principal" className="space-y-5">
          <SidebarGroup className="p-0">
            <SidebarGroupLabel className="px-3 text-[11px] font-semibold tracking-[0.14em] text-slate-500 uppercase">
              Principal
            </SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                <SidebarMenuItem>
                  <SidebarMenuButton
                    asChild
                    isActive={Boolean(isDashboard)}
                    className="h-11 rounded-xl px-3 text-sm text-slate-700 hover:bg-slate-100 data-[active=true]:bg-teal-50 data-[active=true]:font-semibold data-[active=true]:text-teal-800"
                  >
                    <Link
                      href="/dashboard"
                      aria-current={isDashboard ? "page" : undefined}
                      onClick={() => setOpenMobile(false)}
                    >
                      <LayoutDashboard aria-hidden="true" />
                      <span>Visão geral</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>

          <SidebarGroup className="p-0">
            <SidebarGroupLabel className="px-3 text-[11px] font-semibold tracking-[0.14em] text-slate-500 uppercase">
              Em desenvolvimento
            </SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu className="gap-1">
                {upcomingItems.map(({ label, icon: Icon }) => (
                  <SidebarMenuItem key={label}>
                    <div className="flex min-h-11 items-center gap-2 rounded-xl px-3 text-sm text-slate-500">
                      <Icon aria-hidden="true" className="size-4 shrink-0" />
                      <span className="min-w-0 flex-1">{label}</span>
                      <span className="shrink-0 rounded-md bg-slate-100 px-1.5 py-1 text-[10px] font-medium text-slate-600">Em breve</span>
                    </div>
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        </nav>
      </SidebarContent>

      <SidebarFooter className="p-4">
        <div className="rounded-2xl border border-teal-100 bg-teal-50/70 p-4">
          <div className="flex items-center gap-2 text-teal-800">
            <HeartPulse aria-hidden="true" className="size-4" />
            <p className="text-xs font-semibold">Cuidado em construção</p>
          </div>
          <p className="mt-2 text-xs leading-5 text-teal-900/80">
            Novas ferramentas para sua clínica estão sendo preparadas.
          </p>
        </div>
      </SidebarFooter>
    </Sidebar>
  );
}