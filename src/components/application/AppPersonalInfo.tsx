import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { User } from "lucide-react";

const AppPersonalInfo = ({ onNext }: { onNext: () => void }) => {
  const [form, setForm] = useState({ fullName: "", idNumber: "", phone: "", email: "" });

  const isValid = form.fullName && form.idNumber && form.phone && form.email;

  return (
    <Card>
      <CardHeader className="text-center">
        <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-2">
          <User className="w-5 h-5 text-primary" />
        </div>
        <CardTitle>Personal Information</CardTitle>
        <CardDescription>Your details for this rental application</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div>
          <Label>Full Name</Label>
          <Input value={form.fullName} onChange={(e) => setForm({ ...form, fullName: e.target.value })} placeholder="As per your ID" />
        </div>
        <div>
          <Label>SA ID Number</Label>
          <Input value={form.idNumber} onChange={(e) => setForm({ ...form, idNumber: e.target.value })} placeholder="13-digit ID number" maxLength={13} />
        </div>
        <div>
          <Label>Phone Number</Label>
          <Input value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} placeholder="071 234 5678" />
        </div>
        <div>
          <Label>Email Address</Label>
          <Input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="you@email.com" />
        </div>
        <Button className="w-full" disabled={!isValid} onClick={onNext}>Continue</Button>
      </CardContent>
    </Card>
  );
};

export default AppPersonalInfo;
