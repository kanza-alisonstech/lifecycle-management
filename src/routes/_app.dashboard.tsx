import { createFileRoute } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Card } from "@/components/ui/card";
import { MODULES } from "@/lib/modules";
import { Link } from "@tanstack/react-router";
import {
  BarChart, Bar, XAxis, YAxis, ResponsiveContainer, Tooltip,
  PieChart, Pie, Cell, LineChart, Line, CartesianGrid, Legend,
} from "recharts";
import { TrendingUp, TrendingDown, DollarSign, Fish, Droplets, Package } from "lucide-react";

export const Route = createFileRoute("/_app/dashboard")({
  component: Dashboard,
});

function Dashboard() {
  const { data: stats } = useQuery({
    queryKey: ["dashboard-stats"],
    queryFn: async () => {
      const counts = await Promise.all(
        MODULES.map(async (m) => {
          const { count } = await (supabase as any).from(m.table).select("*", { count: "exact", head: true });
          return { slug: m.slug, title: m.title, count: count ?? 0 };
        })
      );
      const { data: fin } = await (supabase as any).from("financial_entries").select("entry_type, amount, entry_date");
      const income = (fin ?? []).filter((r: any) => r.entry_type === "income").reduce((s: number, r: any) => s + Number(r.amount || 0), 0);
      const expense = (fin ?? []).filter((r: any) => r.entry_type === "expense").reduce((s: number, r: any) => s + Number(r.amount || 0), 0);

      const { data: harvests } = await (supabase as any).from("harvests").select("harvest_date, biomass_kg, total_weight_kg").order("harvest_date", { ascending: true });
      const { data: ponds } = await (supabase as any).from("ponds").select("status");
      const pondStatus: Record<string, number> = {};
      (ponds ?? []).forEach((p: any) => { pondStatus[p.status || "idle"] = (pondStatus[p.status || "idle"] || 0) + 1; });

      const { data: wq } = await (supabase as any).from("water_quality_logs").select("log_date, ph, do_mg_l, salinity, temperature_c").order("log_date", { ascending: true }).limit(20);

      return { counts, income, expense, harvests: harvests ?? [], pondStatus, wq: wq ?? [] };
    },
  });

  const profit = (stats?.income ?? 0) - (stats?.expense ?? 0);
  const totalBiomass = (stats?.harvests ?? []).reduce((s: number, h: any) => s + Number(h.biomass_kg || h.total_weight_kg || 0), 0);
  const activePonds = stats ? (stats.pondStatus["stocked"] || 0) : 0;

  const pieData = Object.entries(stats?.pondStatus ?? {}).map(([name, value]) => ({ name, value }));
  const PIE_COLORS = ["oklch(0.55 0.15 200)", "oklch(0.72 0.18 35)", "oklch(0.6 0.18 145)", "oklch(0.7 0.14 280)"];

  const harvestChart = (stats?.harvests ?? []).map((h: any) => ({
    date: h.harvest_date,
    biomass: Number(h.biomass_kg || h.total_weight_kg || 0),
  }));

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
        <p className="text-sm text-muted-foreground">Real-time overview of your operations</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <KpiCard label="Revenue" value={`$${stats?.income?.toLocaleString() ?? 0}`} icon={DollarSign} tint="from-emerald-500 to-green-600" />
        <KpiCard label="Expenses" value={`$${stats?.expense?.toLocaleString() ?? 0}`} icon={TrendingDown} tint="from-rose-500 to-red-600" />
        <KpiCard label="Net Profit" value={`$${profit.toLocaleString()}`} icon={TrendingUp} tint={profit >= 0 ? "from-blue-500 to-cyan-500" : "from-rose-500 to-red-600"} />
        <KpiCard label="Active Ponds" value={String(activePonds)} icon={Droplets} tint="from-sky-500 to-blue-600" />
        <KpiCard label="Total Biomass" value={`${totalBiomass.toLocaleString()} kg`} icon={Fish} tint="from-cyan-500 to-teal-500" />
        <KpiCard label="Broodstock" value={String(stats?.counts.find((c) => c.slug === "broodstock")?.count ?? 0)} icon={Fish} tint="from-blue-500 to-indigo-500" />
        <KpiCard label="Sales Orders" value={String(stats?.counts.find((c) => c.slug === "sales")?.count ?? 0)} icon={Package} tint="from-purple-500 to-fuchsia-500" />
        <KpiCard label="Processing Lots" value={String(stats?.counts.find((c) => c.slug === "processing")?.count ?? 0)} icon={Package} tint="from-rose-500 to-pink-500" />
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="p-6 lg:col-span-2">
          <h3 className="mb-4 text-base font-semibold">Harvest biomass over time</h3>
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={harvestChart}>
              <CartesianGrid strokeDasharray="3 3" stroke="oklch(0.9 0.01 200)" />
              <XAxis dataKey="date" tick={{ fontSize: 11 }} />
              <YAxis tick={{ fontSize: 11 }} />
              <Tooltip />
              <Bar dataKey="biomass" fill="oklch(0.55 0.15 200)" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </Card>
        <Card className="p-6">
          <h3 className="mb-4 text-base font-semibold">Pond status</h3>
          {pieData.length === 0 ? (
            <div className="flex h-[260px] items-center justify-center text-sm text-muted-foreground">No pond data yet</div>
          ) : (
            <ResponsiveContainer width="100%" height={260}>
              <PieChart>
                <Pie data={pieData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={80} label>
                  {pieData.map((_, i) => <Cell key={i} fill={PIE_COLORS[i % PIE_COLORS.length]} />)}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          )}
        </Card>
      </div>

      <Card className="p-6">
        <h3 className="mb-4 text-base font-semibold">Recent water quality readings</h3>
        {(stats?.wq?.length ?? 0) === 0 ? (
          <div className="py-8 text-center text-sm text-muted-foreground">No water quality logs yet</div>
        ) : (
          <ResponsiveContainer width="100%" height={260}>
            <LineChart data={stats?.wq ?? []}>
              <CartesianGrid strokeDasharray="3 3" stroke="oklch(0.9 0.01 200)" />
              <XAxis dataKey="log_date" tick={{ fontSize: 11 }} />
              <YAxis tick={{ fontSize: 11 }} />
              <Tooltip />
              <Legend />
              <Line type="monotone" dataKey="ph" stroke="oklch(0.55 0.15 200)" strokeWidth={2} />
              <Line type="monotone" dataKey="do_mg_l" stroke="oklch(0.72 0.18 35)" strokeWidth={2} />
              <Line type="monotone" dataKey="salinity" stroke="oklch(0.6 0.18 145)" strokeWidth={2} />
              <Line type="monotone" dataKey="temperature_c" stroke="oklch(0.7 0.14 280)" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        )}
      </Card>

      <div>
        <h3 className="mb-3 text-base font-semibold">Modules</h3>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {MODULES.map((m) => {
            const Icon = m.icon;
            const count = stats?.counts.find((c) => c.slug === m.slug)?.count ?? 0;
            return (
              <Link key={m.slug} to={`/m/${m.slug}`} className="group">
                <Card className="p-4 transition-all hover:-translate-y-0.5 hover:shadow-lg">
                  <div className={`mb-3 inline-flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br ${m.color} text-white`}>
                    <Icon className="h-5 w-5" />
                  </div>
                  <div className="text-sm font-medium">{m.title}</div>
                  <div className="text-2xl font-bold">{count}</div>
                  <div className="text-xs text-muted-foreground">records</div>
                </Card>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}

function KpiCard({ label, value, icon: Icon, tint }: { label: string; value: string; icon: any; tint: string }) {
  return (
    <Card className="relative overflow-hidden p-5">
      <div className={`absolute -right-6 -top-6 h-24 w-24 rounded-full bg-gradient-to-br ${tint} opacity-15`} />
      <div className="flex items-center gap-3">
        <div className={`flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br ${tint} text-white`}>
          <Icon className="h-5 w-5" />
        </div>
        <div>
          <div className="text-xs text-muted-foreground">{label}</div>
          <div className="text-xl font-bold">{value}</div>
        </div>
      </div>
    </Card>
  );
}
