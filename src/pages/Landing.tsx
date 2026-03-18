import { useNavigate } from "react-router-dom";
import { Shield, Home, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const Landing = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Nav */}
      <nav className="flex items-center justify-between px-6 py-4 max-w-6xl mx-auto w-full">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
            <Home className="w-4 h-4 text-primary-foreground" />
          </div>
          <span className="font-display font-bold text-lg">RentSafe</span>
        </div>
        <Button variant="ghost" size="sm" onClick={() => navigate("/onboarding")}>
          Sign In
        </Button>
      </nav>

      {/* Hero */}
      <main className="flex-1 flex items-center justify-center px-6">
        <div className="max-w-2xl mx-auto text-center animate-fade-in">
          <div className="trust-badge mx-auto mb-6">
            <Shield className="w-3.5 h-3.5" />
            Bank-grade security
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-display font-bold tracking-tight mb-4 text-foreground">
            Secure Renting
            <br />
            <span className="text-primary">Starts Here</span>
          </h1>

          <p className="text-lg text-muted-foreground mb-10 max-w-lg mx-auto">
            The rental infrastructure platform that connects landlords and tenants with verified profiles, seamless applications, and secure payments.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              size="lg"
              className="gap-2 text-base px-8 py-6"
              onClick={() => navigate("/onboarding?role=landlord")}
            >
              I am a Landlord
              <ArrowRight className="w-4 h-4" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="gap-2 text-base px-8 py-6"
              onClick={() => navigate("/onboarding?role=tenant")}
            >
              Apply for a Property
              <ArrowRight className="w-4 h-4" />
            </Button>
          </div>

          <div className="mt-16 flex items-center justify-center gap-8 text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-success" />
              Identity Verified
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-success" />
              POPIA Compliant
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-success" />
              Encrypted Data
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Landing;
