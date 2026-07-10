import { LayoutDashboard, Users, CreditCard, Settings, TrendingUp, TrendingDown } from "lucide-react";
import { AppShell } from "@/components/layout/app-shell";
import { PageHeader } from "@/components/layout/page-header";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Table, THead, TBody, TR, TH, TD } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const nav = [
  { label: "Overview", href: "/", icon: <LayoutDashboard className="h-4 w-4" /> },
  { label: "Customers", href: "/customers", icon: <Users className="h-4 w-4" /> },
  { label: "Billing", href: "/billing", icon: <CreditCard className="h-4 w-4" /> },
  { label: "Settings", href: "/settings", icon: <Settings className="h-4 w-4" /> },
];

const stats = [
  { label: "Revenue", value: "$48,290", delta: "+12.4%", up: true },
  { label: "Active users", value: "2,841", delta: "+4.1%", up: true },
  { label: "Churn", value: "1.9%", delta: "-0.3%", up: false },
];

const rows = [
  { name: "Acme Inc", plan: "Enterprise", mrr: "$1,200", status: "active" as const },
  { name: "Globex", plan: "Pro", mrr: "$99", status: "active" as const },
  { name: "Initech", plan: "Pro", mrr: "$99", status: "past_due" as const },
];

export default function Home() {
  return (
    <AppShell brand="Acme" active="/" nav={nav}>
      <PageHeader title="Overview" description="Your business at a glance." actions={<Button>New report</Button>} />
      <div className="grid gap-4 sm:grid-cols-3">
        {stats.map((s) => (
          <Card key={s.label} className="animate-fade-up">
            <CardContent className="p-5">
              <p className="text-sm text-muted-foreground">{s.label}</p>
              <div className="mt-1 flex items-end justify-between">
                <span className="text-3xl font-semibold tracking-tight tabular-nums">{s.value}</span>
                <span className={"flex items-center gap-1 text-sm font-medium " + (s.up ? "text-success" : "text-destructive")}>
                  {s.up ? <TrendingUp className="h-4 w-4" /> : <TrendingDown className="h-4 w-4" />}{s.delta}
                </span>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
      <Card className="mt-6 animate-fade-up">
        <CardHeader><CardTitle>Customers</CardTitle></CardHeader>
        <CardContent>
          <Table>
            <THead><TR><TH>Customer</TH><TH>Plan</TH><TH>MRR</TH><TH>Status</TH></TR></THead>
            <TBody>
              {rows.map((r) => (
                <TR key={r.name}>
                  <TD className="font-medium">{r.name}</TD>
                  <TD className="text-muted-foreground">{r.plan}</TD>
                  <TD className="tabular-nums">{r.mrr}</TD>
                  <TD><Badge tone={r.status === "active" ? "success" : "warning"}>{r.status === "active" ? "Active" : "Past due"}</Badge></TD>
                </TR>
              ))}
            </TBody>
          </Table>
        </CardContent>
      </Card>
    </AppShell>
  );
}
