import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect } from "react";
import { AuthProvider, useAuth } from "@/hooks/use-auth";
import { Button } from "@/components/ui/button";
import { Shell, ArrowRight, Fish, Waves, Package, Wallet } from "lucide-react";
import AlisonsLogo from "@/assets/AlisonsTech.png";


export const Route = createFileRoute("/")({
  component: () => (
    <AuthProvider>
      <Landing />
    </AuthProvider>
  ),
});

function Landing() {
  const { session, loading } = useAuth();
  const navigate = useNavigate();
  useEffect(() => {
    if (!loading && session) navigate({ to: "/dashboard" });
  }, [loading, session, navigate]);

  return (
    <div className="min-h-screen bg-background">
      <header className="container mx-auto flex items-center justify-between px-6 py-5">
        <div className="flex items-center gap-2">
          {/* <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-primary to-accent text-primary-foreground">
            <Shell className="h-5 w-5" />
          </div> */}
          <div className="flex h-9 w-9 items-center justify-center rounded-lg overflow-hidden">
                      <img
                        src={AlisonsLogo}
                        alt="Alisons Technology Logo"
                        className="h-8 w-8 object-contain"
                      />
                    </div>
          <span className="font-bold">Alisons Technology</span>
        </div>
        <Button asChild><Link to="/auth">Sign in</Link></Button>
      </header>

      <section className="container mx-auto px-6 py-16 lg:py-24">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full border bg-card px-3 py-1 text-xs font-medium text-muted-foreground">
              <span className="h-2 w-2 rounded-full bg-primary" /> End-to-end aquaculture ERP
            </div>
            <h1 className="text-5xl font-bold tracking-tight leading-tight lg:text-6xl">
              Run your entire <span className="bg-gradient-to-r from-primary via-primary-glow to-accent bg-clip-text text-transparent">operation</span> in one place
            </h1>
            <p className="text-lg text-muted-foreground">
              Broodstock to export. Track every pond, batch, feed bag, and invoice with full traceability and real-time profitability.
            </p>
            <div className="flex flex-wrap gap-3">
              <Button asChild size="lg" className="gap-2">
                <Link to="/auth">Open Dashboard <ArrowRight className="h-4 w-4" /></Link>
              </Button>
            </div>
            <div className="grid gap-3 pt-6 sm:grid-cols-2">
              {[
                { icon: Fish, t: "Broodstock & Hatchery" },
                { icon: Waves, t: "Pond & Water Quality" },
                { icon: Package, t: "Processing & Export" },
                { icon: Wallet, t: "Financials & FCR" },
              ].map(({ icon: Ic, t }) => (
                <div key={t} className="flex items-center gap-3 rounded-xl border bg-card/50 p-3">
                  <Ic className="h-5 w-5 text-primary" />
                  <span className="text-sm font-medium">{t}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="relative">
            <div className="absolute inset-0 -z-10 rounded-3xl bg-gradient-to-br from-primary/20 via-primary-glow/20 to-accent/20 blur-3xl" />
            <div className="rounded-3xl border bg-gradient-to-br from-card to-secondary p-8 shadow-2xl">
              <div className="grid grid-cols-2 gap-4">
                {["Broodstock", "Hatchery", "Nursery", "Grow-out", "Water Quality", "Feeding", "Harvest", "Processing", "Sales", "Financials"].map((s, i) => (
                  <div key={s} className="rounded-xl border bg-background/80 p-4 backdrop-blur">
                    <div className="text-xs text-muted-foreground">Module {i + 1}</div>
                    <div className="text-sm font-semibold">{s}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
