import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Users, Copy, CheckCircle2 } from "lucide-react";

const AppOccupants = ({ onNext }: { onNext: () => void }) => {
  const [count, setCount] = useState(1);
  const [invitesSent, setInvitesSent] = useState(false);
  const [copiedId, setCopiedId] = useState<number | null>(null);

  const coTenants = Array.from({ length: Math.max(0, count - 1) }, (_, i) => ({
    id: i + 1,
    link: `https://rentsafe.app/co-tenant/invite-${String(i + 1).padStart(3, "0")}`,
  }));

  const handleCopy = (id: number, link: string) => {
    navigator.clipboard.writeText(link);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <Card>
      <CardHeader className="text-center">
        <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-2">
          <Users className="w-5 h-5 text-primary" />
        </div>
        <CardTitle>Occupants</CardTitle>
        <CardDescription>How many people will live in this property?</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div>
          <Label>Number of Occupants (including yourself)</Label>
          <Input
            type="number"
            min={1}
            max={10}
            value={count}
            onChange={(e) => { setCount(Number(e.target.value)); setInvitesSent(false); }}
          />
        </div>

        {count > 1 && (
          <div className="space-y-3 animate-fade-in">
            <p className="text-sm text-muted-foreground">
              Co-tenants must complete identity verification and credit checks. Share invite links below.
            </p>
            {coTenants.map((ct) => (
              <div key={ct.id} className="flex items-center gap-2 p-3 bg-muted rounded-lg">
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium">Co-tenant {ct.id}</p>
                  <p className="text-xs text-muted-foreground truncate">{ct.link}</p>
                </div>
                <Button size="sm" variant="outline" onClick={() => handleCopy(ct.id, ct.link)}>
                  {copiedId === ct.id ? <CheckCircle2 className="w-3.5 h-3.5 text-success" /> : <Copy className="w-3.5 h-3.5" />}
                </Button>
              </div>
            ))}
            {!invitesSent && (
              <Button variant="secondary" className="w-full" onClick={() => setInvitesSent(true)}>
                Send All Invites
              </Button>
            )}
            {invitesSent && (
              <Badge className="w-full justify-center py-2 bg-success/10 text-success border-success/20">
                <CheckCircle2 className="w-3.5 h-3.5 mr-1.5" /> Invites sent
              </Badge>
            )}
          </div>
        )}

        <Button className="w-full" onClick={onNext}>
          Continue
        </Button>
      </CardContent>
    </Card>
  );
};

export default AppOccupants;
