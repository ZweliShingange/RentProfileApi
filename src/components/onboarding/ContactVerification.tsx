import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { InputOTP, InputOTPGroup, InputOTPSlot } from "@/components/ui/input-otp";
import { Mail, CheckCircle2 } from "lucide-react";

interface Props { onNext: () => void; }

const ContactVerification = ({ onNext }: Props) => {
  const [step, setStep] = useState<"email" | "otp" | "success">("email");
  const [otp, setOtp] = useState("");
  const [timer, setTimer] = useState(30);

  useEffect(() => {
    if (step === "otp" && timer > 0) {
      const t = setTimeout(() => setTimer((v) => v - 1), 1000);
      return () => clearTimeout(t);
    }
  }, [step, timer]);

  if (step === "success") {
    return (
      <div className="glass-card rounded-xl p-8 text-center">
        <div className="w-16 h-16 rounded-full bg-success/10 flex items-center justify-center mx-auto mb-4 animate-check-bounce">
          <CheckCircle2 className="w-8 h-8 text-success" />
        </div>
        <h2 className="text-2xl font-display font-bold mb-2">Verified!</h2>
        <p className="text-sm text-muted-foreground mb-6">Your contact details have been confirmed.</p>
        <Button size="lg" className="w-full" onClick={onNext}>Continue</Button>
      </div>
    );
  }

  if (step === "otp") {
    return (
      <div className="glass-card rounded-xl p-6 sm:p-8">
        <h2 className="text-2xl font-display font-bold mb-1">Enter verification code</h2>
        <p className="text-sm text-muted-foreground mb-6">We sent a 6-digit code to your phone</p>

        <div className="flex justify-center mb-6">
          <InputOTP maxLength={6} value={otp} onChange={setOtp}>
            <InputOTPGroup>
              {[0, 1, 2, 3, 4, 5].map((i) => (
                <InputOTPSlot key={i} index={i} />
              ))}
            </InputOTPGroup>
          </InputOTP>
        </div>

        <Button size="lg" className="w-full" disabled={otp.length < 6} onClick={() => setStep("success")}>
          Verify
        </Button>

        <p className="text-center text-sm text-muted-foreground mt-4">
          {timer > 0 ? `Resend in ${timer}s` : (
            <button className="text-primary font-medium" onClick={() => setTimer(30)}>Resend Code</button>
          )}
        </p>
      </div>
    );
  }

  return (
    <div className="glass-card rounded-xl p-6 sm:p-8 text-center">
      <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
        <Mail className="w-8 h-8 text-primary" />
      </div>
      <h2 className="text-2xl font-display font-bold mb-2">Verify your email</h2>
      <p className="text-sm text-muted-foreground mb-6">
        We've sent a verification link to your email address. Please check your inbox and click the link to continue.
      </p>
      <Button size="lg" className="w-full" onClick={() => { setStep("otp"); setTimer(30); }}>
        I've verified my email
      </Button>
    </div>
  );
};

export default ContactVerification;
