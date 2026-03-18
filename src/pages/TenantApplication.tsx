import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Home } from "lucide-react";
import StepProgress from "@/components/onboarding/StepProgress";
import AppPersonalInfo from "@/components/application/AppPersonalInfo";
import AppIdentityVerification from "@/components/application/AppIdentityVerification";
import AppOccupants from "@/components/application/AppOccupants";
import AppFinancialDocs from "@/components/application/AppFinancialDocs";
import AppCreditCheck from "@/components/application/AppCreditCheck";
import AppSubmitted from "@/components/application/AppSubmitted";

const steps = ["Personal", "Identity", "Occupants", "Financials", "Credit", "Done"];

const TenantApplication = () => {
  const navigate = useNavigate();
  const { propertyId } = useParams();
  const [currentStep, setCurrentStep] = useState(0);

  const next = () => setCurrentStep((s) => Math.min(s + 1, steps.length - 1));

  const renderStep = () => {
    switch (steps[currentStep]) {
      case "Personal": return <AppPersonalInfo onNext={next} />;
      case "Identity": return <AppIdentityVerification onNext={next} />;
      case "Occupants": return <AppOccupants onNext={next} />;
      case "Financials": return <AppFinancialDocs onNext={next} />;
      case "Credit": return <AppCreditCheck onNext={next} />;
      case "Done": return <AppSubmitted onDashboard={() => navigate("/dashboard?role=tenant")} propertyId={propertyId} />;
      default: return null;
    }
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <nav className="flex items-center gap-2 px-6 py-4">
        <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
          <Home className="w-4 h-4 text-primary-foreground" />
        </div>
        <span className="font-display font-bold text-lg">RentSafe</span>
      </nav>

      <div className="flex-1 flex flex-col items-center px-4 pb-12">
        <div className="w-full max-w-lg">
          <StepProgress steps={steps} current={currentStep} />
          <div className="mt-8 animate-fade-in" key={currentStep}>
            {renderStep()}
          </div>
        </div>
      </div>
    </div>
  );
};

export default TenantApplication;
