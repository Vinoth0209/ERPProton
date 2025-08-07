import { useState, useEffect } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";
import { MainLayout } from "@/components/layout/main-layout";
import { DataTable } from "@/components/ui/data-table";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { InvoiceModal } from "@/components/modals/invoice-modal";
import { Eye, Edit, Download, Plus } from "lucide-react";
import { queryClient } from "@/lib/queryClient";
import { isUnauthorizedError } from "@/lib/authUtils";
import { format } from "date-fns";

interface Invoice {
  id: string;
  number: string;
  customerId: string;
  amount: string;
  status: string;
  issueDate: string;
  dueDate: string;
  description: string;
}

const statusVariants = {
  draft: "secondary",
  sent: "default",
  paid: "success",
  overdue: "destructive",
  cancelled: "outline"
} as const;

const statusColors = {
  draft: "bg-secondary-100 text-secondary-800",
  sent: "bg-blue-100 text-blue-800",
  paid: "bg-green-100 text-green-800",
  overdue: "bg-red-100 text-red-800",
  cancelled: "bg-gray-100 text-gray-800"
};

export default function Invoices() {
  const { isAuthenticated, isLoading } = useAuth();
  const { toast } = useToast();
  const [showInvoiceModal, setShowInvoiceModal] = useState(false);
  const [selectedInvoice, setSelectedInvoice] = useState<Invoice | null>(null);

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

  const { data: invoices = [], isLoading: invoicesLoading } = useQuery({
    queryKey: ["/api/invoices"],
    enabled: isAuthenticated,
    retry: false,
  });

  const createInvoiceMutation = useMutation({
    mutationFn: async (invoiceData: any) => {
      const response = await fetch("/api/invoices", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(invoiceData),
        credentials: "include",
      });
      if (!response.ok) throw new Error(`${response.status}: ${response.statusText}`);
      return response.json();
    },
    onSuccess: () => {
      toast({
        title: "Success",
        description: "Invoice created successfully",
      });
      queryClient.invalidateQueries({ queryKey: ["/api/invoices"] });
      setShowInvoiceModal(false);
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
        description: "Failed to create invoice",
        variant: "destructive",
      });
    },
  });

  const columns = [
    {
      key: "number",
      label: "Invoice #",
      sortable: true,
      render: (value: string) => (
        <span className="font-mono text-sm text-primary-600">{value}</span>
      )
    },
    {
      key: "customerId",
      label: "Customer",
      render: (value: string, row: Invoice) => (
        <div>
          <p className="font-medium text-secondary-900">Customer {value?.slice(-8)}</p>
          <p className="text-sm text-secondary-500">customer@example.com</p>
        </div>
      )
    },
    {
      key: "amount",
      label: "Amount",
      sortable: true,
      render: (value: string) => (
        <span className="font-semibold text-secondary-900">
          ${parseFloat(value).toLocaleString('en-US', { minimumFractionDigits: 2 })}
        </span>
      )
    },
    {
      key: "status",
      label: "Status",
      render: (value: string) => (
        <Badge className={`${statusColors[value as keyof typeof statusColors]} capitalize`}>
          {value}
        </Badge>
      )
    },
    {
      key: "dueDate",
      label: "Due Date",
      sortable: true,
      render: (value: string, row: Invoice) => (
        <span className={row.status === "overdue" ? "text-red-600" : "text-secondary-600"}>
          {format(new Date(value), "MMM dd, yyyy")}
        </span>
      )
    },
    {
      key: "actions",
      label: "Actions",
      render: (value: any, row: Invoice) => (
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
              setSelectedInvoice(row);
              setShowInvoiceModal(true);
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
            data-testid={`button-download-${row.id}`}
          >
            <Download className="w-4 h-4" />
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
      <div className="p-6" data-testid="page-invoices">
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-secondary-900 mb-2" data-testid="text-page-title">
                Invoices
              </h1>
              <p className="text-secondary-600" data-testid="text-page-description">
                Manage all customer invoices and billing
              </p>
            </div>
            <Button
              onClick={() => {
                setSelectedInvoice(null);
                setShowInvoiceModal(true);
              }}
              className="bg-primary-500 text-white hover:bg-primary-600 flex items-center space-x-2"
              data-testid="button-create-invoice"
            >
              <Plus className="w-4 h-4" />
              <span>Create Invoice</span>
            </Button>
          </div>
        </div>

        <DataTable
          columns={columns}
          data={invoices}
          searchable={true}
          filterable={true}
          selectable={true}
          emptyMessage="No invoices found. Create your first invoice to get started."
        />

        <InvoiceModal
          open={showInvoiceModal}
          onClose={() => {
            setShowInvoiceModal(false);
            setSelectedInvoice(null);
          }}
          invoice={selectedInvoice}
          onSubmit={(data) => createInvoiceMutation.mutate(data)}
          isSubmitting={createInvoiceMutation.isPending}
        />
      </div>
    </MainLayout>
  );
}
