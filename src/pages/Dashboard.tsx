import { useSearchParams } from "react-router-dom";
import LandlordDashboard from "@/components/dashboard/LandlordDashboard";
import TenantDashboard from "@/components/dashboard/TenantDashboard";
import { Home } from "lucide-react";

const Dashboard = () => {
  const [searchParams] = useSearchParams();
  const role = searchParams.get("role") || "tenant";

  return (
    <div className="min-h-screen bg-background">
      <nav className="flex items-center justify-between px-6 py-4 border-b border-border">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
            <Home className="w-4 h-4 text-primary-foreground" />
          </div>
          <span className="font-display font-bold text-lg">RentSafe</span>
        </div>
        <div className="trust-badge">Verified Account</div>
      </nav>

      <main className="max-w-5xl mx-auto px-6 py-8">
        {role === "landlord" ? <LandlordDashboard /> : <TenantDashboard />}
      </main>
    </div>
  );
};

export default Dashboard;
