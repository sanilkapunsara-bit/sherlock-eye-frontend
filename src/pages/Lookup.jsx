import { useState } from "react";
import { Search, AlertTriangle, CheckCircle2, ExternalLink, ListChecks } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Skeleton } from "@/components/ui/skeleton";
import PageHeader from "@/components/PageHeader";
import RiskGauge from "@/components/RiskGauge";
import { riskStyle } from "@/lib/verdict";
import { shopReport } from "@/lib/mock";

function ReportSkeleton() {
  return (
    <div className="mt-10 grid gap-4 md:grid-cols-3" aria-busy="true">
      <Skeleton className="h-56 md:col-span-1" /><Skeleton className="h-56 md:col-span-2" />
      <Skeleton className="h-48 md:col-span-3" />
    </div>
  );
}

function Report({ r }) {
  const risk = riskStyle[r.riskLevel];
  return (
    <div className="mt-10 grid gap-4 lg:grid-cols-3">
      <Card className="lg:col-span-1">
        <CardContent className="flex flex-col items-center gap-4 p-6 text-center">
          <RiskGauge value={r.trustScore} color={risk.stroke} label="Trust" size={150} />
          <Badge variant="outline" className={`px-3 py-1 text-sm ${risk.soft}`}>{risk.label}</Badge>
          <p className="text-sm text-muted-foreground">Higher trust is safer. Based on {r.internalReportCount} community reports and public posts.</p>
        </CardContent>
      </Card>

      <Card className="lg:col-span-2">
        <CardHeader><CardTitle className="text-lg">What members reported</CardTitle></CardHeader>
        <CardContent className="space-y-3">
          <p>{r.internalSummary}</p>
          <Button variant="outline" size="sm" asChild><a href="/wall">See reports on the wall</a></Button>
        </CardContent>
      </Card>

      <Card className="lg:col-span-3">
        <CardHeader><CardTitle className="text-lg">What we found online</CardTitle></CardHeader>
        <CardContent>
          <Tabs defaultValue="TikTok">
            <TabsList className="flex-wrap h-auto">
              {Object.keys(r.social).map((p) => <TabsTrigger key={p} value={p}>{p}</TabsTrigger>)}
            </TabsList>
            {Object.entries(r.social).map(([p, items]) => (
              <TabsContent key={p} value={p}>
                <ul className="mt-3 space-y-2 text-sm">
                  {items.map((i) => <li key={i} className="rounded-lg border bg-background/50 p-3">{i}</li>)}
                </ul>
              </TabsContent>
            ))}
          </Tabs>
        </CardContent>
      </Card>

      <Card className="lg:col-span-3 lg:grid lg:grid-cols-2">
        <div>
          <CardHeader><CardTitle className="flex items-center gap-2 text-lg"><AlertTriangle className="size-5 text-destructive" /> Red flags</CardTitle></CardHeader>
          <CardContent><ul className="space-y-2 text-sm">{r.redFlags.map((x) => <li key={x} className="flex gap-2"><span className="mt-2 size-1.5 shrink-0 rounded-full bg-destructive" />{x}</li>)}</ul></CardContent>
        </div>
        <div>
          <CardHeader><CardTitle className="flex items-center gap-2 text-lg"><CheckCircle2 className="size-5 text-success" /> Positive signs</CardTitle></CardHeader>
          <CardContent><ul className="space-y-2 text-sm">{r.positives.map((x) => <li key={x} className="flex gap-2"><span className="mt-2 size-1.5 shrink-0 rounded-full bg-success" />{x}</li>)}</ul></CardContent>
        </div>
      </Card>

      <Card className="lg:col-span-2">
        <CardHeader><CardTitle className="flex items-center gap-2 text-lg"><ListChecks className="size-5 text-primary" /> Before you buy</CardTitle></CardHeader>
        <CardContent><ul className="space-y-2 text-sm">{r.advice.map((x) => <li key={x} className="flex gap-2"><CheckCircle2 className="mt-0.5 size-4 shrink-0 text-primary" />{x}</li>)}</ul></CardContent>
      </Card>

      <Card>
        <CardHeader><CardTitle className="text-lg">Sources</CardTitle></CardHeader>
        <CardContent className="space-y-2">
          {r.sources.map((s) => (
            <a key={s.title} href={s.url} target="_blank" rel="noopener noreferrer"
               className="flex items-center justify-between gap-2 rounded-md text-sm underline-offset-4 hover:underline">
              {s.title}<ExternalLink className="size-3.5 shrink-0 text-muted-foreground" />
            </a>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}

export default function Lookup() {
  const [q, setQ] = useState("");
  const [state, setState] = useState("idle"); // idle | loading | done

  const search = (e) => {
    e.preventDefault();
    if (!q.trim()) return;
    // TODO: POST /lookup/shop { query: q } (can take up to 30s)
    setState("loading");
    setTimeout(() => setState("done"), 1800);
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <PageHeader
        title="Check a shop or seller"
        description="Search a shop name, social page or phone number. We read community reports and public posts on TikTok, Facebook, Instagram and Reddit."
      />
      <form onSubmit={search} className="flex max-w-2xl gap-2">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" aria-hidden />
          <Input value={q} onChange={(e) => setQ(e.target.value)} placeholder="e.g. Beauty Life Shop" aria-label="Shop name or phone number" className="h-11 pl-9" />
        </div>
        <Button type="submit" className="h-11 px-6" disabled={state === "loading"}>{state === "loading" ? "Investigating…" : "Investigate"}</Button>
      </form>

      {state === "idle" && (
        <p className="mt-10 rounded-xl border border-dashed p-8 text-center text-muted-foreground">
          Enter a shop name or number above. Even with no reports on SherlockEye, we search the web for warnings.
        </p>
      )}
      {state === "loading" && <ReportSkeleton />}
      {state === "done" && <Report r={{ ...shopReport, query: q }} />}
    </div>
  );
}
