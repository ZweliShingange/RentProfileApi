import { Button } from "@/components/ui/button";
import { CheckCircle2 } from "lucide-react";

interface Props {
  role: "landlord" | "tenant";
  onDashboard: () => void;
}

const VerificationSuccess = ({ role, onDashboard }: Props) => {
  const checks = [
    "Identity Verified",
    "Profile Completed",
    "Secure Account Created",
    ...(role === "landlord" ? ["Bank Account Linked"] : []),
  ];

  return (
    <div className="glass-card rounded-xl p-8 text-center">
      <div className="w-20 h-20 rounded-full bg-success/10 flex items-center justify-center mx-auto mb-6 animate-check-bounce">
        <CheckCircle2 className="w-10 h-10 text-success" />
      </div>
      <h2 className="text-2xl font-display font-bold mb-2">You're all set!</h2>
      <p className="text-sm text-muted-foreground mb-8">Your account has been successfully created and verified.</p>

      <div className="space-y-3 mb-8 text-left max-w-xs mx-auto">
        {checks.map((check) => (
          <div key={check} className="flex items-center gap-3">
            <CheckCircle2 className="w-5 h-5 text-success shrink-0" />
            <span className="text-sm font-medium">{check}</span>
          </div>
        ))}
      </div>

      {role === "tenant" && (
        <p className="text-xs text-muted-foreground mb-6 bg-primary/5 border border-primary/10 rounded-lg p-3">
          Apply faster next time using your Verified Rental Profile.
        </p>
      )}

      <Button size="lg" className="w-full" onClick={onDashboard}>
        Go to Dashboard
      </Button>
    </div>
  );
};

export default VerificationSuccess;
