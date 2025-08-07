import { useEffect } from "react";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";
import { KpiCard } from "@/components/ui/kpi-card";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { MainLayout } from "@/components/layout/main-layout";
import { 
  DollarSign, 
  Users, 
  TrendingUp, 
  FolderKanban,
  AlertTriangle,
  Clock,
  CheckCircle
} from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell } from "recharts";

const revenueData = [
  { month: "Jul", revenue: 1200000 },
  { month: "Aug", revenue: 1350000 },
  { month: "Sep", revenue: 1800000 },
  { month: "Oct", revenue: 1650000 },
  { month: "Nov", revenue: 2100000 },
  { month: "Dec", revenue: 2400000 },
];

const departmentData = [
  { name: "Engineering", value: 35, color: "#1976D2" },
  { name: "Sales", value: 25, color: "#4CAF50" },
  { name: "Marketing", value: 20, color: "#FF9800" },
  { name: "HR", value: 12, color: "#9C27B0" },
  { name: "Finance", value: 8, color: "#00ACC1" },
];

export default function Dashboard() {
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
      <div className="p-6" data-testid="page-executive-dashboard">
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-secondary-900 mb-2" data-testid="text-page-title">
            Executive Dashboard
          </h1>
          <p className="text-secondary-600" data-testid="text-page-description">
            Strategic overview of company performance and key metrics
          </p>
        </div>
        
        {/* KPI Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <KpiCard
            title="Monthly Revenue"
            value="$2.4M"
            change="12.5%"
            changeType="positive"
            icon={<DollarSign className="w-6 h-6 text-green-600" />}
            iconBgColor="bg-green-100"
          />
          <KpiCard
            title="Total Employees"
            value="847"
            change="8.2%"
            changeType="positive"
            icon={<Users className="w-6 h-6 text-blue-600" />}
            iconBgColor="bg-blue-100"
          />
          <KpiCard
            title="Net Profit"
            value="$384K"
            change="15.3%"
            changeType="positive"
            icon={<TrendingUp className="w-6 h-6 text-purple-600" />}
            iconBgColor="bg-purple-100"
          />
          <KpiCard
            title="Active Projects"
            value="23"
            change="2.1%"
            changeType="negative"
            icon={<FolderKanban className="w-6 h-6 text-orange-600" />}
            iconBgColor="bg-orange-100"
          />
        </div>
        
        {/* Charts Row */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          <Card data-testid="card-revenue-chart">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>Revenue Trend</CardTitle>
                <select className="text-sm border border-secondary-300 rounded-lg px-3 py-1 focus:outline-none focus:ring-2 focus:ring-primary-500">
                  <option>Last 6 months</option>
                  <option>Last 12 months</option>
                  <option>This year</option>
                </select>
              </div>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={250}>
                <LineChart data={revenueData}>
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
                    tickFormatter={(value) => `$${(value / 1000000).toFixed(1)}M`}
                  />
                  <Tooltip
                    formatter={(value: number) => [`$${(value / 1000000).toFixed(1)}M`, 'Revenue']}
                    labelStyle={{ color: '#374151' }}
                    contentStyle={{ 
                      backgroundColor: 'white', 
                      border: '1px solid #e5e7eb',
                      borderRadius: '8px',
                      boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
                    }}
                  />
                  <Line 
                    type="monotone" 
                    dataKey="revenue" 
                    stroke="#1976D2" 
                    strokeWidth={3}
                    dot={{ fill: '#1976D2', strokeWidth: 2, r: 4 }}
                    activeDot={{ r: 6, stroke: '#1976D2', strokeWidth: 2 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
          
          <Card data-testid="card-department-chart">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>Department Performance</CardTitle>
                <button className="text-sm text-primary-500 hover:text-primary-600 font-medium">
                  View Details
                </button>
              </div>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={250}>
                <PieChart>
                  <Pie
                    data={departmentData}
                    cx="50%"
                    cy="50%"
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="value"
                    label={({ name, value }) => `${name}: ${value}%`}
                    labelLine={false}
                  >
                    {departmentData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>
        
        {/* Recent Activity & Alerts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card data-testid="card-recent-activities">
            <CardHeader>
              <CardTitle>Recent Activities</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-green-500 rounded-full mt-2 flex-shrink-0"></div>
                  <div>
                    <p className="text-sm text-secondary-900" data-testid="text-activity-1">
                      New employee onboarded - Sarah Johnson
                    </p>
                    <p className="text-xs text-secondary-500">2 hours ago</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0"></div>
                  <div>
                    <p className="text-sm text-secondary-900" data-testid="text-activity-2">
                      Large order received - $50,000
                    </p>
                    <p className="text-xs text-secondary-500">4 hours ago</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-purple-500 rounded-full mt-2 flex-shrink-0"></div>
                  <div>
                    <p className="text-sm text-secondary-900" data-testid="text-activity-3">
                      Q3 financial report completed
                    </p>
                    <p className="text-xs text-secondary-500">6 hours ago</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card data-testid="card-critical-alerts">
            <CardHeader>
              <CardTitle>Critical Alerts</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center space-x-3 p-3 bg-red-50 rounded-lg">
                  <AlertTriangle className="w-5 h-5 text-red-500" />
                  <div className="flex-1">
                    <p className="text-sm font-medium text-red-800" data-testid="text-alert-1-title">
                      Low inventory alert
                    </p>
                    <p className="text-xs text-red-600" data-testid="text-alert-1-description">
                      3 products below minimum threshold
                    </p>
                  </div>
                  <button className="text-red-600 hover:text-red-800">
                    <span className="text-sm">→</span>
                  </button>
                </div>
                <div className="flex items-center space-x-3 p-3 bg-orange-50 rounded-lg">
                  <Clock className="w-5 h-5 text-orange-500" />
                  <div className="flex-1">
                    <p className="text-sm font-medium text-orange-800" data-testid="text-alert-2-title">
                      Pending approvals
                    </p>
                    <p className="text-xs text-orange-600" data-testid="text-alert-2-description">
                      5 expense reports awaiting approval
                    </p>
                  </div>
                  <button className="text-orange-600 hover:text-orange-800">
                    <span className="text-sm">→</span>
                  </button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </MainLayout>
  );
}
