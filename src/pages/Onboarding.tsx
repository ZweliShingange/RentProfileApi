import { useState } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import StepProgress from "@/components/onboarding/StepProgress";
import AccountCreation from "@/components/onboarding/AccountCreation";
import ContactVerification from "@/components/onboarding/ContactVerification";
import DataConsent from "@/components/onboarding/DataConsent";
import IdentityVerification from "@/components/onboarding/IdentityVerification";
import ProfileSetup from "@/components/onboarding/ProfileSetup";
import BankLinking from "@/components/onboarding/BankLinking";
import VerificationSuccess from "@/components/onboarding/VerificationSuccess";
import { Home } from "lucide-react";

type UserRole = "landlord" | "tenant";

const Onboarding = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const role = (searchParams.get("role") as UserRole) || "tenant";

  const steps = role === "landlord"
    ? ["Account", "Verify", "Consent", "Identity", "Profile", "Bank", "Done"]
    : ["Account", "Verify", "Consent", "Identity", "Profile", "Done"];

  const [currentStep, setCurrentStep] = useState(0);

  const next = () => setCurrentStep((s) => Math.min(s + 1, steps.length - 1));

  const renderStep = () => {
    const stepName = steps[currentStep];
    switch (stepName) {
      case "Account": return <AccountCreation onNext={next} />;
      case "Verify": return <ContactVerification onNext={next} />;
      case "Consent": return <DataConsent onNext={next} />;
      case "Identity": return <IdentityVerification onNext={next} />;
      case "Profile": return <ProfileSetup role={role} onNext={next} />;
      case "Bank": return <BankLinking onNext={next} />;
      case "Done": return <VerificationSuccess role={role} onDashboard={() => navigate(`/dashboard?role=${role}`)} />;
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

export default Onboarding;
