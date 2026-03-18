import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Upload, Camera, CheckCircle2, Loader2, AlertTriangle } from "lucide-react";

type Status = "idle" | "uploading" | "verifying" | "success" | "retry";

const AppIdentityVerification = ({ onNext }: { onNext: () => void }) => {
  const [idFile, setIdFile] = useState<string | null>(null);
  const [selfie, setSelfie] = useState<string | null>(null);
  const [status, setStatus] = useState<Status>("idle");

  const handleVerify = () => {
    setStatus("uploading");
    setTimeout(() => setStatus("verifying"), 1000);
    setTimeout(() => setStatus("success"), 2500);
  };

  return (
    <Card>
      <CardHeader className="text-center">
        <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-2">
          <Camera className="w-5 h-5 text-primary" />
        </div>
        <CardTitle>Identity Verification</CardTitle>
        <CardDescription>Upload your ID document and take a selfie to verify your identity</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {status === "verifying" && (
          <div className="text-center py-8 animate-fade-in">
            <Loader2 className="w-10 h-10 text-primary animate-spin mx-auto mb-3" />
            <p className="font-medium">Verifying your identity…</p>
            <p className="text-sm text-muted-foreground mt-1">Matching ID photo with selfie</p>
          </div>
        )}
        {status === "success" && (
          <div className="text-center py-8 animate-fade-in">
            <div className="w-12 h-12 rounded-full bg-success/10 flex items-center justify-center mx-auto mb-3">
              <CheckCircle2 className="w-6 h-6 text-success" />
            </div>
            <p className="font-display font-semibold">Identity Verified</p>
            <p className="text-sm text-muted-foreground mt-1">Your identity has been successfully confirmed</p>
            <Button className="w-full mt-6" onClick={onNext}>Continue</Button>
          </div>
        )}
        {status === "retry" && (
          <div className="text-center py-8 animate-fade-in">
            <div className="w-12 h-12 rounded-full bg-warning/10 flex items-center justify-center mx-auto mb-3">
              <AlertTriangle className="w-6 h-6 text-warning" />
            </div>
            <p className="font-display font-semibold">Verification Failed</p>
            <p className="text-sm text-muted-foreground mt-1">Please retake your selfie with better lighting</p>
            <Button className="w-full mt-6" onClick={() => { setStatus("idle"); setSelfie(null); }}>Try Again</Button>
          </div>
        )}
        {(status === "idle" || status === "uploading") && (
          <>
            <div
              className={`border-2 border-dashed rounded-xl p-6 text-center cursor-pointer transition-colors ${idFile ? "border-success bg-success/5" : "border-border hover:border-primary/50"}`}
              onClick={() => setIdFile("id-document.jpg")}
            >
              {idFile ? (
                <div className="flex items-center justify-center gap-2 text-success">
                  <CheckCircle2 className="w-5 h-5" />
                  <span className="font-medium text-sm">ID Document uploaded</span>
                </div>
              ) : (
                <>
                  <Upload className="w-8 h-8 text-muted-foreground mx-auto mb-2" />
                  <p className="text-sm font-medium">Upload ID Document</p>
                  <p className="text-xs text-muted-foreground mt-1">JPG, PNG or PDF • Max 10MB</p>
                </>
              )}
            </div>

            <div
              className={`border-2 border-dashed rounded-xl p-6 text-center cursor-pointer transition-colors ${selfie ? "border-success bg-success/5" : "border-border hover:border-primary/50"}`}
              onClick={() => setSelfie("selfie.jpg")}
            >
              {selfie ? (
                <div className="flex items-center justify-center gap-2 text-success">
                  <CheckCircle2 className="w-5 h-5" />
                  <span className="font-medium text-sm">Selfie captured</span>
                </div>
              ) : (
                <>
                  <Camera className="w-8 h-8 text-muted-foreground mx-auto mb-2" />
                  <p className="text-sm font-medium">Take a Selfie</p>
                  <p className="text-xs text-muted-foreground mt-1">Ensure good lighting and a clear face</p>
                </>
              )}
            </div>

            <Button
              className="w-full"
              disabled={!idFile || !selfie || status === "uploading"}
              onClick={handleVerify}
            >
              {status === "uploading" ? (
                <><Loader2 className="w-4 h-4 animate-spin" /> Uploading…</>
              ) : (
                "Verify Identity"
              )}
            </Button>
          </>
        )}
      </CardContent>
    </Card>
  );
};

export default AppIdentityVerification;
