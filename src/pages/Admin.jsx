import { useMemo, useState } from "react";
import {
  Activity,
  BadgeCheck,
  Check,
  CheckCircle2,
  Clock,
  Link2,
  MessageSquare,
  Phone,
  Plus,
  RefreshCw,
  Search,
  ShieldAlert,
  ShieldCheck,
  Store,
  Users,
  XCircle,
} from "lucide-react";
import PageHeader from "@/components/PageHeader";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { adminTrendByRange, getAdminQueue, getInitialAuditLog, initialBrands } from "@/lib/mock";
import { useLanguage } from "@/components/language-provider";

const fmt = (n) => n.toLocaleString("en-US");
const typeIcon = { call: Phone, sms: MessageSquare, link: Link2, online_shop: Store };

const statusMeta = {
  pending: { icon: Clock, badge: "border-warning/30 bg-warning/10 text-warning" },
  approved: { icon: CheckCircle2, badge: "border-success/30 bg-success/10 text-success" },
  rejected: { icon: XCircle, badge: "border-destructive/30 bg-destructive/10 text-destructive" },
};

function KpiCard({ icon: Icon, label, value, delta, tone = "text-primary", stagger }) {
  return (
    <Card className="stagger-card" style={{ "--stagger": stagger }}>
      <CardContent className="flex items-start justify-between gap-3 p-4">
        <div className="min-w-0">
          <p className="text-xs text-muted-foreground">{label}</p>
          <p className="mt-1 font-display text-2xl font-bold tabular-nums">{value}</p>
          <p className="mt-1 text-xs text-muted-foreground">{delta}</p>
        </div>
        <div className={`rounded-lg border border-border bg-background p-2 ${tone}`}>
          <Icon className="size-4" aria-hidden="true" />
        </div>
      </CardContent>
    </Card>
  );
}

