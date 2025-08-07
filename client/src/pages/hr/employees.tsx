import { useState, useEffect } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";
import { MainLayout } from "@/components/layout/main-layout";
import { DataTable } from "@/components/ui/data-table";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { EmployeeModal } from "@/components/modals/employee-modal";
import { Eye, Edit, Mail, UserPlus } from "lucide-react";
import { queryClient } from "@/lib/queryClient";
import { isUnauthorizedError } from "@/lib/authUtils";

interface Employee {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  position: string;
  departmentId: string;
  status: string;
  profileImageUrl?: string;
}

const statusColors = {
  active: "bg-green-100 text-green-800",
  inactive: "bg-gray-100 text-gray-800",
  on_leave: "bg-yellow-100 text-yellow-800",
  terminated: "bg-red-100 text-red-800"
};

const departmentNames = {
  dept1: "Engineering",
  dept2: "Sales", 
  dept3: "Marketing",
  dept4: "HR",
  dept5: "Finance"
};

export default function Employees() {
  const { isAuthenticated, isLoading } = useAuth();
  const { toast } = useToast();
  const [showEmployeeModal, setShowEmployeeModal] = useState(false);
  const [selectedEmployee, setSelectedEmployee] = useState<Employee | null>(null);
  const [viewMode, setViewMode] = useState<"grid" | "table">("grid");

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

  const { data: employees = [], isLoading: employeesLoading } = useQuery({
    queryKey: ["/api/employees"],
    enabled: isAuthenticated,
    retry: false,
  });

  const createEmployeeMutation = useMutation({
    mutationFn: async (employeeData: any) => {
      const response = await fetch("/api/employees", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(employeeData),
        credentials: "include",
      });
      if (!response.ok) throw new Error(`${response.status}: ${response.statusText}`);
      return response.json();
    },
    onSuccess: () => {
      toast({
        title: "Success",
        description: "Employee created successfully",
      });
      queryClient.invalidateQueries({ queryKey: ["/api/employees"] });
      setShowEmployeeModal(false);
    },
    onError: (error) => {
      if (isUnauthorizedError(error as Error)) {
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
      toast({
        title: "Error",
        description: "Failed to create employee",
        variant: "destructive",
      });
    },
  });

  const columns = [
    {
      key: "name",
      label: "Employee",
      render: (value: any, row: Employee) => (
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-primary-100 rounded-full flex items-center justify-center">
            <span className="text-primary-600 font-semibold text-sm">
              {row.firstName[0]}{row.lastName[0]}
            </span>
          </div>
          <div>
            <p className="font-medium text-secondary-900">{row.firstName} {row.lastName}</p>
            <p className="text-sm text-secondary-500">{row.position}</p>
          </div>
        </div>
      )
    },
    {
      key: "email",
      label: "Contact",
      render: (value: string, row: Employee) => (
        <div>
          <p className="text-sm text-secondary-900">{value}</p>
          <p className="text-sm text-secondary-500">{row.phone}</p>
        </div>
      )
    },
    {
      key: "departmentId", 
      label: "Department",
      render: (value: string) => (
        <Badge className="bg-blue-100 text-blue-800">
          {departmentNames[value as keyof typeof departmentNames] || "Unknown"}
        </Badge>
      )
    },
    {
      key: "status",
      label: "Status",
      render: (value: string) => (
        <Badge className={`${statusColors[value as keyof typeof statusColors]} capitalize`}>
          {value.replace('_', ' ')}
        </Badge>
      )
    },
    {
      key: "actions",
      label: "Actions",
      render: (value: any, row: Employee) => (
        <div className="flex items-center space-x-2">
          <Button
            variant="ghost"
            size="sm"
            className="p-2 text-secondary-600 hover:text-primary-600 hover:bg-secondary-100"
            data-testid={`button-view-${row.id}`}
          >
            <Eye className="w-4 h-4" />
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => {
              setSelectedEmployee(row);
              setShowEmployeeModal(true);
            }}
            className="p-2 text-secondary-600 hover:text-primary-600 hover:bg-secondary-100"
            data-testid={`button-edit-${row.id}`}
          >
            <Edit className="w-4 h-4" />
          </Button>
          <Button
            variant="ghost"
            size="sm"
            className="p-2 text-secondary-600 hover:text-primary-600 hover:bg-secondary-100"
            data-testid={`button-email-${row.id}`}
          >
            <Mail className="w-4 h-4" />
          </Button>
        </div>
      )
    }
  ];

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
      <div className="p-6" data-testid="page-employees">
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-secondary-900 mb-2" data-testid="text-page-title">
                Employee Directory
              </h1>
              <p className="text-secondary-600" data-testid="text-page-description">
                Manage employee information and profiles
              </p>
            </div>
            <Button
              onClick={() => {
                setSelectedEmployee(null);
                setShowEmployeeModal(true);
              }}
              className="bg-primary-500 text-white hover:bg-primary-600 flex items-center space-x-2"
              data-testid="button-add-employee"
            >
              <UserPlus className="w-4 h-4" />
              <span>Add Employee</span>
            </Button>
          </div>
        </div>

        {viewMode === "grid" ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {employees.length === 0 ? (
              <div className="col-span-full text-center py-12">
                <p className="text-secondary-500" data-testid="text-empty-message">
                  No employees found. Add your first employee to get started.
                </p>
              </div>
            ) : (
              employees.map((employee: Employee) => (
                <Card 
                  key={employee.id} 
                  className="hover:shadow-elevated transition-shadow"
                  data-testid={`card-employee-${employee.id}`}
                >
                  <CardContent className="p-6">
                    <div className="text-center">
                      <div className="w-16 h-16 bg-primary-100 rounded-full mx-auto mb-4 flex items-center justify-center">
                        <span className="text-primary-600 font-semibold text-lg">
                          {employee.firstName[0]}{employee.lastName[0]}
                        </span>
                      </div>
                      <h3 className="font-semibold text-secondary-900 mb-1" data-testid={`text-employee-name-${employee.id}`}>
                        {employee.firstName} {employee.lastName}
                      </h3>
                      <p className="text-sm text-secondary-600 mb-2" data-testid={`text-employee-position-${employee.id}`}>
                        {employee.position}
                      </p>
                      <Badge className="mb-4 bg-blue-100 text-blue-800" data-testid={`badge-employee-department-${employee.id}`}>
                        {departmentNames[employee.departmentId as keyof typeof departmentNames] || "Unknown"}
                      </Badge>
                      
                      <div className="space-y-2 text-sm text-secondary-600">
                        <div className="flex items-center justify-center space-x-2">
                          <Mail className="w-3 h-3" />
                          <span data-testid={`text-employee-email-${employee.id}`}>{employee.email}</span>
                        </div>
                        {employee.phone && (
                          <div className="flex items-center justify-center space-x-2">
                            <span className="w-3 h-3 text-center">📞</span>
                            <span data-testid={`text-employee-phone-${employee.id}`}>{employee.phone}</span>
                          </div>
                        )}
                      </div>
                      
                      <div className="flex justify-center space-x-2 mt-4">
                        <Button
                          variant="ghost"
                          size="sm"
                          className="p-2 text-secondary-600 hover:text-primary-600 hover:bg-secondary-100"
                          data-testid={`button-view-grid-${employee.id}`}
                        >
                          <Eye className="w-4 h-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => {
                            setSelectedEmployee(employee);
                            setShowEmployeeModal(true);
                          }}
                          className="p-2 text-secondary-600 hover:text-primary-600 hover:bg-secondary-100"
                          data-testid={`button-edit-grid-${employee.id}`}
                        >
                          <Edit className="w-4 h-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          className="p-2 text-secondary-600 hover:text-primary-600 hover:bg-secondary-100"
                          data-testid={`button-email-grid-${employee.id}`}
                        >
                          <Mail className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))
            )}
          </div>
        ) : (
          <DataTable
            columns={columns}
            data={employees}
            searchable={true}
            filterable={true}
            selectable={true}
            emptyMessage="No employees found. Add your first employee to get started."
          />
        )}

        <EmployeeModal
          open={showEmployeeModal}
          onClose={() => {
            setShowEmployeeModal(false);
            setSelectedEmployee(null);
          }}
          employee={selectedEmployee}
          onSubmit={(data) => createEmployeeMutation.mutate(data)}
          isSubmitting={createEmployeeMutation.isPending}
        />
      </div>
    </MainLayout>
  );
}
