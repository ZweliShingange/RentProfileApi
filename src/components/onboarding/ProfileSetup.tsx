import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Upload, Info } from "lucide-react";

interface Props { role: "landlord" | "tenant"; onNext: () => void; }

const ProfileSetup = ({ role, onNext }: Props) => {
  const [tenantForm, setTenantForm] = useState({ employment: "", employer: "", income: "", occupants: "", payslip: "" });
  const [landlordForm, setLandlordForm] = useState({ ownership: "", properties: "", payout: "" });

  if (role === "tenant") {
    const valid = tenantForm.employment && tenantForm.income && tenantForm.occupants;
    return (
      <div className="glass-card rounded-xl p-6 sm:p-8">
        <h2 className="text-2xl font-display font-bold mb-1">Rental Profile</h2>
        <p className="text-sm text-muted-foreground mb-4">Step 1 of 3 — Employment & Income</p>

        <div className="bg-primary/5 border border-primary/10 rounded-lg p-3 mb-6 flex items-start gap-2">
          <Info className="w-4 h-4 text-primary mt-0.5 shrink-0" />
          <p className="text-xs text-muted-foreground">
            Your information will be saved securely as a Verified Rental Profile so you don't need to re-upload documents when applying for other properties.
          </p>
        </div>

        <div className="space-y-4">
          <div>
            <Label>Employment Status</Label>
            <Select value={tenantForm.employment} onValueChange={(v) => setTenantForm((f) => ({ ...f, employment: v }))}>
              <SelectTrigger className="mt-1.5"><SelectValue placeholder="Select status" /></SelectTrigger>
              <SelectContent>
                <SelectItem value="employed">Employed</SelectItem>
                <SelectItem value="self-employed">Self-employed</SelectItem>
                <SelectItem value="unemployed">Unemployed</SelectItem>
                <SelectItem value="student">Student</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label htmlFor="employer">Employer Name</Label>
            <Input id="employer" placeholder="Company name" value={tenantForm.employer} onChange={(e) => setTenantForm((f) => ({ ...f, employer: e.target.value }))} className="mt-1.5" />
          </div>
          <div>
            <Label>Monthly Income Range</Label>
            <Select value={tenantForm.income} onValueChange={(v) => setTenantForm((f) => ({ ...f, income: v }))}>
              <SelectTrigger className="mt-1.5"><SelectValue placeholder="Select range" /></SelectTrigger>
              <SelectContent>
                <SelectItem value="0-10000">R0 – R10,000</SelectItem>
                <SelectItem value="10000-25000">R10,000 – R25,000</SelectItem>
                <SelectItem value="25000-50000">R25,000 – R50,000</SelectItem>
                <SelectItem value="50000+">R50,000+</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label htmlFor="occupants">Number of Occupants</Label>
            <Input id="occupants" type="number" min="1" placeholder="1" value={tenantForm.occupants} onChange={(e) => setTenantForm((f) => ({ ...f, occupants: e.target.value }))} className="mt-1.5" />
          </div>
          <div>
            <Label>Upload Payslip</Label>
            <label className="mt-1.5 flex flex-col items-center justify-center border-2 border-dashed border-border rounded-lg p-4 cursor-pointer hover:border-primary/50 transition-colors">
              <Upload className="w-6 h-6 text-muted-foreground mb-1" />
              <span className="text-sm text-muted-foreground">{tenantForm.payslip || "Upload payslip"}</span>
              <input type="file" className="hidden" onChange={(e) => setTenantForm((f) => ({ ...f, payslip: e.target.files?.[0]?.name || "" }))} />
            </label>
          </div>
          <Button size="lg" className="w-full" disabled={!valid} onClick={onNext}>Continue</Button>
        </div>
      </div>
    );
  }

  // Landlord
  const valid = landlordForm.ownership && landlordForm.properties && landlordForm.payout;
  return (
    <div className="glass-card rounded-xl p-6 sm:p-8">
      <h2 className="text-2xl font-display font-bold mb-1">Landlord Profile</h2>
      <p className="text-sm text-muted-foreground mb-6">Tell us about your properties</p>

      <div className="space-y-4">
        <div>
          <Label>Ownership Type</Label>
          <Select value={landlordForm.ownership} onValueChange={(v) => setLandlordForm((f) => ({ ...f, ownership: v }))}>
            <SelectTrigger className="mt-1.5"><SelectValue placeholder="Select type" /></SelectTrigger>
            <SelectContent>
              <SelectItem value="individual">Individual Owner</SelectItem>
              <SelectItem value="company">Company / Trust</SelectItem>
              <SelectItem value="agent">Estate Agent</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div>
          <Label htmlFor="numprops">Number of Properties</Label>
          <Input id="numprops" type="number" min="1" placeholder="1" value={landlordForm.properties} onChange={(e) => setLandlordForm((f) => ({ ...f, properties: e.target.value }))} className="mt-1.5" />
        </div>
        <div>
          <Label>Preferred Payout Frequency</Label>
          <Select value={landlordForm.payout} onValueChange={(v) => setLandlordForm((f) => ({ ...f, payout: v }))}>
            <SelectTrigger className="mt-1.5"><SelectValue placeholder="Select frequency" /></SelectTrigger>
            <SelectContent>
              <SelectItem value="monthly">Monthly</SelectItem>
              <SelectItem value="biweekly">Bi-weekly</SelectItem>
              <SelectItem value="weekly">Weekly</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <Button size="lg" className="w-full" disabled={!valid} onClick={onNext}>Continue</Button>
      </div>
    </div>
  );
};

export default ProfileSetup;
