import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { Eye, EyeOff } from "lucide-react";

interface Props { onNext: () => void; }

const AccountCreation = ({ onNext }: Props) => {
  const [form, setForm] = useState({ name: "", email: "", mobile: "", password: "", confirm: "" });
  const [agreed, setAgreed] = useState(false);
  const [showPw, setShowPw] = useState(false);

  const strength = form.password.length >= 12 ? 3 : form.password.length >= 8 ? 2 : form.password.length >= 4 ? 1 : 0;
  const strengthLabel = ["", "Weak", "Good", "Strong"][strength];
  const strengthColor = ["bg-border", "bg-destructive", "bg-warning", "bg-success"][strength];

  const valid = form.name && form.email && form.mobile && form.password.length >= 8 && form.password === form.confirm && agreed;

  const update = (field: string) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm((f) => ({ ...f, [field]: e.target.value }));

  return (
    <div className="glass-card rounded-xl p-6 sm:p-8">
      <h2 className="text-2xl font-display font-bold mb-1">Create your account</h2>
      <p className="text-sm text-muted-foreground mb-6">Get started in under 2 minutes</p>

      <div className="space-y-4">
        <div>
          <Label htmlFor="name">Full Name</Label>
          <Input id="name" placeholder="John Doe" value={form.name} onChange={update("name")} className="mt-1.5" />
        </div>
        <div>
          <Label htmlFor="email">Email Address</Label>
          <Input id="email" type="email" placeholder="john@example.com" value={form.email} onChange={update("email")} className="mt-1.5" />
        </div>
        <div>
          <Label htmlFor="mobile">Mobile Number</Label>
          <Input id="mobile" type="tel" placeholder="+27 82 000 0000" value={form.mobile} onChange={update("mobile")} className="mt-1.5" />
        </div>
        <div>
          <Label htmlFor="password">Password</Label>
          <div className="relative mt-1.5">
            <Input id="password" type={showPw ? "text" : "password"} value={form.password} onChange={update("password")} />
            <button type="button" onClick={() => setShowPw(!showPw)} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground">
              {showPw ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </button>
          </div>
          {form.password && (
            <div className="flex items-center gap-2 mt-2">
              <div className="flex gap-1 flex-1">
                {[1, 2, 3].map((i) => (
                  <div key={i} className={`h-1 flex-1 rounded-full ${i <= strength ? strengthColor : "bg-border"}`} />
                ))}
              </div>
              <span className="text-xs text-muted-foreground">{strengthLabel}</span>
            </div>
          )}
        </div>
        <div>
          <Label htmlFor="confirm">Confirm Password</Label>
          <Input id="confirm" type="password" value={form.confirm} onChange={update("confirm")} className="mt-1.5" />
          {form.confirm && form.confirm !== form.password && (
            <p className="text-xs text-destructive mt-1">Passwords do not match</p>
          )}
        </div>

        <div className="flex items-start gap-2 pt-2">
          <Checkbox id="terms" checked={agreed} onCheckedChange={(v) => setAgreed(v === true)} className="mt-0.5" />
          <Label htmlFor="terms" className="text-sm text-muted-foreground leading-snug cursor-pointer">
            I agree to the Terms of Use and Privacy Policy
          </Label>
        </div>

        <Button className="w-full mt-2" size="lg" disabled={!valid} onClick={onNext}>
          Continue
        </Button>
      </div>
    </div>
  );
};

export default AccountCreation;
