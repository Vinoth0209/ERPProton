import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Building2, BarChart3, Users, Package, UserCheck, FolderKanban } from "lucide-react";

export default function Landing() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-primary-50 to-white">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-primary-500 rounded-lg flex items-center justify-center">
                <Building2 className="w-5 h-5 text-white" />
              </div>
              <h1 className="text-xl font-semibold text-secondary-900">Enterprise ERP</h1>
            </div>
            <Button 
              onClick={() => window.location.href = "/api/login"}
              className="bg-primary-500 hover:bg-primary-600"
              data-testid="button-login"
            >
              Sign In
            </Button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-secondary-900 sm:text-6xl">
            Complete Business Management
            <span className="text-primary-500 block">All in One Place</span>
          </h1>
          <p className="mt-6 text-lg text-secondary-600 max-w-3xl mx-auto">
            Streamline your entire business operations with our comprehensive ERP system. 
            From finance to HR, supply chain to project management - everything you need 
            to run your enterprise efficiently.
          </p>
          <div className="mt-10">
            <Button 
              size="lg"
              onClick={() => window.location.href = "/api/login"}
              className="bg-primary-500 hover:bg-primary-600 text-lg px-8 py-3"
              data-testid="button-get-started"
            >
              Get Started
            </Button>
          </div>
        </div>

        {/* Features Grid */}
        <div className="mt-20 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          <Card className="hover:shadow-lg transition-shadow" data-testid="card-finance">
            <CardHeader>
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4">
                <BarChart3 className="w-6 h-6 text-green-600" />
              </div>
              <CardTitle>Finance & Accounting</CardTitle>
              <CardDescription>
                Complete financial management with invoicing, expense tracking, 
                and comprehensive reporting.
              </CardDescription>
            </CardHeader>
          </Card>

          <Card className="hover:shadow-lg transition-shadow" data-testid="card-hr">
            <CardHeader>
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                <Users className="w-6 h-6 text-blue-600" />
              </div>
              <CardTitle>Human Resources</CardTitle>
              <CardDescription>
                Manage your entire workforce from recruitment to performance 
                reviews and payroll processing.
              </CardDescription>
            </CardHeader>
          </Card>

          <Card className="hover:shadow-lg transition-shadow" data-testid="card-supply">
            <CardHeader>
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-4">
                <Package className="w-6 h-6 text-purple-600" />
              </div>
              <CardTitle>Supply Chain</CardTitle>
              <CardDescription>
                Streamline inventory management, purchasing, and order 
                fulfillment processes.
              </CardDescription>
            </CardHeader>
          </Card>

          <Card className="hover:shadow-lg transition-shadow" data-testid="card-crm">
            <CardHeader>
              <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center mb-4">
                <UserCheck className="w-6 h-6 text-orange-600" />
              </div>
              <CardTitle>Customer Relations</CardTitle>
              <CardDescription>
                Build stronger customer relationships with comprehensive 
                CRM and sales pipeline management.
              </CardDescription>
            </CardHeader>
          </Card>

          <Card className="hover:shadow-lg transition-shadow" data-testid="card-projects">
            <CardHeader>
              <div className="w-12 h-12 bg-indigo-100 rounded-lg flex items-center justify-center mb-4">
                <FolderKanban className="w-6 h-6 text-indigo-600" />
              </div>
              <CardTitle>Project Management</CardTitle>
              <CardDescription>
                Plan, execute, and monitor projects with integrated task 
                management and resource allocation.
              </CardDescription>
            </CardHeader>
          </Card>

          <Card className="hover:shadow-lg transition-shadow" data-testid="card-analytics">
            <CardHeader>
              <div className="w-12 h-12 bg-teal-100 rounded-lg flex items-center justify-center mb-4">
                <BarChart3 className="w-6 h-6 text-teal-600" />
              </div>
              <CardTitle>Analytics & Reports</CardTitle>
              <CardDescription>
                Make data-driven decisions with comprehensive analytics 
                and customizable reporting tools.
              </CardDescription>
            </CardHeader>
          </Card>
        </div>

        {/* CTA Section */}
        <div className="mt-20 text-center bg-primary-50 rounded-2xl p-12">
          <h2 className="text-3xl font-bold text-secondary-900 mb-4">
            Ready to Transform Your Business?
          </h2>
          <p className="text-lg text-secondary-600 mb-8 max-w-2xl mx-auto">
            Join thousands of businesses that have streamlined their operations 
            with our comprehensive ERP solution.
          </p>
          <Button 
            size="lg"
            onClick={() => window.location.href = "/api/login"}
            className="bg-primary-500 hover:bg-primary-600 text-lg px-8 py-3"
            data-testid="button-start-now"
          >
            Start Now
          </Button>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-secondary-100 mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="flex items-center justify-center space-x-3">
            <div className="w-8 h-8 bg-primary-500 rounded-lg flex items-center justify-center">
              <Building2 className="w-5 h-5 text-white" />
            </div>
            <span className="text-lg font-semibold text-secondary-900">Enterprise ERP</span>
          </div>
          <p className="text-center text-secondary-600 mt-4">
            © 2024 Enterprise ERP. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
