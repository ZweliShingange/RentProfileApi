import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Upload, Loader2, CheckCircle2, AlertTriangle, RotateCcw } from "lucide-react";

interface Props { onNext: () => void; }

type VerifyState = "form" | "loading" | "success" | "review" | "retry";

const IdentityVerification = ({ onNext }: Props) => {
  const [idNumber, setIdNumber] = useState("");
  const [fileName, setFileName] = useState("");
  const [state, setState] = useState<VerifyState>("form");

  const handleVerify = () => {
    setState("loading");
    setTimeout(() => setState("success"), 2500);
  };

  if (state === "loading") {
    return (
      <div className="glass-card rounded-xl p-8 text-center">
        <Loader2 className="w-12 h-12 text-primary animate-spin mx-auto mb-4" />
        <h2 className="text-xl font-display font-bold mb-2">Verifying your identity…</h2>
        <p className="text-sm text-muted-foreground">This usually takes a few seconds</p>
      </div>
    );
  }

  if (state === "success") {
    return (
      <div className="glass-card rounded-xl p-8 text-center">
        <div className="w-16 h-16 rounded-full bg-success/10 flex items-center justify-center mx-auto mb-4 animate-check-bounce">
          <CheckCircle2 className="w-8 h-8 text-success" />
        </div>
        <h2 className="text-xl font-display font-bold mb-2">Identity Verified</h2>
        <p className="text-sm text-muted-foreground mb-6">Your identity has been successfully confirmed.</p>
        <Button size="lg" className="w-full" onClick={onNext}>Continue</Button>
      </div>
    );
  }

  if (state === "review") {
    return (
      <div className="glass-card rounded-xl p-8 text-center">
        <div className="w-16 h-16 rounded-full bg-warning/10 flex items-center justify-center mx-auto mb-4">
          <AlertTriangle className="w-8 h-8 text-warning" />
        </div>
        <h2 className="text-xl font-display font-bold mb-2">Manual Review Required</h2>
        <p className="text-sm text-muted-foreground mb-6">We'll review your documents and notify you within 24 hours.</p>
        <Button size="lg" className="w-full" onClick={onNext}>Continue</Button>
      </div>
    );
  }

  if (state === "retry") {
    return (
      <div className="glass-card rounded-xl p-8 text-center">
        <div className="w-16 h-16 rounded-full bg-destructive/10 flex items-center justify-center mx-auto mb-4">
          <RotateCcw className="w-8 h-8 text-destructive" />
        </div>
        <h2 className="text-xl font-display font-bold mb-2">Verification Failed</h2>
        <p className="text-sm text-muted-foreground mb-6">Please try again with a clearer document image.</p>
        <Button size="lg" className="w-full" onClick={() => setState("form")}>Retry</Button>
      </div>
    );
  }

  return (
    <div className="glass-card rounded-xl p-6 sm:p-8">
      <h2 className="text-2xl font-display font-bold mb-1">Verify your identity</h2>
      <p className="text-sm text-muted-foreground mb-6">We need to confirm your identity to keep the platform safe</p>

      <div className="space-y-4">
        <div>
          <Label htmlFor="idnum">South African ID Number</Label>
          <Input id="idnum" placeholder="e.g. 9001015009087" value={idNumber} onChange={(e) => setIdNumber(e.target.value)} className="mt-1.5" maxLength={13} />
        </div>

        <div>
          <Label>Upload ID Document</Label>
          <label className="mt-1.5 flex flex-col items-center justify-center border-2 border-dashed border-border rounded-lg p-6 cursor-pointer hover:border-primary/50 transition-colors">
            <Upload className="w-8 h-8 text-muted-foreground mb-2" />
            <span className="text-sm text-muted-foreground">
              {fileName || "Click to upload or drag and drop"}
            </span>
            <input type="file" className="hidden" accept="image/*,.pdf" onChange={(e) => setFileName(e.target.files?.[0]?.name || "")} />
          </label>
        </div>

        <Button size="lg" className="w-full" disabled={idNumber.length < 13 || !fileName} onClick={handleVerify}>
          Verify Identity
        </Button>
      </div>
    </div>
  );
};

export default IdentityVerification;
