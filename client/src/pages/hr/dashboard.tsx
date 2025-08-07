import { useEffect } from "react";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";
import { KpiCard } from "@/components/ui/kpi-card";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { MainLayout } from "@/components/layout/main-layout";
import { 
  Users, 
  UserPlus, 
  Calendar, 
  Percent,
  UserCheck,
  Clock,
  Star
} from "lucide-react";
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts";

const departmentHeadcountData = [
  { name: "Engineering", value: 145, color: "#1976D2" },
  { name: "Sales", value: 98, color: "#4CAF50" },
  { name: "Marketing", value: 67, color: "#FF9800" },
  { name: "Finance", value: 43, color: "#9C27B0" },
  { name: "HR", value: 28, color: "#00ACC1" },
  { name: "Operations", value: 52, color: "#F44336" },
];

export default function HRDashboard() {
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
      <div className="p-6" data-testid="page-hr-dashboard">
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-secondary-900 mb-2" data-testid="text-page-title">
            HR Dashboard
          </h1>
          <p className="text-secondary-600" data-testid="text-page-description">
            Human resources overview and employee management
          </p>
        </div>
        
        {/* HR KPIs */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <KpiCard
            title="Total Employees"
            value="847"
            change="12"
            changeType="positive"
            icon={<Users className="w-6 h-6 text-blue-600" />}
            iconBgColor="bg-blue-100"
          />
          <KpiCard
            title="Open Positions"
            value="15"
            change="8 Active"
            changeType="neutral"
            icon={<UserPlus className="w-6 h-6 text-green-600" />}
            iconBgColor="bg-green-100"
          />
          <KpiCard
            title="Leave Requests"
            value="23"
            change="Pending"
            changeType="neutral"
            icon={<Calendar className="w-6 h-6 text-purple-600" />}
            iconBgColor="bg-purple-100"
          />
          <KpiCard
            title="Turnover Rate"
            value="4.2%"
            change="2.1%"
            changeType="negative"
            icon={<Percent className="w-6 h-6 text-orange-600" />}
            iconBgColor="bg-orange-100"
          />
        </div>
        
        {/* HR Charts and Info */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          <Card data-testid="card-department-headcount">
            <CardHeader>
              <CardTitle>Department Headcount</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={250}>
                <PieChart>
                  <Pie
                    data={departmentHeadcountData}
                    cx="50%"
                    cy="50%"
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="value"
                    label={({ name, value }) => `${name}: ${value}`}
                    labelLine={false}
                  >
                    {departmentHeadcountData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
          
          <Card data-testid="card-upcoming-events">
            <CardHeader>
              <CardTitle>Upcoming Events</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center space-x-4 p-3 bg-blue-50 rounded-lg">
                  <div className="w-10 h-10 bg-blue-500 rounded-lg flex items-center justify-center text-white font-semibold">
                    15
                  </div>
                  <div className="flex-1">
                    <p className="font-medium text-secondary-900" data-testid="text-event-1-title">
                      Sarah Johnson's Birthday
                    </p>
                    <p className="text-sm text-secondary-600" data-testid="text-event-1-department">
                      Marketing Department
                    </p>
                  </div>
                </div>
                <div className="flex items-center space-x-4 p-3 bg-green-50 rounded-lg">
                  <div className="w-10 h-10 bg-green-500 rounded-lg flex items-center justify-center text-white font-semibold">
                    18
                  </div>
                  <div className="flex-1">
                    <p className="font-medium text-secondary-900" data-testid="text-event-2-title">
                      Team Building Event
                    </p>
                    <p className="text-sm text-secondary-600" data-testid="text-event-2-department">
                      All Departments
                    </p>
                  </div>
                </div>
                <div className="flex items-center space-x-4 p-3 bg-purple-50 rounded-lg">
                  <div className="w-10 h-10 bg-purple-500 rounded-lg flex items-center justify-center text-white font-semibold">
                    22
                  </div>
                  <div className="flex-1">
                    <p className="font-medium text-secondary-900" data-testid="text-event-3-title">
                      Q4 Performance Reviews
                    </p>
                    <p className="text-sm text-secondary-600" data-testid="text-event-3-department">
                      Management Review
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
        
        {/* Recent HR Activities */}
        <Card data-testid="card-recent-hr-activities">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>Recent HR Activities</CardTitle>
              <button className="text-sm text-primary-500 hover:text-primary-600 font-medium">
                View All
              </button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <UserCheck className="w-4 h-4 text-green-600" />
                </div>
                <div className="flex-1">
                  <p className="text-sm text-secondary-900" data-testid="text-hr-activity-1">
                    New employee <strong>Alex Chen</strong> onboarded successfully
                  </p>
                  <p className="text-xs text-secondary-500">Engineering Department • 2 hours ago</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <Calendar className="w-4 h-4 text-blue-600" />
                </div>
                <div className="flex-1">
                  <p className="text-sm text-secondary-900" data-testid="text-hr-activity-2">
                    Leave request approved for <strong>Maria Garcia</strong>
                  </p>
                  <p className="text-xs text-secondary-500">Sales Department • 4 hours ago</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <Star className="w-4 h-4 text-purple-600" />
                </div>
                <div className="flex-1">
                  <p className="text-sm text-secondary-900" data-testid="text-hr-activity-3">
                    Performance review completed for <strong>David Wilson</strong>
                  </p>
                  <p className="text-xs text-secondary-500">HR Department • 6 hours ago</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </MainLayout>
  );
}
