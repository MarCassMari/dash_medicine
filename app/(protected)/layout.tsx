import { SidebarInset, SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { AppSidebar } from "@/app/(protected)/_components/app-sidebar";

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset className="min-w-0 bg-slate-50">
        <header className="flex h-16 shrink-0 items-center gap-3 border-b border-slate-200 bg-white px-4 sm:px-6">
          <SidebarTrigger
            aria-label="Abrir ou fechar menu"
            className="size-9 text-slate-600 hover:bg-slate-100 hover:text-slate-900"
          />
          <div aria-hidden="true" className="h-6 w-px bg-slate-200" />
          <p className="text-sm font-medium text-slate-600">Área da clínica</p>
        </header>
        <div className="min-w-0 flex-1 p-4 sm:p-6">{children}</div>
      </SidebarInset>
    </SidebarProvider>
  );
}