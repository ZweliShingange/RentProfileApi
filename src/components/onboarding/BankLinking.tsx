import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Landmark, CheckCircle2, Shield } from "lucide-react";

interface Props { onNext: () => void; }

const BankLinking = ({ onNext }: Props) => {
  const [linked, setLinked] = useState(false);

  if (linked) {
    return (
      <div className="glass-card rounded-xl p-8 text-center">
        <div className="w-16 h-16 rounded-full bg-success/10 flex items-center justify-center mx-auto mb-4 animate-check-bounce">
          <CheckCircle2 className="w-8 h-8 text-success" />
        </div>
        <h2 className="text-xl font-display font-bold mb-2">Bank Account Linked</h2>
        <p className="text-sm text-muted-foreground mb-6">Your payout account has been securely verified.</p>
        <Button size="lg" className="w-full" onClick={onNext}>Continue</Button>
      </div>
    );
  }

  return (
    <div className="glass-card rounded-xl p-6 sm:p-8 text-center">
      <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
        <Landmark className="w-8 h-8 text-primary" />
      </div>
      <h2 className="text-2xl font-display font-bold mb-2">Link your bank account</h2>
      <p className="text-sm text-muted-foreground mb-2">Securely connect your bank for rent payouts.</p>

      <div className="flex items-center justify-center gap-1.5 text-xs text-muted-foreground mb-8">
        <Shield className="w-3.5 h-3.5" />
        Your banking details are securely verified. We never store your banking credentials.
      </div>

      <Button size="lg" className="w-full" onClick={() => setLinked(true)}>
        Connect Bank Account
      </Button>
    </div>
  );
};

export default BankLinking;
