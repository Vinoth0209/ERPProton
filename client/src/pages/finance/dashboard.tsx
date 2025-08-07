import { useEffect } from "react";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";
import { KpiCard } from "@/components/ui/kpi-card";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { MainLayout } from "@/components/layout/main-layout";
import { 
  Coins, 
  FileText, 
  Receipt, 
  Percent,
  Plus,
  ArrowDown,
  ArrowUp
} from "lucide-react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from "recharts";

const plData = [
  { month: "Jul", revenue: 450000, expenses: 320000, profit: 130000 },
  { month: "Aug", revenue: 520000, expenses: 380000, profit: 140000 },
  { month: "Sep", revenue: 580000, expenses: 420000, profit: 160000 },
  { month: "Oct", revenue: 620000, expenses: 450000, profit: 170000 },
  { month: "Nov", revenue: 680000, expenses: 480000, profit: 200000 },
  { month: "Dec", revenue: 750000, expenses: 520000, profit: 230000 },
];

const cashFlowData = [
  { month: "Jul", inflow: 480000, outflow: 420000, net: 60000 },
  { month: "Aug", inflow: 520000, outflow: 460000, net: 60000 },
  { month: "Sep", inflow: 580000, outflow: 510000, net: 70000 },
  { month: "Oct", inflow: 620000, outflow: 540000, net: 80000 },
  { month: "Nov", inflow: 680000, outflow: 580000, net: 100000 },
  { month: "Dec", inflow: 750000, outflow: 620000, net: 130000 },
];

