import { createFileRoute, useNavigate, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { AuthProvider, useAuth } from "@/hooks/use-auth";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Shell } from "lucide-react";
import { toast } from "sonner";
import { Toaster } from "@/components/ui/sonner";
import AlisonsLogo from "@/assets/AlisonsTech.png";


export const Route = createFileRoute("/auth")({
  component: () => (
    <AuthProvider>
      <AuthPage />
      <Toaster />
    </AuthProvider>
  ),
});

function AuthPage() {
  const { session, signIn, signUp, loading } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [fullName, setFullName] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (!loading && session) navigate({ to: "/dashboard" });
  }, [loading, session, navigate]);

  const submit = async (mode: "in" | "up") => {
    setBusy(true);
    const res = mode === "in" ? await signIn(email, password) : await signUp(email, password, fullName);
    setBusy(false);
    if (res.error) toast.error(res.error);
    else if (mode === "up") toast.success("Account created! Check your email to confirm, then sign in.");
  };

  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      <div className="relative hidden flex-col justify-between bg-gradient-to-br from-primary via-primary-glow to-accent p-10 text-primary-foreground lg:flex">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/15 backdrop-blur">
            {/* <Shell className="h-6 w-6" /> */}
            <img
              src={AlisonsLogo}
              alt="Alisons Technology Logo"
              className="h-8 w-8 object-contain"
            />
          </div>
          <span className="text-lg font-bold">Alisons Technology</span>
        </div>
        <div className="space-y-4">
          <h1 className="text-5xl font-bold leading-tight">End-to-end lifecycle management</h1>
          <p className="text-lg opacity-90">From broodstock to export — track every pond, every batch, every dollar in one place.</p>
          <ul className="grid gap-2 pt-4 text-sm opacity-90">
            {["Broodstock & hatchery tracking", "Pond water quality & feeding logs", "Harvest, processing, sales", "Real-time financials & FCR"].map((t) => (
              <li key={t} className="flex items-center gap-2">• {t}</li>
            ))}
          </ul>
        </div>
        <div className="text-xs opacity-70">© Alisons Technology — Aquaculture Suite</div>
      </div>

      <div className="flex items-center justify-center p-6">
        <Card className="w-full max-w-md p-8">
          <div className="mb-6 flex items-center gap-2 lg:hidden">
            <Shell className="h-5 w-5 text-primary" />
            <span className="font-bold">Alisons Technology</span>
          </div>
          <Tabs defaultValue="signin">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="signin">Sign In</TabsTrigger>
              <TabsTrigger value="signup">Sign Up</TabsTrigger>
            </TabsList>
            <TabsContent value="signin" className="space-y-4 pt-6">
              <h2 className="text-2xl font-bold">Welcome back</h2>
              <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); submit("in"); }}>
                <div><Label>Email</Label><Input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} /></div>
                <div><Label>Password</Label><Input type="password" required value={password} onChange={(e) => setPassword(e.target.value)} /></div>
                <Button type="submit" className="w-full" disabled={busy}>{busy ? "Signing in…" : "Sign in"}</Button>
              </form>
            </TabsContent>
            <TabsContent value="signup" className="space-y-4 pt-6">
              <h2 className="text-2xl font-bold">Create your account</h2>
              <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); submit("up"); }}>
                <div><Label>Full Name</Label><Input required value={fullName} onChange={(e) => setFullName(e.target.value)} /></div>
                <div><Label>Email</Label><Input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} /></div>
                <div><Label>Password</Label><Input type="password" required minLength={6} value={password} onChange={(e) => setPassword(e.target.value)} /></div>
                <Button type="submit" className="w-full" disabled={busy}>{busy ? "Creating…" : "Create account"}</Button>
              </form>
            </TabsContent>
          </Tabs>
          <p className="mt-6 text-center text-xs text-muted-foreground">
            <Link to="/" className="hover:underline">← Back to home</Link>
          </p>
        </Card>
      </div>
    </div>
  );
}
