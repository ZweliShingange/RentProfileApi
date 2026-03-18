import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { CheckCircle2, ArrowRight } from "lucide-react";

const AppSubmitted = ({ onDashboard, propertyId }: { onDashboard: () => void; propertyId?: string }) => {
  return (
    <Card>
      <CardContent className="text-center py-10 space-y-6 animate-fade-in">
        <div className="w-16 h-16 rounded-full bg-success/10 flex items-center justify-center mx-auto animate-check-bounce">
          <CheckCircle2 className="w-8 h-8 text-success" />
        </div>
        <div>
          <h2 className="text-xl font-display font-bold">Application Submitted!</h2>
          <p className="text-sm text-muted-foreground mt-2">
            Your application has been sent to the landlord for review.
          </p>
        </div>

        <div className="space-y-2 text-left mx-auto max-w-xs">
          {["Identity Verified", "Financial Documents Attached", "Credit Score Shared", "Application Sent"].map((item) => (
            <div key={item} className="flex items-center gap-2 text-sm">
              <CheckCircle2 className="w-4 h-4 text-success flex-shrink-0" />
              <span>{item}</span>
            </div>
          ))}
        </div>

        <div className="p-3 rounded-lg bg-primary/5 border border-primary/10">
          <p className="text-xs text-muted-foreground">
            <span className="font-medium text-foreground">Apply faster next time</span> — your Verified Rental Profile is saved.
          </p>
        </div>

        <Button className="w-full gap-2" onClick={onDashboard}>
          Go to Dashboard <ArrowRight className="w-4 h-4" />
        </Button>
      </CardContent>
    </Card>
  );
};

export default AppSubmitted;