export default function FinanceDashboard() {
  const { isAuthenticated, isLoading } = useAuth();
  const { toast } = useToast();

  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      toast({
        title: "Unauthorized",
        description: "You are logged out. Logging in again...",
        variant: "destructive",
      });
      setTimeout(() => {
        window.location.href = "/api/login";
      }, 500);
      return;
    }
  }, [isAuthenticated, isLoading, toast]);

  if (isLoading || !isAuthenticated) {
    return <div className="min-h-screen flex items-center justify-center bg-secondary-50">
      <div className="text-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-500 mx-auto"></div>
        <p className="mt-4 text-secondary-600">Loading...</p>
      </div>
    </div>;
  }

  return (
    <MainLayout>
      <div className="p-6" data-testid="page-finance-dashboard">
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-secondary-900 mb-2" data-testid="text-page-title">
            Finance Dashboard
          </h1>
          <p className="text-secondary-600" data-testid="text-page-description">
            Financial overview and key accounting metrics
          </p>
        </div>
        
        {/* Financial KPIs */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <KpiCard
            title="Cash Flow"
            value="$1.2M"
            change="8.3%"
            changeType="positive"
            icon={<Coins className="w-6 h-6 text-green-600" />}
            iconBgColor="bg-green-100"
          />
          <KpiCard
            title="Outstanding AR"
            value="$85K"
            change="12"
            changeType="negative"
            icon={<FileText className="w-6 h-6 text-blue-600" />}
            iconBgColor="bg-blue-100"
          />
          <KpiCard
            title="Monthly Expenses"
            value="$42K"
            change="5.2%"
            changeType="positive"
            icon={<Receipt className="w-6 h-6 text-purple-600" />}
            iconBgColor="bg-purple-100"
          />
          <KpiCard
            title="Profit Margin"
            value="24.8%"
            change="18.5%"
            changeType="positive"
            icon={<Percent className="w-6 h-6 text-orange-600" />}
            iconBgColor="bg-orange-100"
          />
        </div>
        
        {/* Financial Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          <Card data-testid="card-pl-chart">
            <CardHeader>
              <CardTitle>P&L Summary</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={250}>
                <BarChart data={plData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                  <XAxis 
                    dataKey="month" 
                    axisLine={false}
                    tickLine={false}
                    tick={{ fontSize: 12, fill: '#6b7280' }}
                  />
                  <YAxis
                    axisLine={false}
                    tickLine={false}
                    tick={{ fontSize: 12, fill: '#6b7280' }}
                    tickFormatter={(value) => `$${(value / 1000).toFixed(0)}K`}
                  />
                  <Tooltip
                    formatter={(value: number) => [`$${(value / 1000).toFixed(0)}K`, '']}
                    labelStyle={{ color: '#374151' }}
                    contentStyle={{ 
                      backgroundColor: 'white', 
                      border: '1px solid #e5e7eb',
                      borderRadius: '8px',
                      boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
                    }}
                  />
                  <Bar dataKey="revenue" fill="#1976D2" name="Revenue" />
                  <Bar dataKey="expenses" fill="#FF9800" name="Expenses" />
                  <Bar dataKey="profit" fill="#4CAF50" name="Profit" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
          
          <Card data-testid="card-cash-flow-chart">
            <CardHeader>
              <CardTitle>Cash Flow</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={250}>
                <LineChart data={cashFlowData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                  <XAxis 
                    dataKey="month" 
                    axisLine={false}
                    tickLine={false}
                    tick={{ fontSize: 12, fill: '#6b7280' }}
                  />
                  <YAxis
                    axisLine={false}
                    tickLine={false}
                    tick={{ fontSize: 12, fill: '#6b7280' }}
                    tickFormatter={(value) => `$${(value / 1000).toFixed(0)}K`}
                  />
                  <Tooltip
                    formatter={(value: number) => [`$${(value / 1000).toFixed(0)}K`, '']}
                    labelStyle={{ color: '#374151' }}
                    contentStyle={{ 
                      backgroundColor: 'white', 
                      border: '1px solid #e5e7eb',
                      borderRadius: '8px',
                      boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
                    }}
                  />
                  <Line type="monotone" dataKey="inflow" stroke="#4CAF50" strokeWidth={2} name="Inflow" />
                  <Line type="monotone" dataKey="outflow" stroke="#F44336" strokeWidth={2} name="Outflow" />
                  <Line type="monotone" dataKey="net" stroke="#1976D2" strokeWidth={3} name="Net" />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>
        
        {/* Quick Actions & Recent Transactions */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card data-testid="card-quick-actions">
            <CardHeader>
              <CardTitle>Quick Actions</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-4">
                <Button 
                  variant="outline" 
                  className="h-20 flex flex-col items-center justify-center space-y-2 hover:bg-secondary-50"
                  data-testid="button-create-invoice"
                >
                  <Plus className="w-6 h-6 text-primary-500" />
                  <span className="text-sm font-medium text-secondary-900">Create Invoice</span>
                </Button>
                <Button 
                  variant="outline" 
                  className="h-20 flex flex-col items-center justify-center space-y-2 hover:bg-secondary-50"
                  data-testid="button-add-expense"
                >
                  <Receipt className="w-6 h-6 text-primary-500" />
                  <span className="text-sm font-medium text-secondary-900">Add Expense</span>
                </Button>
                <Button 
                  variant="outline" 
                  className="h-20 flex flex-col items-center justify-center space-y-2 hover:bg-secondary-50"
                  data-testid="button-bank-reconciliation"
                >
                  <FileText className="w-6 h-6 text-primary-500" />
                  <span className="text-sm font-medium text-secondary-900">Bank Reconciliation</span>
                </Button>
                <Button 
                  variant="outline" 
                  className="h-20 flex flex-col items-center justify-center space-y-2 hover:bg-secondary-50"
                  data-testid="button-generate-report"
                >
                  <FileText className="w-6 h-6 text-primary-500" />
                  <span className="text-sm font-medium text-secondary-900">Generate Report</span>
                </Button>
              </div>
            </CardContent>
          </Card>
          
          <Card data-testid="card-recent-transactions">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>Recent Transactions</CardTitle>
                <Button variant="ghost" size="sm" className="text-primary-500 hover:text-primary-600 font-medium">
                  View All
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between" data-testid="transaction-1">
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                      <ArrowDown className="w-4 h-4 text-green-600" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-secondary-900">Payment from ABC Corp</p>
                      <p className="text-xs text-secondary-500">Invoice #INV-2024-001</p>
                    </div>
                  </div>
                  <span className="text-green-600 font-semibold">+$15,000</span>
                </div>
                <div className="flex items-center justify-between" data-testid="transaction-2">
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-red-100 rounded-full flex items-center justify-center">
                      <ArrowUp className="w-4 h-4 text-red-600" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-secondary-900">Office Supplies</p>
                      <p className="text-xs text-secondary-500">Expense #EXP-2024-089</p>
                    </div>
                  </div>
                  <span className="text-red-600 font-semibold">-$350</span>
                </div>
                <div className="flex items-center justify-between" data-testid="transaction-3">
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                      <ArrowDown className="w-4 h-4 text-green-600" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-secondary-900">XYZ Ltd Payment</p>
                      <p className="text-xs text-secondary-500">Invoice #INV-2024-002</p>
                    </div>
                  </div>
                  <span className="text-green-600 font-semibold">+$8,500</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </MainLayout>
  );
}
