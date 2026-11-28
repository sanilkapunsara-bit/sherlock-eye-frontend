import { useEffect, useRef, useState } from "react";
import { ExternalLink, Search, ShieldCheck, Lock, CalendarClock, ScanSearch } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import RiskGauge from "@/components/RiskGauge";
import VerdictBadge from "@/components/VerdictBadge";
import { verdictStyle } from "@/lib/verdict";
import { stats, history, mockScanForUrl } from "@/lib/mock";
import { useLanguage } from "@/components/language-provider";

const fmt = (n) => n.toLocaleString("en-US");
const exampleLinks = ["combank-lk-verify.xyz", "free-data-gift.top", "www.daraz.lk"];

function ScanForm({ url, setUrl, onScan, scanning, error, setError }) {
  const { t } = useLanguage();
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        if (!url.trim()) {
          setError(t.landing.emptyError);
          return;
        }
        setError("");
        onScan(url.trim());
      }}
      className="mx-auto mt-8 w-full max-w-xl"
      noValidate
    >
      <div className="relative overflow-hidden rounded-xl border border-border bg-card p-1.5 transition-colors duration-200 focus-within:border-ring focus-within:ring-2 focus-within:ring-ring/30">
        <div className="flex items-center gap-1.5">
          <Search className="ml-3 size-4 shrink-0 text-muted-foreground" aria-hidden="true" />
          <Input
            value={url}
            onChange={(e) => {
              setUrl(e.target.value);
              if (error) setError("");
            }}
            placeholder={t.landing.placeholder}
            aria-label={t.landing.inputAria}
            aria-invalid={!!error}
            aria-describedby={error ? "scan-url-error" : "scan-url-help"}
            className="h-11 border-0 bg-transparent dark:bg-transparent px-2 text-base shadow-none focus-visible:border-0 focus-visible:ring-0"
          />
          <Button type="submit" disabled={scanning} className="h-11 rounded-lg px-5 text-sm font-medium">
            {scanning ? t.landing.checkingBtn : t.landing.checkBtn}
          </Button>
        </div>
        {scanning && (
          <div className="absolute inset-x-0 bottom-0 h-0.5 overflow-hidden bg-primary/20" aria-hidden="true">
            <div className="scan-line h-full w-1/4 bg-primary" />
          </div>
        )}
      </div>

      {error && (
        <p id="scan-url-error" className="mt-2.5 text-center text-sm text-destructive" role="alert">
          {error}
        </p>
      )}

      <p id="scan-url-help" className="mt-3 text-center text-xs text-muted-foreground">
        {t.landing.tryPrefix}{" "}
        {exampleLinks.map((sample, i) => (
          <span key={sample}>
            {i > 0 && (i === exampleLinks.length - 1 ? ` ${t.landing.orWord} ` : ", ")}
            <button
              type="button"
              onClick={() => {
                setUrl(sample);
                setError("");
                onScan(sample);
              }}
              disabled={scanning}
              className="underline decoration-border underline-offset-4 transition-colors duration-150 hover:text-foreground hover:decoration-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-50"
            >
              {sample}
            </button>
          </span>
        ))}
      </p>
    </form>
  );
}

function Signal({ icon: Icon, label, value, bad }) {
  return (
    <div className="flex items-center gap-3 rounded-lg border border-border bg-background p-3">
      <Icon className={`size-4 shrink-0 ${bad ? "text-destructive" : "text-muted-foreground"}`} aria-hidden="true" />
      <div className="min-w-0">
        <p className="text-xs text-muted-foreground">{label}</p>
        <p className="truncate text-sm font-medium">{value}</p>
      </div>
    </div>
  );
}