function TrendChart({ range, lang, t }) {
  const data = adminTrendByRange[range] || adminTrendByRange["7d"];
  const [activeIdx, setActiveIdx] = useState(data.length - 1);
  const safeIdx = Math.min(activeIdx, data.length - 1);
  const selected = data[safeIdx];
  const maxScans = Math.max(...data.map((d) => d.scans), 1);

  return (
    <Card className="stagger-card lg:col-span-2" style={{ "--stagger": "90ms" }}>
      <CardHeader className="flex flex-col gap-2 pb-2 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <CardTitle className="text-base">{t.charts.trendTitle}</CardTitle>
          <CardDescription className="text-xs">{t.charts.trendDesc}</CardDescription>
        </div>
        <div className="flex flex-wrap items-center gap-3 text-xs">
          <span className="inline-flex items-center gap-1.5 text-muted-foreground">
            <span className="size-2 rounded-xs bg-muted-foreground/45" aria-hidden="true" />
            {t.charts.totalScans}: <strong className="font-semibold tabular-nums text-foreground">{fmt(selected.scans)}</strong>
          </span>
          <span className="inline-flex items-center gap-1.5 text-muted-foreground">
            <span className="size-2 rounded-xs bg-primary" aria-hidden="true" />
            {t.charts.scamsCaught}: <strong className="font-semibold tabular-nums text-primary">{fmt(selected.scams)}</strong>
          </span>
        </div>
      </CardHeader>
      <CardContent className="pt-2">
        <div className="grid h-44 items-end gap-2 sm:gap-3" style={{ gridTemplateColumns: `repeat(${data.length}, minmax(0, 1fr))` }}>
          {data.map((d, idx) => {
            const scanRatio = Math.max(0.1, d.scans / maxScans);
            const scamRatio = Math.max(0.06, d.scams / maxScans);
            const isActive = idx === safeIdx;
            const dayLabel = lang === "si" ? d.labelSi : d.label;

            return (
              <button
                key={d.label}
                type="button"
                aria-pressed={isActive}
                aria-label={`${dayLabel}: ${fmt(d.scans)} ${t.charts.totalScans}, ${fmt(d.scams)} ${t.charts.scamsCaught}`}
                onClick={() => setActiveIdx(idx)}
                onMouseEnter={() => setActiveIdx(idx)}
                onFocus={() => setActiveIdx(idx)}
                className={`group flex h-full flex-col items-center justify-end gap-1.5 rounded-lg px-1 pt-2 pb-1 transition-colors duration-150 ease-[var(--ease-out)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                  isActive ? "bg-accent/60" : "hover:bg-accent/30"
                }`}
              >
                <div className="relative flex h-32 w-full max-w-10 items-end justify-center gap-1">
                  <div
                    className="h-full w-3 origin-bottom rounded-t bg-muted-foreground/35 transition-transform duration-300 ease-[var(--ease-out)] motion-reduce:transition-none"
                    style={{ transform: `scaleY(${scanRatio})` }}
                  />
                  <div
                    className="h-full w-3 origin-bottom rounded-t bg-primary transition-transform duration-300 ease-[var(--ease-out)] motion-reduce:transition-none"
                    style={{ transform: `scaleY(${scamRatio})` }}
                  />
                </div>
                <span className={`text-xs tabular-nums ${isActive ? "font-semibold text-foreground" : "text-muted-foreground"}`}>
                  {dayLabel}
                </span>
              </button>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}

function CategoryBreakdown({ items, t, scamTypes }) {
  const counts = useMemo(() => {
    const map = { online_shop: 0, link: 0, sms: 0, call: 0 };
    for (const item of items) map[item.type] = (map[item.type] || 0) + 1;
    return map;
  }, [items]);

  const total = Math.max(items.length, 1);
  const rows = [
    { key: "online_shop", count: counts.online_shop, bar: "bg-primary" },
    { key: "link", count: counts.link, bar: "bg-destructive" },
    { key: "sms", count: counts.sms, bar: "bg-warning" },
    { key: "call", count: counts.call, bar: "bg-success" },
  ];

  return (
    <Card className="stagger-card" style={{ "--stagger": "135ms" }}>
      <CardHeader className="pb-2">
        <CardTitle className="text-base">{t.charts.breakdownTitle}</CardTitle>
        <CardDescription className="text-xs">{t.charts.breakdownDesc}</CardDescription>
      </CardHeader>
      <CardContent className="space-y-3.5 pt-2">
        {rows.map((row) => {
          const Icon = typeIcon[row.key];
          const pct = Math.round((row.count / total) * 100);
          return (
            <div key={row.key} className="space-y-1.5">
              <div className="flex items-center justify-between text-xs">
                <span className="inline-flex items-center gap-1.5 font-medium text-foreground">
                  <Icon className="size-3.5 text-muted-foreground" aria-hidden="true" />
                  {scamTypes[row.key]}
                </span>
                <span className="tabular-nums text-muted-foreground">
                  {row.count} ({pct}%)
                </span>
              </div>
              <div className="h-2 overflow-hidden rounded-full bg-muted">
                <div
                  className={`h-full w-full origin-left rounded-full transition-transform duration-300 ease-[var(--ease-out)] motion-reduce:transition-none ${row.bar}`}
                  style={{ transform: `scaleX(${Math.max(0.06, row.count / total)})` }}
                />
              </div>
            </div>
          );
        })}
      </CardContent>
    </Card>
  );
}

export default function Admin() {
  const { lang, t } = useLanguage();
  const ta = t.admin;

  const [range, setRange] = useState("7d");
  const [statusById, setStatusById] = useState({});
  const [notesById, setNotesById] = useState({});
  const [selectedIds, setSelectedIds] = useState([]);
  const [statusFilter, setStatusFilter] = useState("all");
  const [search, setSearch] = useState("");
  const [activeId, setActiveId] = useState(null);
  const [confirmBulkReject, setConfirmBulkReject] = useState(false);
  const [confirmSingleReject, setConfirmSingleReject] = useState(false);
  const [notice, setNotice] = useState("");

  const [brands, setBrands] = useState(initialBrands);
  const [brandName, setBrandName] = useState("");
  const [brandDomain, setBrandDomain] = useState("");
  const [brandError, setBrandError] = useState("");
  const [customAudit, setCustomAudit] = useState([]);

  const baseQueue = useMemo(() => getAdminQueue(lang), [lang]);
  const queue = useMemo(
    () => baseQueue.map((item) => ({ ...item, status: statusById[item.id] || item.status })),
    [baseQueue, statusById]
  );

  const filteredQueue = useMemo(
    () =>
      queue.filter(
        (item) =>
          (statusFilter === "all" || item.status === statusFilter) &&
          (!search.trim() ||
            `${item.id} ${item.title} ${item.target} ${item.reporter}`
              .toLowerCase()
              .includes(search.trim().toLowerCase()))
      ),
    [queue, statusFilter, search]
  );

  const activeItem = queue.find((item) => item.id === activeId) || null;
  const pendingCount = queue.filter((item) => item.status === "pending").length;
  const auditEntries = [...customAudit, ...getInitialAuditLog(lang)];

  const allVisibleSelected =
    filteredQueue.length > 0 && filteredQueue.every((item) => selectedIds.includes(item.id));

  const appendAudit = (action) => {
    setCustomAudit((prev) => [
      { id: `A-live-${Date.now()}`, actor: "admin@sherlockeye.lk", action, time: lang === "si" ? "දැන්" : "Just now" },
      ...prev,
    ]);
  };

  const applyStatus = (ids, nextStatus) => {
    if (!ids.length) return;
    setStatusById((prev) => {
      const copy = { ...prev };
      for (const id of ids) copy[id] = nextStatus;
      return copy;
    });
    setSelectedIds((prev) => prev.filter((id) => !ids.includes(id)));
    setConfirmBulkReject(false);
    setConfirmSingleReject(false);

    if (nextStatus === "approved") {
      setNotice(ta.queue.approvedNotice(ids.length));
      appendAudit(`${ids.join(", ")} → ${ta.queue.approved}`);
    } else {
      setNotice(ta.queue.rejectedNotice(ids.length));
      appendAudit(`${ids.join(", ")} → ${ta.queue.rejected}`);
    }
  };

  const toggleSelectAll = () => {
    if (allVisibleSelected) {
      const visibleSet = new Set(filteredQueue.map((i) => i.id));
      setSelectedIds((prev) => prev.filter((id) => !visibleSet.has(id)));
    } else {
      const merged = new Set([...selectedIds, ...filteredQueue.map((i) => i.id)]);
      setSelectedIds(Array.from(merged));
    }
  };

  const toggleRow = (id) => {
    setSelectedIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
    setConfirmBulkReject(false);
  };

  const handleAddBrand = (e) => {
    e.preventDefault();
    const cleanName = brandName.trim();
    const cleanDomain = brandDomain.trim().toLowerCase();
    if (!cleanName || !cleanDomain) {
      setBrandError(ta.brands.validationError);
      return;
    }
    setBrandError("");
    setBrands((prev) => [
      { id: `brand-${Date.now()}`, name: cleanName, domain: cleanDomain, category: "Custom", caught30d: 0, active: true },
      ...prev,
    ]);
    setBrandName("");
    setBrandDomain("");
    setNotice(ta.brands.addedNotice(cleanName));
    appendAudit(`${cleanName} (${cleanDomain})`);
  };

  const toggleBrand = (id) => {
    const target = brands.find((b) => b.id === id);
    if (!target) return;
    const nextActive = !target.active;
    setBrands((prev) => prev.map((b) => (b.id === id ? { ...b, active: nextActive } : b)));
    setNotice(ta.brands.toggledNotice(target.name, nextActive));
    appendAudit(`${target.name}: ${nextActive ? "ON" : "OFF"}`);
  };

  const statusLabel = (status) => ta.queue[status] || status;

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <PageHeader title={ta.title} description={ta.description}>
        <div className="flex flex-wrap items-center gap-2">
          <Select value={range} onValueChange={setRange}>
            <SelectTrigger className="w-32" aria-label={ta.charts.trendTitle}>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="7d">{ta.ranges["7d"]}</SelectItem>
              <SelectItem value="30d">{ta.ranges["30d"]}</SelectItem>
              <SelectItem value="90d">{ta.ranges["90d"]}</SelectItem>
            </SelectContent>
          </Select>
          <Button type="button" variant="outline" size="sm" onClick={() => setNotice(ta.refreshed)}>
            <RefreshCw className="size-3.5" aria-hidden="true" /> {ta.refresh}
          </Button>
        </div>
      </PageHeader>

      {notice && (
        <div
          role="status"
          aria-live="polite"
          className="panel-enter mb-6 flex items-center gap-2 rounded-lg border border-success/30 bg-success/10 px-4 py-2.5 text-sm text-success"
        >
          <Check className="size-4 shrink-0" aria-hidden="true" />
          <span>{notice}</span>
        </div>
      )}

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <KpiCard icon={Clock} label={ta.kpis.pending} value={fmt(pendingCount)} delta={ta.kpis.deltaPending} tone="text-warning" stagger="0ms" />
        <KpiCard icon={ShieldAlert} label={ta.kpis.blocked} value={fmt(344)} delta={ta.kpis.deltaBlocked} tone="text-destructive" stagger="35ms" />
        <KpiCard icon={BadgeCheck} label={ta.kpis.accuracy} value="94.8%" delta={ta.kpis.deltaAccuracy} tone="text-success" stagger="70ms" />
        <KpiCard icon={Users} label={ta.kpis.reporters} value={fmt(1284)} delta={ta.kpis.deltaReporters} tone="text-primary" stagger="105ms" />
      </div>

      <div className="mt-4 grid gap-4 lg:grid-cols-3">
        <TrendChart range={range} lang={lang} t={ta} />
        <CategoryBreakdown items={queue} t={ta} scamTypes={t.scamTypes} />
      </div>

      <Tabs defaultValue="queue" className="mt-6">
        <TabsList className="h-auto flex-wrap">
          <TabsTrigger value="queue">
            {ta.tabs.queue} ({pendingCount})
          </TabsTrigger>
          <TabsTrigger value="brands">{ta.tabs.brands}</TabsTrigger>
          <TabsTrigger value="audit">{ta.tabs.audit}</TabsTrigger>
        </TabsList>

        <TabsContent value="queue" className="mt-4 space-y-4">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="relative flex-1 sm:max-w-sm">
              <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
              <Input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder={ta.queue.searchPlaceholder}
                aria-label={ta.queue.searchAria}
                className="pl-9"
              />
            </div>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-44" aria-label={ta.queue.cols.status}>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">{ta.queue.statusAll}</SelectItem>
                <SelectItem value="pending">{ta.queue.pending}</SelectItem>
                <SelectItem value="approved">{ta.queue.approved}</SelectItem>
                <SelectItem value="rejected">{ta.queue.rejected}</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {selectedIds.length > 0 && (
            <div className="panel-enter flex flex-wrap items-center justify-between gap-3 rounded-xl border border-primary/35 bg-primary/5 px-4 py-2.5">
              <span className="text-sm font-medium tabular-nums">{ta.queue.selectedCount(selectedIds.length)}</span>
              <div className="flex flex-wrap items-center gap-2">
                <Button type="button" size="sm" onClick={() => applyStatus(selectedIds, "approved")}>
                  <CheckCircle2 className="size-3.5" aria-hidden="true" /> {ta.queue.bulkApprove}
                </Button>
                {confirmBulkReject ? (
                  <>
                    <span className="text-xs font-medium text-destructive">{ta.queue.confirmBulkReject}</span>
                    <Button type="button" size="sm" variant="destructive" onClick={() => applyStatus(selectedIds, "rejected")}>
                      {ta.queue.confirmRejectAction}
                    </Button>
                    <Button type="button" size="sm" variant="ghost" onClick={() => setConfirmBulkReject(false)}>
                      {ta.queue.cancel}
                    </Button>
                  </>
                ) : (
                  <Button type="button" size="sm" variant="destructive" onClick={() => setConfirmBulkReject(true)}>
                    <XCircle className="size-3.5" aria-hidden="true" /> {ta.queue.bulkReject}
                  </Button>
                )}
              </div>
            </div>
          )}

          <div className="overflow-x-auto rounded-xl border border-border bg-card">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-10">
                    <input
                      type="checkbox"
                      checked={allVisibleSelected}
                      onChange={toggleSelectAll}
                      aria-label={ta.queue.selectAllAria}
                      className="size-4 rounded border-border accent-primary"
                    />
                  </TableHead>
                  <TableHead>{ta.queue.cols.report}</TableHead>
                  <TableHead>{ta.queue.cols.type}</TableHead>
                  <TableHead className="text-right">{ta.queue.cols.confidence}</TableHead>
                  <TableHead>{ta.queue.cols.status}</TableHead>
                  <TableHead className="text-right">{ta.queue.cols.when}</TableHead>
                  <TableHead className="text-right">{ta.queue.cols.action}</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredQueue.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={7} className="py-10 text-center text-muted-foreground">
                      {ta.queue.empty}
                    </TableCell>
                  </TableRow>
                ) : (
                  filteredQueue.map((item) => {
                    const Icon = typeIcon[item.type];
                    const sm = statusMeta[item.status];
                    const StatusIcon = sm.icon;
                    return (
                      <TableRow key={item.id}>
                        <TableCell>
                          <input
                            type="checkbox"
                            checked={selectedIds.includes(item.id)}
                            onChange={() => toggleRow(item.id)}
                            aria-label={ta.queue.selectRowAria(item.id)}
                            className="size-4 rounded border-border accent-primary"
                          />
                        </TableCell>
                        <TableCell className="max-w-xs">
                          <div className="truncate font-medium text-foreground">{item.title}</div>
                          <div className="truncate text-xs text-muted-foreground">
                            {item.id} · {item.target}
                          </div>
                        </TableCell>
                        <TableCell>
                          <Badge variant="secondary" className="gap-1">
                            <Icon className="size-3" aria-hidden="true" />
                            {t.scamTypes[item.type]}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-right font-medium tabular-nums">{item.confidence}%</TableCell>
                        <TableCell>
                          <Badge variant="outline" className={`gap-1 ${sm.badge}`}>
                            <StatusIcon className="size-3" aria-hidden="true" />
                            {statusLabel(item.status)}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-right text-xs text-muted-foreground">{item.submittedAt}</TableCell>
                        <TableCell className="text-right">
                          <Button
                            type="button"
                            variant="outline"
                            size="xs"
                            onClick={() => {
                              setConfirmSingleReject(false);
                              setActiveId(item.id);
                            }}
                          >
                            {ta.queue.reviewBtn}
                          </Button>
                        </TableCell>
                      </TableRow>
                    );
                  })
                )}
              </TableBody>
            </Table>
          </div>
        </TabsContent>

        <TabsContent value="brands" className="mt-4 space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-base">
                <ShieldCheck className="size-4 text-primary" aria-hidden="true" /> {ta.brands.title}
              </CardTitle>
              <CardDescription>{ta.brands.desc}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-5">
              <form onSubmit={handleAddBrand} className="grid gap-3 sm:grid-cols-[1fr_1fr_auto]" noValidate>
                <div>
                  <Label htmlFor="brand-name" className="sr-only">{ta.brands.brandPlaceholder}</Label>
                  <Input
                    id="brand-name"
                    value={brandName}
                    onChange={(e) => {
                      setBrandName(e.target.value);
                      if (brandError) setBrandError("");
                    }}
                    placeholder={ta.brands.brandPlaceholder}
                    aria-invalid={!!brandError}
                  />
                </div>
                <div>
                  <Label htmlFor="brand-domain" className="sr-only">{ta.brands.domainPlaceholder}</Label>
                  <Input
                    id="brand-domain"
                    value={brandDomain}
                    onChange={(e) => {
                      setBrandDomain(e.target.value);
                      if (brandError) setBrandError("");
                    }}
                    placeholder={ta.brands.domainPlaceholder}
                    aria-invalid={!!brandError}
                  />
                </div>
                <Button type="submit">
                  <Plus className="size-4" aria-hidden="true" /> {ta.brands.addBtn}
                </Button>
              </form>
              {brandError && <p className="text-xs text-destructive" role="alert">{brandError}</p>}

              <ul className="divide-y divide-border rounded-xl border border-border">
                {brands.map((brand) => (
                  <li key={brand.id} className="flex flex-wrap items-center justify-between gap-3 px-4 py-3">
                    <div className="min-w-0">
                      <p className="font-medium text-foreground">{brand.name}</p>
                      <p className="text-xs text-muted-foreground">
                        {brand.domain} · {brand.category} · <span className="tabular-nums">{ta.brands.caughtLabel(brand.caught30d)}</span>
                      </p>
                    </div>
                    <Switch
                      checked={brand.active}
                      onCheckedChange={() => toggleBrand(brand.id)}
                      aria-label={ta.brands.toggleAria(brand.name)}
                    />
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="audit" className="mt-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-base">
                <Activity className="size-4 text-primary" aria-hidden="true" /> {ta.audit.title}
              </CardTitle>
              <CardDescription>{ta.audit.desc}</CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="divide-y divide-border">
                {auditEntries.map((entry) => (
                  <li key={entry.id} className="flex flex-col gap-1 py-3 text-sm sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <p className="font-medium text-foreground">{entry.action}</p>
                      <p className="text-xs text-muted-foreground">{entry.actor}</p>
                    </div>
                    <span className="text-xs text-muted-foreground">{entry.time}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      <Sheet
        open={!!activeItem}
        onOpenChange={(open) => {
          if (!open) {
            setActiveId(null);
            setConfirmSingleReject(false);
          }
        }}
      >
        <SheetContent side="right" className="w-full sm:max-w-md">
          {activeItem && (
            <>
              <SheetHeader className="border-b pb-4">
                <SheetTitle>{activeItem.title}</SheetTitle>
                <SheetDescription>
                  {ta.queue.drawerDesc(activeItem.id, activeItem.reporter, activeItem.submittedAt)}
                </SheetDescription>
              </SheetHeader>
              <div className="space-y-5 p-4">
                <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-border bg-muted/40 p-3 text-xs">
                  <span className="font-medium text-foreground">{activeItem.target}</span>
                  <Badge variant="outline" className="border-success/30 bg-success/10 text-success">
                    {ta.queue.maskedBadge}
                  </Badge>
                </div>

                <div className="space-y-2">
                  <h3 className="text-sm font-semibold">{ta.queue.evidenceTitle}</h3>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    {activeItem.evidence.map((ev) => (
                      <li key={ev} className="rounded-lg border border-border bg-card p-3">{ev}</li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="mod-note">{ta.queue.noteLabel}</Label>
                  <Textarea
                    id="mod-note"
                    rows={3}
                    value={notesById[activeItem.id] || ""}
                    onChange={(e) => setNotesById((prev) => ({ ...prev, [activeItem.id]: e.target.value }))}
                    placeholder={ta.queue.notePlaceholder}
                  />
                </div>

                <div className="space-y-2 pt-2">
                  <Button
                    type="button"
                    className="w-full"
                    onClick={() => {
                      applyStatus([activeItem.id], "approved");
                      setActiveId(null);
                    }}
                  >
                    <CheckCircle2 className="size-4" aria-hidden="true" /> {ta.queue.approveBtn}
                  </Button>

                  {confirmSingleReject ? (
                    <div className="panel-enter space-y-2 rounded-lg border border-destructive/35 bg-destructive/10 p-3">
                      <p className="text-xs font-medium text-destructive">{ta.queue.confirmSingleReject}</p>
                      <div className="flex gap-2">
                        <Button
                          type="button"
                          variant="destructive"
                          size="sm"
                          className="flex-1"
                          onClick={() => {
                            applyStatus([activeItem.id], "rejected");
                            setActiveId(null);
                          }}
                        >
                          {ta.queue.confirmRejectAction}
                        </Button>
                        <Button
                          type="button"
                          variant="ghost"
                          size="sm"
                          onClick={() => setConfirmSingleReject(false)}
                        >
                          {ta.queue.cancel}
                        </Button>
                      </div>
                    </div>
                  ) : (
                    <Button
                      type="button"
                      variant="destructive"
                      className="w-full"
                      onClick={() => setConfirmSingleReject(true)}
                    >
                      <XCircle className="size-4" aria-hidden="true" /> {ta.queue.rejectBtn}
                    </Button>
                  )}
                </div>
              </div>
            </>
          )}
        </SheetContent>
      </Sheet>
    </div>
  );
}
