import { useState } from "react";
import { Link, useLocation } from "wouter";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { 
  Building2, 
  BarChart3, 
  TrendingUp, 
  FileText, 
  Receipt, 
  University, 
  PieChart,
  Users,
  UserPlus,
  Calendar,
  DollarSign,
  Star,
  Package,
  ShoppingCart,
  Truck,
  Building,
  UserCheck,
  Target,
  Phone,
  FolderKanban,
  CheckSquare,
  Clock
} from "lucide-react";

interface SidebarProps {
  currentRole: string;
  onRoleChange: (role: string) => void;
  collapsed: boolean;
  onToggle: () => void;
}

const roleConfig = {
  executive: {
    name: "Executive",
    navigation: [
      { name: "Dashboard", href: "/dashboard", icon: BarChart3 },
      { name: "Financial Summary", href: "/financial-summary", icon: TrendingUp },
      { name: "KPI Reports", href: "/kpi-reports", icon: PieChart },
    ]
  },
  finance: {
    name: "Finance",
    navigation: [
      { name: "Dashboard", href: "/finance", icon: BarChart3 },
      { name: "Invoices", href: "/finance/invoices", icon: FileText },
      { name: "Expenses", href: "/finance/expenses", icon: Receipt },
      { name: "Banking", href: "/finance/banking", icon: University },
      { name: "Reports", href: "/finance/reports", icon: PieChart },
    ]
  },
  hr: {
    name: "HR",
    navigation: [
      { name: "Dashboard", href: "/hr", icon: BarChart3 },
      { name: "Employees", href: "/hr/employees", icon: Users },
      { name: "Recruitment", href: "/hr/recruitment", icon: UserPlus },
      { name: "Leave Management", href: "/hr/leave", icon: Calendar },
      { name: "Payroll", href: "/hr/payroll", icon: DollarSign },
      { name: "Performance", href: "/hr/performance", icon: Star },
    ]
  },
  supply: {
    name: "Supply Chain",
    navigation: [
      { name: "Dashboard", href: "/supply", icon: BarChart3 },
      { name: "Products", href: "/supply/products", icon: Package },
      { name: "Purchase Orders", href: "/supply/purchase-orders", icon: ShoppingCart },
      { name: "Sales Orders", href: "/supply/sales-orders", icon: Truck },
      { name: "Suppliers", href: "/supply/suppliers", icon: Building },
    ]
  },
  sales: {
    name: "Sales",
    navigation: [
      { name: "Dashboard", href: "/crm", icon: BarChart3 },
      { name: "Leads", href: "/crm/leads", icon: UserCheck },
      { name: "Opportunities", href: "/crm/opportunities", icon: Target },
      { name: "Customers", href: "/crm/customers", icon: Users },
      { name: "Activities", href: "/crm/activities", icon: Phone },
    ]
  },
  project: {
    name: "Project Management",
    navigation: [
      { name: "Dashboard", href: "/projects", icon: BarChart3 },
      { name: "Projects", href: "/projects/list", icon: FolderKanban },
      { name: "Tasks", href: "/projects/tasks", icon: CheckSquare },
      { name: "Timesheets", href: "/projects/timesheets", icon: Clock },
    ]
  },
  employee: {
    name: "Employee Portal",
    navigation: [
      { name: "Dashboard", href: "/employee", icon: BarChart3 },
      { name: "My Profile", href: "/employee/profile", icon: Users },
      { name: "Leave Requests", href: "/employee/leave", icon: Calendar },
      { name: "Expenses", href: "/employee/expenses", icon: Receipt },
    ]
  }
};

export function Sidebar({ currentRole, onRoleChange, collapsed, onToggle }: SidebarProps) {
  const [location] = useLocation();
  const config = roleConfig[currentRole as keyof typeof roleConfig];

  return (
    <div className={cn(
      "bg-white shadow-lg flex-shrink-0 transition-all duration-300 ease-in-out border-r border-secondary-200",
      collapsed ? "w-0 lg:w-80" : "w-80",
      collapsed && "overflow-hidden lg:overflow-visible"
    )}>
      <div className="p-6 border-b border-secondary-200">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-primary-500 rounded-lg flex items-center justify-center">
            <Building2 className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-xl font-semibold text-secondary-900" data-testid="text-app-title">
              Enterprise ERP
            </h1>
            <p className="text-sm text-secondary-600" data-testid="text-company-name">
              Acme Corporation
            </p>
          </div>
        </div>
      </div>

      {/* Role Selector */}
      <div className="p-4 border-b border-secondary-200">
        <Select value={currentRole} onValueChange={onRoleChange}>
          <SelectTrigger className="w-full" data-testid="select-role">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="executive">Executive Dashboard</SelectItem>
            <SelectItem value="finance">Finance Manager</SelectItem>
            <SelectItem value="hr">HR Coordinator</SelectItem>
            <SelectItem value="supply">Supply Chain</SelectItem>
            <SelectItem value="sales">Sales Representative</SelectItem>
            <SelectItem value="project">Project Manager</SelectItem>
            <SelectItem value="employee">General Employee</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Navigation Menu */}
      <nav className="flex-1 overflow-y-auto p-4">
        <div className="space-y-1">
          <h3 className="text-xs font-semibold text-secondary-500 uppercase tracking-wider mb-3">
            {config.name}
          </h3>
          {config.navigation.map((item) => {
            const isActive = location === item.href;
            const Icon = item.icon;
            
            return (
              <Link key={item.href} href={item.href}>
                <Button
                  variant="ghost"
                  className={cn(
                    "w-full justify-start space-x-3 text-sm font-medium transition-colors",
                    isActive 
                      ? "text-primary-600 bg-primary-50 hover:bg-primary-100 hover:text-primary-700" 
                      : "text-secondary-600 hover:text-secondary-900 hover:bg-secondary-100"
                  )}
                  data-testid={`link-${item.name.toLowerCase().replace(/\s+/g, '-')}`}
                >
                  <Icon className="w-5 h-5" />
                  <span>{item.name}</span>
                </Button>
              </Link>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