function VerdictCard({ r }) {
  const { t } = useLanguage();
  const v = verdictStyle[r.verdict];
  const isScam = r.verdict === "SCAM";
  return (
    <Card className="verdict-enter mx-auto mt-10 max-w-3xl overflow-hidden" role="region" aria-live="polite" aria-label="Scan result">
      <div className="h-0.5" style={{ background: v.stroke }} />
      <CardContent className="grid gap-8 p-6 md:grid-cols-[auto_1fr] md:p-8">
        <div className="flex flex-col items-center gap-3">
          <RiskGauge value={r.riskScore} color={v.stroke} label={t.landing.riskLabel} />
          <VerdictBadge verdict={r.verdict} className="px-3 py-1 text-sm" />
        </div>

        <div className="min-w-0">
          <p className="break-all text-sm text-muted-foreground">{r.submittedUrl}</p>
          <h2 className={`mt-1 text-2xl font-bold ${v.text}`}>
            {isScam
              ? t.landing.scamHeadline(r.impersonatedBrand)
              : r.verdict === "SUSPICIOUS"
                ? t.landing.suspiciousHeadline
                : t.landing.legitHeadline}
          </h2>

          <ul className="mt-4 space-y-2 text-sm">
            {r.reasons.map((x) => (
              <li key={x} className="flex gap-2">
                <span className="mt-2 size-1.5 shrink-0 rounded-full bg-muted-foreground" aria-hidden="true" />
                {x}
              </li>
            ))}
          </ul>

          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            <Signal icon={CalendarClock} label={t.landing.domainAge} value={t.landing.daysSuffix(r.signals.domainAgeDays)} bad={r.signals.domainAgeDays < 90} />
            <Signal icon={Lock} label={t.landing.certificate} value={r.signals.sslValid ? t.landing.certValid : t.landing.certInvalid} bad={!r.signals.sslValid} />
            <Signal icon={ShieldCheck} label={t.landing.safeBrowsing} value={r.signals.safeBrowsingFlagged ? t.landing.flagged : t.landing.clear} bad={r.signals.safeBrowsingFlagged} />
            <Signal icon={ScanSearch} label={t.landing.lookalikeMatch} value={t.landing.similarPct(r.signals.typosquattingScore)} bad={r.signals.typosquattingScore > 70} />
          </div>

          {isScam && r.officialOriginalUrl && (
            <div className="mt-6 flex flex-col gap-3 rounded-lg border border-border bg-background p-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-xs text-muted-foreground">{t.landing.officialSiteLabel}</p>
                <p className="font-display text-base font-semibold">{r.officialOriginalUrl.replace("https://", "")}</p>
              </div>
              <Button size="sm" asChild>
                <a href={r.officialOriginalUrl} target="_blank" rel="noopener noreferrer">
                  {t.landing.visitOfficial} <ExternalLink className="size-3.5" aria-hidden="true" />
                </a>
              </Button>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}

const rowGrid = "grid grid-cols-[minmax(0,1fr)_auto_3.5rem_6rem] items-center gap-3 px-4 py-3 text-sm sm:grid-cols-[minmax(0,1fr)_8.5rem_4.5rem_7.5rem]";

function RecentRow({ item, lang, onPick, duplicate = false }) {
  return (
    <button
      type="button"
      tabIndex={duplicate ? -1 : undefined}
      onClick={() => onPick(item.url)}
      className={`${rowGrid} w-full border-b border-border text-left transition-colors duration-150 hover:bg-muted/50 focus-visible:bg-muted/60 focus-visible:outline-none`}
    >
      <span className="truncate font-medium text-foreground">{item.url}</span>
      <span><VerdictBadge verdict={item.verdict} /></span>
      <span className="text-right tabular-nums text-foreground">{item.score}</span>
      <span className="text-right text-xs text-muted-foreground">{lang === "si" ? item.timeSi : item.time}</span>
    </button>
  );
}

function RecentChecksFeed({ onPick }) {
  const { lang, t } = useLanguage();

  return (
    <section className="mx-auto mt-14 max-w-3xl" aria-labelledby="recent">
      <h2 id="recent" className="mb-3 text-sm font-medium text-muted-foreground">{t.landing.recentTitle}</h2>

      <div className="overflow-hidden rounded-xl border border-border bg-card">
        <div className={`${rowGrid} border-b border-border bg-card text-xs font-medium text-muted-foreground`}>
          <span>{t.landing.table.link}</span>
          <span>{t.landing.table.verdict}</span>
          <span className="text-right">{t.landing.table.risk}</span>
          <span className="text-right">{t.landing.table.when}</span>
        </div>

        <div className="recent-marquee-wrap relative h-[15.25rem] overflow-hidden motion-reduce:h-auto motion-reduce:overflow-visible">
          <div className="recent-marquee">
            <div>
              {history.map((item) => (
                <RecentRow key={item.url} item={item} lang={lang} onPick={onPick} />
              ))}
            </div>
            <div aria-hidden="true" className="motion-reduce:hidden">
              {history.map((item) => (
                <RecentRow key={`dup-${item.url}`} item={item} lang={lang} onPick={onPick} duplicate />
              ))}
            </div>
          </div>

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-8 bg-gradient-to-t from-card to-transparent motion-reduce:hidden"
          />
        </div>
      </div>
    </section>
  );
}

export default function Landing() {
  const { lang, t } = useLanguage();
  const [url, setUrl] = useState("");
  const [error, setError] = useState("");
  const [scanning, setScanning] = useState(false);
  const [lastScannedUrl, setLastScannedUrl] = useState(null);
  const timerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const handleScan = (targetUrl) => {
    // TODO: POST /scans/link { url } via TanStack Query mutation
    if (timerRef.current) clearTimeout(timerRef.current);
    setUrl(targetUrl);
    setError("");
    setScanning(true);
    setLastScannedUrl(null);
    timerRef.current = setTimeout(() => {
      setLastScannedUrl(targetUrl);
      setScanning(false);
    }, 900);
  };

  const result = lastScannedUrl ? mockScanForUrl(lastScannedUrl, lang) : null;

  return (
    <div className="mx-auto max-w-4xl px-4 pb-20">
      <section className="pt-16 pb-12 text-center sm:pt-24 sm:pb-14">
        <h1 className="mx-auto max-w-2xl text-3xl font-bold tracking-tight sm:text-5xl">
          {t.landing.headline}
        </h1>
        <p className="mx-auto mt-3 max-w-md text-base text-muted-foreground">
          {t.landing.subhead}
        </p>

        <ScanForm url={url} setUrl={setUrl} onScan={handleScan} scanning={scanning} error={error} setError={setError} />

        {scanning && (
          <p className="mt-6 text-sm text-muted-foreground" role="status" aria-live="polite">
            {t.landing.scanningStatus}
          </p>
        )}
      </section>

      {result && <VerdictCard r={result} />}

      <dl className="mx-auto mt-6 grid max-w-2xl grid-cols-3 gap-4 border-y border-border py-6 text-center">
        {[
          [t.landing.stats.scans, stats.totalScans],
          [t.landing.stats.scams, stats.totalScamsDetected],
          [t.landing.stats.reports, stats.totalVerifiedReports],
        ].map(([label, n]) => (
          <div key={label}>
            <dd className="font-display text-xl font-semibold tabular-nums sm:text-2xl">{fmt(n)}</dd>
            <dt className="mt-0.5 text-xs text-muted-foreground">{label}</dt>
          </div>
        ))}
      </dl>

      <RecentChecksFeed onPick={handleScan} />
    </div>
  );
}
