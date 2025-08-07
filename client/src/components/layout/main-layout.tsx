import { useState } from "react";
import { Sidebar } from "./sidebar";
import { Header } from "./header";
import { useIsMobile } from "@/hooks/use-mobile";

interface MainLayoutProps {
  children: React.ReactNode;
}

export function MainLayout({ children }: MainLayoutProps) {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [currentRole, setCurrentRole] = useState("executive");
  const isMobile = useIsMobile();

  return (
    <div className="flex h-screen overflow-hidden bg-secondary-50">
      <Sidebar 
        currentRole={currentRole}
        onRoleChange={setCurrentRole}
        collapsed={sidebarCollapsed && isMobile}
        onToggle={() => setSidebarCollapsed(!sidebarCollapsed)}
      />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header 
          currentRole={currentRole}
          onSidebarToggle={() => setSidebarCollapsed(!sidebarCollapsed)}
        />
        <main className="flex-1 overflow-auto bg-secondary-50">
          {children}
        </main>
      </div>
    </div>
  );
}
