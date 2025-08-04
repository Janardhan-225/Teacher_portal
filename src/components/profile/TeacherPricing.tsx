import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { DollarSign, Package, Star, Calendar } from "lucide-react";

interface Package {
  id: string;
  name: string;
  sessions: number;
  price: number;
  description: string;
  popular?: boolean;
}

interface TeacherPricingProps {
  pricePerHour: number;
  packages: Package[];
  onBookSession: () => void;
}

export const TeacherPricing = ({ pricePerHour, packages, onBookSession }: TeacherPricingProps) => {
  return (
    <Card className="category-card">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <DollarSign className="w-5 h-5 text-primary" />
          Pricing & Packages
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Hourly Rate */}
        <div className="text-center p-4 bg-gradient-to-br from-primary/5 to-secondary/5 rounded-lg border border-primary/20">
          <div className="text-3xl font-bold text-primary">${pricePerHour}</div>
          <div className="text-sm text-muted-foreground">per hour</div>
        </div>

        {/* Package Options */}
        <div className="space-y-3">
          <h4 className="font-medium text-sm">Package Deals</h4>
          
          {packages.map((pkg) => (
            <div
              key={pkg.id}
              className={`relative p-4 rounded-lg border transition-all hover:shadow-md ${
                pkg.popular
                  ? "border-primary bg-primary/5"
                  : "border-border bg-card"
              }`}
            >
              {pkg.popular && (
                <Badge className="absolute -top-2 left-1/2 transform -translate-x-1/2 bg-primary text-primary-foreground">
                  <Star className="w-3 h-3 mr-1" />
                  Most Popular
                </Badge>
              )}
              
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <h5 className="font-semibold">{pkg.name}</h5>
                  <div className="text-right">
                    <div className="text-lg font-bold">${pkg.price}</div>
                    <div className="text-xs text-muted-foreground">
                      ${Math.round(pkg.price / pkg.sessions)}/session
                    </div>
                  </div>
                </div>
                
                <p className="text-sm text-muted-foreground">{pkg.description}</p>
                
                <div className="flex items-center gap-2 text-sm">
                  <Package className="w-4 h-4 text-primary" />
                  <span>{pkg.sessions} sessions</span>
                </div>
                
                <Button
                  variant={pkg.popular ? "default" : "outline"}
                  size="sm"
                  className="w-full mt-3"
                  onClick={onBookSession}
                >
                  <Calendar className="w-4 h-4 mr-2" />
                  Select Package
                </Button>
              </div>
            </div>
          ))}
        </div>

        {/* Value Proposition */}
        <div className="pt-4 border-t border-border">
          <div className="text-center space-y-2">
            <div className="flex items-center justify-center gap-2 text-sm text-success font-medium">
              <Star className="w-4 h-4" />
              <span>100% Money-Back Guarantee</span>
            </div>
            <p className="text-xs text-muted-foreground">
              If you're not satisfied with your first session, we'll refund you completely.
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};