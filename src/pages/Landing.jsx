import { useState } from "react";
import { ExternalLink, Search, ShieldCheck, Lock, Globe, CalendarClock, ScanSearch } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import RiskGauge from "@/components/RiskGauge";
import VerdictBadge from "@/components/VerdictBadge";
import { verdictStyle } from "@/lib/verdict";
import { stats, scanResult, history } from "@/lib/mock";

const fmt = (n) => n.toLocaleString("en-US");

function ScanForm({ onScan, scanning }) {
  const [url, setUrl] = useState("");
  return (
    <form
      onSubmit={(e) => { e.preventDefault(); if (url.trim()) onScan(url.trim()); }}
      className="relative mt-8 max-w-2xl"
    >
      <div className="relative overflow-hidden rounded-xl border bg-card p-1.5 shadow-sm focus-within:ring-2 focus-within:ring-ring">
        <div className="flex items-center gap-2">
          <Search className="ml-3 size-5 shrink-0 text-muted-foreground" aria-hidden />
          <Input
            value={url} onChange={(e) => setUrl(e.target.value)}
            placeholder="Paste a link, e.g. combank-lk-verify.xyz"
            aria-label="Link to check"
            className="h-12 border-0 bg-transparent text-base shadow-none focus-visible:ring-0"
          />
          <Button type="submit" size="lg" disabled={scanning} className="h-12 px-6">
            {scanning ? "Checking…" : "Check link"}
          </Button>
        </div>
        {scanning && (
          <div className="absolute inset-x-0 bottom-0 h-0.5 overflow-hidden bg-primary/20" aria-hidden>
            <div className="scan-line h-full w-1/4 bg-primary" />
          </div>
        )}
      </div>
      <p className="mt-3 text-sm text-muted-foreground">
        No account needed. We check the domain age, certificate, Google Safe Browsing and known Sri Lankan brands.
      </p>
    </form>
  );
}

function Signal({ icon: Icon, label, value, bad }) {
  return (
    <div className="flex items-center gap-3 rounded-lg border bg-background/50 p-3">
      <Icon className={`size-4 shrink-0 ${bad ? "text-destructive" : "text-muted-foreground"}`} aria-hidden />
      <div className="min-w-0">
        <p className="text-xs text-muted-foreground">{label}</p>
        <p className="truncate text-sm font-medium">{value}</p>
      </div>
    </div>
  );
}

