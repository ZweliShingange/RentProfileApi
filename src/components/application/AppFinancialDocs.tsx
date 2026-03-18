import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Upload, FileText, CheckCircle2, AlertTriangle } from "lucide-react";

const AppFinancialDocs = ({ onNext }: { onNext: () => void }) => {
  const [payslip, setPayslip] = useState(false);
  const [statements, setStatements] = useState(false);

  // Mock: statements are outdated
  const statementsOutdated = false;

  return (
    <Card>
      <CardHeader className="text-center">
        <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-2">
          <FileText className="w-5 h-5 text-primary" />
        </div>
        <CardTitle>Financial Documents</CardTitle>
        <CardDescription>Upload your payslip and bank statements for verification</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="p-3 rounded-lg bg-primary/5 border border-primary/10">
          <p className="text-xs text-muted-foreground">
            <span className="font-medium text-foreground">Reusable profile: </span>
            Your documents will be saved securely so you don't need to re-upload when applying for other properties.
          </p>
        </div>

        {/* Payslip */}
        <div
          className={`border-2 border-dashed rounded-xl p-5 text-center cursor-pointer transition-colors ${payslip ? "border-success bg-success/5" : "border-border hover:border-primary/50"}`}
          onClick={() => setPayslip(true)}
        >
          {payslip ? (
            <div className="flex items-center justify-center gap-2 text-success">
              <CheckCircle2 className="w-5 h-5" />
              <span className="font-medium text-sm">Latest payslip uploaded</span>
            </div>
          ) : (
            <>
              <Upload className="w-7 h-7 text-muted-foreground mx-auto mb-2" />
              <p className="text-sm font-medium">Upload Latest Payslip</p>
              <p className="text-xs text-muted-foreground mt-1">PDF or image • Expires after 30 days</p>
            </>
          )}
        </div>

        {/* Bank Statements */}
        <div
          className={`border-2 border-dashed rounded-xl p-5 text-center cursor-pointer transition-colors ${statements ? "border-success bg-success/5" : "border-border hover:border-primary/50"}`}
          onClick={() => setStatements(true)}
        >
          {statements ? (
            <div className="flex items-center justify-center gap-2 text-success">
              <CheckCircle2 className="w-5 h-5" />
              <span className="font-medium text-sm">3 months bank statements uploaded</span>
            </div>
          ) : (
            <>
              <Upload className="w-7 h-7 text-muted-foreground mx-auto mb-2" />
              <p className="text-sm font-medium">Upload 3 Months Bank Statements</p>
              <p className="text-xs text-muted-foreground mt-1">Must cover the latest 3 months</p>
            </>
          )}
        </div>

        {statementsOutdated && (
          <div className="flex items-start gap-2 p-3 rounded-lg bg-warning/10 border border-warning/20 animate-fade-in">
            <AlertTriangle className="w-4 h-4 text-warning mt-0.5" />
            <div>
              <p className="text-sm font-medium text-warning">Statements outdated</p>
              <p className="text-xs text-muted-foreground">Please upload statements covering the latest 3 months.</p>
            </div>
          </div>
        )}

        <Button className="w-full" disabled={!payslip || !statements} onClick={onNext}>
          Continue
        </Button>
      </CardContent>
    </Card>
  );
};

export default AppFinancialDocs;
