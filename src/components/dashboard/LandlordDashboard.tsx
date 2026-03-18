import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Table, TableHeader, TableHead, TableBody, TableRow, TableCell } from "@/components/ui/table";
import { Plus, Wallet, CheckCircle2, Building, Eye, FileText, UserCheck, UserX } from "lucide-react";

const MOCK_APPLICANTS = [
  { id: 1, name: "Thabo Mokoena", creditScore: 680, income: "R22,000", occupants: 2, risk: "Low", status: "pending", applied: "3 Mar" },
  { id: 2, name: "Naledi Dlamini", creditScore: 640, income: "R18,500", occupants: 1, risk: "Low", status: "pending", applied: "4 Mar" },
  { id: 3, name: "Sipho Nkosi", creditScore: 520, income: "R15,000", occupants: 3, risk: "Medium", status: "pending", applied: "4 Mar" },
];

const riskColor = (risk: string) => {
  if (risk === "Low") return "bg-success/10 text-success border-success/20";
  if (risk === "Medium") return "bg-warning/10 text-warning border-warning/20";
  return "bg-destructive/10 text-destructive border-destructive/20";
};

const LandlordDashboard = () => {
  const [applicants, setApplicants] = useState(MOCK_APPLICANTS);

  const updateStatus = (id: number, status: string) => {
    setApplicants((prev) => prev.map((a) => (a.id === id ? { ...a, status } : a)));
  };

  return (
    <div className="animate-fade-in">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-display font-bold">Dashboard</h1>
          <p className="text-sm text-muted-foreground">Welcome back, Landlord</p>
        </div>
        <Button className="gap-2">
          <Plus className="w-4 h-4" /> Add Property
        </Button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Wallet Balance</CardTitle>
            <Wallet className="w-4 h-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-display font-bold">R0.00</div>
            <p className="text-xs text-muted-foreground mt-1">No payouts yet</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Properties</CardTitle>
            <Building className="w-4 h-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-display font-bold">1</div>
            <p className="text-xs text-muted-foreground mt-1">1 active listing</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Applicants</CardTitle>
            <CheckCircle2 className="w-4 h-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-display font-bold">{applicants.length}</div>
            <p className="text-xs text-muted-foreground mt-1">Awaiting review</p>
          </CardContent>
        </Card>
      </div>

      {/* Applicant Comparison Table */}
      <h2 className="font-display font-semibold text-lg mb-3">Applicants — Modern 2-Bed Apartment, Sandton</h2>
      <Card>
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Applicant</TableHead>
                <TableHead>Credit Score</TableHead>
                <TableHead>Income</TableHead>
                <TableHead>Occupants</TableHead>
                <TableHead>Risk</TableHead>
                <TableHead>Applied</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {applicants.map((a) => (
                <TableRow key={a.id}>
                  <TableCell className="font-medium">{a.name}</TableCell>
                  <TableCell>
                    <span className="font-display font-semibold">{a.creditScore}</span>
                  </TableCell>
                  <TableCell>{a.income}</TableCell>
                  <TableCell>{a.occupants}</TableCell>
                  <TableCell>
                    <Badge className={riskColor(a.risk)} variant="outline">{a.risk}</Badge>
                  </TableCell>
                  <TableCell className="text-muted-foreground text-sm">{a.applied}</TableCell>
                  <TableCell>
                    <div className="flex items-center justify-end gap-1">
                      <Button size="icon" variant="ghost" title="View documents">
                        <Eye className="w-4 h-4" />
                      </Button>
                      {a.status === "pending" ? (
                        <>
                          <Button size="icon" variant="ghost" className="text-success hover:text-success" title="Approve" onClick={() => updateStatus(a.id, "approved")}>
                            <UserCheck className="w-4 h-4" />
                          </Button>
                          <Button size="icon" variant="ghost" className="text-destructive hover:text-destructive" title="Reject" onClick={() => updateStatus(a.id, "rejected")}>
                            <UserX className="w-4 h-4" />
                          </Button>
                        </>
                      ) : (
                        <Badge variant={a.status === "approved" ? "default" : "destructive"} className="text-xs">
                          {a.status === "approved" ? "Approved" : "Rejected"}
                        </Badge>
                      )}
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </Card>
    </div>
  );
};

export default LandlordDashboard;
