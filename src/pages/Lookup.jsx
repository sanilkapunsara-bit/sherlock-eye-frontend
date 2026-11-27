import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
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
    <div className="mt-10 grid gap-4 md:grid-cols-3" aria-busy="true" aria-label="Investigating shop">
      <Skeleton className="h-56 md:col-span-1" />
      <Skeleton className="h-56 md:col-span-2" />
      <Skeleton className="h-48 md:col-span-3" />
    </div>
  );
}

function Report({ r }) {
  const risk = riskStyle[r.riskLevel];
  return (
    <div className="mt-10 grid gap-4 lg:grid-cols-3" role="region" aria-live="polite" aria-label={`Investigation report for ${r.query}`}>
      <Card className="stagger-card lg:col-span-1" style={{ "--stagger": "0ms" }}>
        <CardContent className="flex flex-col items-center gap-4 p-6 text-center">
          <RiskGauge value={r.trustScore} color={risk.stroke} label="Trust" size={150} />
          <Badge variant="outline" className={`px-3 py-1 text-sm ${risk.soft}`}>{risk.label}</Badge>
          <p className="text-sm text-muted-foreground">
            Higher trust is safer. Based on {r.internalReportCount} community reports and public posts.
          </p>
        </CardContent>
      </Card>

      <Card className="stagger-card lg:col-span-2" style={{ "--stagger": "45ms" }}>
        <CardHeader><CardTitle className="text-lg">What members reported for &ldquo;{r.query}&rdquo;</CardTitle></CardHeader>
        <CardContent className="space-y-3">
          <p>{r.internalSummary}</p>
          <Button variant="outline" size="sm" asChild>
            <Link to="/wall">See reports on the wall</Link>
          </Button>
        </CardContent>
      </Card>

      <Card className="stagger-card lg:col-span-3" style={{ "--stagger": "90ms" }}>
        <CardHeader><CardTitle className="text-lg">What we found online</CardTitle></CardHeader>
        <CardContent>
          <Tabs defaultValue="TikTok">
            <TabsList className="h-auto flex-wrap">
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

      <Card className="stagger-card lg:col-span-3" style={{ "--stagger": "135ms" }}>
        <div className="grid gap-6 lg:grid-cols-2 lg:divide-x">
          <div>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-lg">
                <AlertTriangle className="size-5 text-destructive" aria-hidden="true" /> Red flags
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 text-sm">
                {r.redFlags.map((x) => (
                  <li key={x} className="flex gap-2">
                    <span className="mt-2 size-1.5 shrink-0 rounded-full bg-destructive" aria-hidden="true" />
                    {x}
                  </li>
                ))}
              </ul>
            </CardContent>
          </div>
          <div>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-lg">
                <CheckCircle2 className="size-5 text-success" aria-hidden="true" /> Positive signs
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 text-sm">
                {r.positives.map((x) => (
                  <li key={x} className="flex gap-2">
                    <span className="mt-2 size-1.5 shrink-0 rounded-full bg-success" aria-hidden="true" />
                    {x}
                  </li>
                ))}
              </ul>
            </CardContent>
          </div>
        </div>
      </Card>

      <Card className="stagger-card lg:col-span-2" style={{ "--stagger": "180ms" }}>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-lg">
            <ListChecks className="size-5 text-primary" aria-hidden="true" /> Before you buy
          </CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="space-y-2 text-sm">
            {r.advice.map((x) => (
              <li key={x} className="flex gap-2">
                <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
                {x}
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>

      <Card className="stagger-card" style={{ "--stagger": "210ms" }}>
        <CardHeader><CardTitle className="text-lg">Sources</CardTitle></CardHeader>
        <CardContent className="space-y-2">
          {r.sources.map((s) => (
            <a
              key={s.title}
              href={s.url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between gap-2 rounded-md py-1 text-sm underline-offset-4 transition-colors duration-200 hover:text-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              {s.title}
              <ExternalLink className="size-3.5 shrink-0 text-muted-foreground" aria-hidden="true" />
            </a>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}

export default function Lookup() {
  const [q, setQ] = useState("");
  const [searchedQuery, setSearchedQuery] = useState("");
  const [error, setError] = useState("");
  const [state, setState] = useState("idle"); // idle | loading | done
  const timerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const runSearch = (queryText) => {
    // TODO: POST /lookup/shop { query: queryText } (can take up to 30s)
    if (timerRef.current) clearTimeout(timerRef.current);
    setSearchedQuery(queryText);
    setState("loading");
    timerRef.current = setTimeout(() => setState("done"), 1100);
  };

  const search = (e) => {
    e.preventDefault();
    if (!q.trim()) {
      setError("Enter a shop name, social page, or phone number.");
      return;
    }
    setError("");
    runSearch(q.trim());
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <PageHeader
        title="Check a shop or seller"
        description="Search a shop name, social page or phone number. We read community reports and public posts on TikTok, Facebook, Instagram and Reddit."
      />
      <form onSubmit={search} className="max-w-2xl" noValidate>
        <div className="flex items-center gap-1.5 rounded-xl border border-border bg-card p-1.5 transition-colors duration-200 focus-within:border-ring focus-within:ring-2 focus-within:ring-ring/30">
          <Search className="ml-3 size-4 shrink-0 text-muted-foreground" aria-hidden="true" />
          <Input
            value={q}
            onChange={(e) => {
              setQ(e.target.value);
              if (error) setError("");
            }}
            placeholder="e.g. Beauty Life Shop"
            aria-label="Shop name or phone number"
            aria-invalid={!!error}
            aria-describedby={error ? "shop-search-error" : undefined}
            className="h-10 border-0 bg-transparent dark:bg-transparent px-2 text-base shadow-none focus-visible:border-0 focus-visible:ring-0"
          />
          <Button type="submit" className="h-10 rounded-lg px-5" disabled={state === "loading"}>
            {state === "loading" ? "Investigating…" : "Investigate"}
          </Button>
        </div>
        {error && (
          <p id="shop-search-error" className="mt-2 text-sm text-destructive" role="alert">
            {error}
          </p>
        )}
      </form>

      {state === "idle" && (
        <div className="mt-10 rounded-xl border border-dashed p-8 text-center">
          <p className="text-muted-foreground">
            Enter a shop name or number above. Even with no reports on SherlockEye, we search the web for warnings.
          </p>
          <Button
            type="button"
            variant="outline"
            size="sm"
            className="mt-4"
            onClick={() => {
              setQ("Beauty Life Shop");
              setError("");
              runSearch("Beauty Life Shop");
            }}
          >
            Try &ldquo;Beauty Life Shop&rdquo;
          </Button>
        </div>
      )}
      {state === "loading" && (
        <>
          <p className="mt-6 text-sm text-muted-foreground" role="status" aria-live="polite">
            Reading community reports and public social posts for &ldquo;{searchedQuery}&rdquo;…
          </p>
          <ReportSkeleton />
        </>
      )}
      {state === "done" && <Report r={{ ...shopReport, query: searchedQuery || shopReport.query }} />}
    </div>
  );
}
