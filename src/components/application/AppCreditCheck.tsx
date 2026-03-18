import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Badge } from "@/components/ui/badge";
import { Shield, Loader2, CheckCircle2 } from "lucide-react";

type Status = "consent" | "running" | "done";

const AppCreditCheck = ({ onNext }: { onNext: () => void }) => {
  const [consented, setConsented] = useState(false);
  const [status, setStatus] = useState<Status>("consent");

  const runCheck = () => {
    setStatus("running");
    setTimeout(() => setStatus("done"), 2500);
  };

  return (
    <Card>
      <CardHeader className="text-center">
        <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-2">
          <Shield className="w-5 h-5 text-primary" />
        </div>
        <CardTitle>Credit Check</CardTitle>
        <CardDescription>We'll verify your credit score via an accredited bureau</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {status === "consent" && (
          <div className="space-y-4 animate-fade-in">
            <div className="p-4 rounded-lg bg-muted text-sm text-muted-foreground leading-relaxed">
              By consenting, you authorise RentSafe to request your credit report from an accredited credit bureau
              (TransUnion, Experian, or XDS) for the purpose of assessing your rental application. This check is a
              soft inquiry and will not affect your credit score.
            </div>
            <div className="flex items-start gap-3">
              <Checkbox
                id="credit-consent"
                checked={consented}
                onCheckedChange={(v) => setConsented(!!v)}
              />
              <label htmlFor="credit-consent" className="text-sm leading-snug cursor-pointer">
                I consent to a credit check being performed on my profile
              </label>
            </div>
            <Button className="w-full" disabled={!consented} onClick={runCheck}>
              Run Credit Check
            </Button>
          </div>
        )}
        {status === "running" && (
          <div className="text-center py-10 animate-fade-in">
            <Loader2 className="w-10 h-10 text-primary animate-spin mx-auto mb-3" />
            <p className="font-medium">Running credit check…</p>
            <p className="text-sm text-muted-foreground mt-1">This usually takes a few seconds</p>
          </div>
        )}
        {status === "done" && (
          <div className="text-center py-6 animate-fade-in space-y-4">
            <div className="w-12 h-12 rounded-full bg-success/10 flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-6 h-6 text-success" />
            </div>
            <div>
              <p className="text-4xl font-display font-bold text-foreground">640</p>
              <Badge className="mt-2 bg-success/10 text-success border-success/20">Good Standing</Badge>
            </div>
            <p className="text-sm text-muted-foreground">
              Your credit score will be shared with the landlord as part of your application.
            </p>
            <Button className="w-full" onClick={onNext}>Continue</Button>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default AppCreditCheck;
