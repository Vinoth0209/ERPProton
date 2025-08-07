import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";

interface KpiCardProps {
  title: string;
  value: string;
  change?: string;
  changeType?: "positive" | "negative" | "neutral";
  icon: React.ReactNode;
  iconBgColor?: string;
}

export function KpiCard({ 
  title, 
  value, 
  change, 
  changeType = "neutral", 
  icon, 
  iconBgColor = "bg-blue-100" 
}: KpiCardProps) {
  const changeColorClass = {
    positive: "text-green-600",
    negative: "text-red-600",
    neutral: "text-secondary-600"
  };

  return (
    <Card className="hover:shadow-lg transition-shadow" data-testid={`card-kpi-${title.toLowerCase().replace(/\s+/g, '-')}`}>
      <CardContent className="p-6">
        <div className="flex items-center justify-between mb-4">
          <div className={cn("w-12 h-12 rounded-lg flex items-center justify-center", iconBgColor)}>
            {icon}
          </div>
          {change && (
            <span className={cn("text-sm font-semibold", changeColorClass[changeType])}>
              {changeType === "positive" && "+"}
              {change}
            </span>
          )}
        </div>
        <h3 className="text-2xl font-bold text-secondary-900 mb-1" data-testid={`text-kpi-value-${title.toLowerCase().replace(/\s+/g, '-')}`}>
          {value}
        </h3>
        <p className="text-secondary-600 text-sm" data-testid={`text-kpi-title-${title.toLowerCase().replace(/\s+/g, '-')}`}>
          {title}
        </p>
      </CardContent>
    </Card>
  );
}
