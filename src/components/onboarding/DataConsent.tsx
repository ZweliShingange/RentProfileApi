import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Shield } from "lucide-react";

interface Props { onNext: () => void; }

const DataConsent = ({ onNext }: Props) => {
  const [consented, setConsented] = useState(false);

  return (
    <div className="glass-card rounded-xl p-6 sm:p-8">
      <div className="flex items-center gap-3 mb-4">
        <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
          <Shield className="w-5 h-5 text-primary" />
        </div>
        <div>
          <h2 className="text-xl font-display font-bold">Data Processing Consent</h2>
          <p className="text-xs text-muted-foreground">Required for compliance</p>
        </div>
      </div>

      <ScrollArea className="h-48 rounded-lg border border-border p-4 mb-6">
        <div className="text-sm text-muted-foreground leading-relaxed space-y-3">
          <p>
            By continuing, you consent to the platform collecting and processing your personal information for rental applications, identity verification, and tenant screening in accordance with data protection laws.
          </p>
          <p>
            Your data will be used to create a Verified Rental Profile that allows you to apply for properties securely and efficiently. You may withdraw consent at any time through your account settings.
          </p>
          <p>
            We implement appropriate technical and organisational measures to protect your personal information against unauthorised access, loss, or misuse.
          </p>
          <p>
            Your information will only be shared with landlords you explicitly apply to and verified service providers necessary for identity verification and payment processing.
          </p>
        </div>
      </ScrollArea>

      <div className="flex items-start gap-2 mb-6">
        <Checkbox id="consent" checked={consented} onCheckedChange={(v) => setConsented(v === true)} className="mt-0.5" />
        <Label htmlFor="consent" className="text-sm leading-snug cursor-pointer">
          I consent to the processing of my personal information as described above.
        </Label>
      </div>

      <Button size="lg" className="w-full" disabled={!consented} onClick={onNext}>
        Continue
      </Button>
    </div>
  );
};

export default DataConsent;
