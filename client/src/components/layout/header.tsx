import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { useAuth } from "@/hooks/useAuth";
import { Menu, Search, Bell, ChevronDown } from "lucide-react";

interface HeaderProps {
  currentRole: string;
  onSidebarToggle: () => void;
}

const roleDisplayNames = {
  executive: "Executive",
  finance: "Finance",
  hr: "HR",
  supply: "Supply Chain",
  sales: "Sales",
  project: "Project Management",
  employee: "Employee"
};

export function Header({ currentRole, onSidebarToggle }: HeaderProps) {
  const { user } = useAuth();
  const [searchQuery, setSearchQuery] = useState("");

  const handleLogout = () => {
    window.location.href = "/api/logout";
  };

  return (
    <header className="bg-white shadow-sm border-b border-secondary-200">
      <div className="px-6 py-4 flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <Button
            variant="ghost"
            size="sm"
            onClick={onSidebarToggle}
            className="lg:hidden p-2"
            data-testid="button-sidebar-toggle"
          >
            <Menu className="w-5 h-5 text-secondary-600" />
          </Button>
          
          {/* Breadcrumbs */}
          <nav className="text-sm">
            <ol className="flex items-center space-x-2 text-secondary-500">
              <li>
                <span data-testid="text-breadcrumb-role">
                  {roleDisplayNames[currentRole as keyof typeof roleDisplayNames]}
                </span>
              </li>
              <li>
                <ChevronDown className="w-4 h-4 rotate-[-90deg]" />
              </li>
              <li>
                <span className="text-secondary-900 font-medium" data-testid="text-breadcrumb-page">
                  Dashboard
                </span>
              </li>
            </ol>
          </nav>
        </div>
        
        <div className="flex items-center space-x-4">
          {/* Global Search */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-secondary-400" />
            <Input
              type="text"
              placeholder="Search across all modules..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 w-80 focus:ring-2 focus:ring-primary-500"
              data-testid="input-global-search"
            />
          </div>
          
          {/* Notifications */}
          <Button variant="ghost" size="sm" className="relative p-2" data-testid="button-notifications">
            <Bell className="w-5 h-5 text-secondary-600" />
            <Badge 
              variant="destructive" 
              className="absolute -top-1 -right-1 px-1 min-w-[1.2rem] h-5 flex items-center justify-center text-xs"
            >
              3
            </Badge>
          </Button>
          
          {/* User Profile */}
          <div className="flex items-center space-x-3 cursor-pointer hover:bg-secondary-50 rounded-lg p-2 transition-colors">
            <Avatar className="w-8 h-8">
              <AvatarImage src={user?.profileImageUrl || ""} />
              <AvatarFallback className="bg-primary-100 text-primary-600 text-sm">
                {user?.firstName?.[0]}{user?.lastName?.[0]}
              </AvatarFallback>
            </Avatar>
            <div className="hidden sm:block text-left">
              <p className="text-sm font-medium text-secondary-900" data-testid="text-user-name">
                {user?.firstName} {user?.lastName}
              </p>
              <p className="text-xs text-secondary-500" data-testid="text-user-role">
                {roleDisplayNames[currentRole as keyof typeof roleDisplayNames]}
              </p>
            </div>
            <ChevronDown className="w-4 h-4 text-secondary-400" />
          </div>

          {/* Logout Button */}
          <Button
            variant="outline"
            size="sm"
            onClick={handleLogout}
            className="hidden md:flex"
            data-testid="button-logout"
          >
            Logout
          </Button>
        </div>
      </div>
    </header>
  );
}
