import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { CheckCircle2, FileText, User, CreditCard, ArrowRight, AlertTriangle } from "lucide-react";

const TenantDashboard = () => {
  return (
    <div className="animate-fade-in">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-display font-bold">Dashboard</h1>
          <p className="text-sm text-muted-foreground">Welcome back, Tenant</p>
        </div>
        <Badge className="gap-1.5 bg-success/10 text-success border-success/20 hover:bg-success/15">
          <CheckCircle2 className="w-3.5 h-3.5" />
          Verified Rental Profile
        </Badge>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 mb-8">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Applications</CardTitle>
            <FileText className="w-4 h-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-display font-bold">1</div>
            <p className="text-xs text-muted-foreground mt-1">Pending review</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Credit Score</CardTitle>
            <CreditCard className="w-4 h-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-display font-bold">640</div>
            <Badge className="mt-1 text-xs bg-success/10 text-success border-success/20">Good</Badge>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Identity</CardTitle>
            <User className="w-4 h-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-display font-bold text-success">Verified</div>
            <p className="text-xs text-muted-foreground mt-1">ID confirmed</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Documents</CardTitle>
            <CheckCircle2 className="w-4 h-4 text-success" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-display font-bold">3</div>
            <p className="text-xs text-muted-foreground mt-1">Uploaded</p>
          </CardContent>
        </Card>
      </div>

      {/* Document expiry warning */}
      <div className="flex items-start gap-3 p-4 rounded-lg bg-warning/10 border border-warning/20 mb-6">
        <AlertTriangle className="w-5 h-5 text-warning mt-0.5 flex-shrink-0" />
        <div>
          <p className="text-sm font-medium">Bank statements expiring soon</p>
          <p className="text-xs text-muted-foreground mt-0.5">Your statements must cover the latest 3 months. Please update by 1 April 2026.</p>
        </div>
        <Button size="sm" variant="outline" className="ml-auto flex-shrink-0">Update</Button>
      </div>

      {/* Applications list */}
      <h2 className="font-display font-semibold text-lg mb-3">My Applications</h2>
      <Card className="mb-6">
        <CardContent className="p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-16 h-12 rounded-lg bg-muted overflow-hidden">
                <img src="https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=200&q=60" alt="" className="w-full h-full object-cover" />
              </div>
              <div>
                <p className="font-medium text-sm">Modern 2-Bedroom Apartment</p>
                <p className="text-xs text-muted-foreground">Sandton, Johannesburg</p>
              </div>
            </div>
            <div className="text-right">
              <Badge variant="secondary">Under Review</Badge>
              <p className="text-xs text-muted-foreground mt-1">Applied 4 Mar</p>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="p-4 rounded-lg bg-primary/5 border border-primary/10 text-center">
        <p className="text-sm text-muted-foreground">
          <span className="font-medium text-foreground">Apply faster next time</span> — your Verified Rental Profile lets you apply to any property in one click.
        </p>
      </div>
    </div>
  );
};

export default TenantDashboard;