function VerdictCard({ r }) {
  const v = verdictStyle[r.verdict];
  const isScam = r.verdict === "SCAM";
  return (
    <Card className="mt-10 overflow-hidden" role="region" aria-live="polite" aria-label="Scan result">
      <div className="h-1" style={{ background: v.stroke }} />
      <CardContent className="grid gap-8 p-6 md:grid-cols-[auto_1fr] md:p-8">
        <div className="flex flex-col items-center gap-3">
          <RiskGauge value={r.riskScore} color={v.stroke} label="Risk" />
          <VerdictBadge verdict={r.verdict} className="px-3 py-1 text-sm" />
        </div>

        <div className="min-w-0">
          <p className="break-all text-sm text-muted-foreground">{r.submittedUrl}</p>
          <h2 className={`mt-1 text-2xl font-bold ${v.text}`}>
            {isScam ? `This link pretends to be ${r.impersonatedBrand}` : r.verdict === "SUSPICIOUS" ? "Be careful with this link" : "This link looks safe"}
          </h2>

          <ul className="mt-4 space-y-2 text-sm">
            {r.reasons.map((x) => (
              <li key={x} className="flex gap-2"><span className="mt-2 size-1.5 shrink-0 rounded-full bg-muted-foreground" />{x}</li>
            ))}
          </ul>

          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            <Signal icon={CalendarClock} label="Domain age" value={`${r.signals.domainAgeDays} days`} bad={r.signals.domainAgeDays < 90} />
            <Signal icon={Lock} label="Certificate" value={r.signals.sslValid ? "Valid (not proof of safety)" : "Invalid"} />
            <Signal icon={ShieldCheck} label="Google Safe Browsing" value={r.signals.safeBrowsingFlagged ? "Flagged" : "Clear"} bad={r.signals.safeBrowsingFlagged} />
            <Signal icon={ScanSearch} label="Lookalike match" value={`${r.signals.typosquattingScore}% similar`} bad={r.signals.typosquattingScore > 70} />
          </div>

          {isScam && r.officialOriginalUrl && (
            <div className="mt-6 flex flex-col gap-3 rounded-xl border border-primary/40 bg-primary/5 p-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-sm text-muted-foreground">The real website is</p>
                <p className="font-display text-lg font-bold">{r.officialOriginalUrl.replace("https://", "")}</p>
              </div>
              <Button asChild>
                <a href={r.officialOriginalUrl} target="_blank" rel="noopener noreferrer">
                  Open official website <ExternalLink className="size-4" />
                </a>
              </Button>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}

export default function Landing() {
  const [scanning, setScanning] = useState(false);
  const [result, setResult] = useState(null);

  const handleScan = (url) => {
    // TODO: POST /scans/link { url } via TanStack Query mutation
    setScanning(true); setResult(null);
    setTimeout(() => { setResult({ ...scanResult, submittedUrl: url }); setScanning(false); }, 1600);
  };

  return (
    <>
      <section className="relative overflow-hidden border-b">
        <div className="pointer-events-none absolute -right-24 top-1/2 hidden size-[34rem] -translate-y-1/2 rounded-full bg-primary/10 blur-3xl lg:block" aria-hidden />
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-16 lg:grid-cols-[1.4fr_1fr] lg:py-24">
          <div>
            <h1 className="text-4xl font-bold leading-[1.05] sm:text-6xl">
              Paste a link.<br />Know if it&rsquo;s a scam.
            </h1>
            <p className="mt-5 max-w-lg text-lg text-muted-foreground">
              Built for Sri Lanka. We spot fake bank, telco and shop links, and show you the real website.
            </p>
            <ScanForm onScan={handleScan} scanning={scanning} />
          </div>
          <img src="/logo-shield.png" alt="SherlockEye detective shield" className="relative mx-auto hidden w-64 drop-shadow-2xl lg:block xl:w-72" />
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-4 pb-20">
        {result && <VerdictCard r={result} />}

        <dl className="mt-12 grid grid-cols-1 divide-y rounded-xl border bg-card sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          {[
            ["Links checked", stats.totalScans],
            ["Scams caught", stats.totalScamsDetected],
            ["Verified community reports", stats.totalVerifiedReports],
          ].map(([label, n]) => (
            <div key={label} className="p-6">
              <dd className="font-display text-4xl font-bold tabular-nums">{fmt(n)}</dd>
              <dt className="mt-1 text-sm text-muted-foreground">{label}</dt>
            </div>
          ))}
        </dl>

        <section className="mt-14" aria-labelledby="recent">
          <div className="mb-4 flex items-center gap-2">
            <Globe className="size-5 text-muted-foreground" aria-hidden />
            <h2 id="recent" className="text-xl font-bold">Recent checks</h2>
          </div>
          <div className="overflow-x-auto rounded-xl border bg-card">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Link</TableHead><TableHead>Verdict</TableHead>
                  <TableHead className="text-right">Risk</TableHead><TableHead className="text-right">When</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {history.map((h) => (
                  <TableRow key={h.url}>
                    <TableCell className="max-w-[16rem] truncate font-medium">{h.url}</TableCell>
                    <TableCell><VerdictBadge verdict={h.verdict} /></TableCell>
                    <TableCell className="text-right tabular-nums">{h.score}</TableCell>
                    <TableCell className="text-right text-muted-foreground">{h.time}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </section>
      </div>
    </>
  );
}
