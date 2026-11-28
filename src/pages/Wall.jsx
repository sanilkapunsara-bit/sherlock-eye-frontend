import { useState } from "react";
import { Search, BadgeCheck, ThumbsUp, Image as ImageIcon, Phone, MessageSquare, Link2, Store, ShieldAlert } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetDescription } from "@/components/ui/sheet";
import PageHeader from "@/components/PageHeader";
import { getWallReports } from "@/lib/mock";
import { useLanguage } from "@/components/language-provider";

const typeIcon = { call: Phone, sms: MessageSquare, link: Link2, online_shop: Store };
const scamTypeKeys = ["call", "sms", "link", "online_shop"];

function ReportCard({ r, index, upvoted, onToggleUpvote, onOpenEvidence }) {
  const { t } = useLanguage();
  const Icon = typeIcon[r.type];
  const count = r.upvotes + (upvoted ? 1 : 0);
  return (
    <Card
      className="stagger-card transition-colors duration-150 ease-[var(--ease-out)] hover:border-foreground/20"
      style={{ "--stagger": `${Math.min(index * 45, 180)}ms` }}
    >
      <CardContent className="flex h-full flex-col gap-3 p-5">
        <div className="flex items-center justify-between gap-2">
          <Badge variant="secondary" className="gap-1.5">
            <Icon className="size-3.5" aria-hidden="true" />
            {t.scamTypes[r.type]}
          </Badge>
          <span className="flex items-center gap-1 text-xs font-medium text-success">
            <BadgeCheck className="size-4" aria-hidden="true" /> {t.wall.aiVerified(r.confidence)}
          </span>
        </div>
        <h3 className="text-lg font-bold leading-snug">{r.title}</h3>
        <p className="text-sm text-muted-foreground">{r.summary}</p>
        <div className="mt-auto space-y-3 pt-2">
          <p className="rounded-md bg-muted px-3 py-2 text-sm font-medium">
            {r.who}
            {r.platform && <span className="font-normal text-muted-foreground">{t.wall.onPlatform(r.platform)}</span>}
          </p>
          <div className="flex items-center justify-between text-sm text-muted-foreground">
            <span>{r.date}</span>
            <div className="flex items-center gap-1.5">
              <Button variant="ghost" size="sm" className="h-9" onClick={() => onOpenEvidence(r)}>
                <ImageIcon className="size-4" aria-hidden="true" /> {t.wall.evidence}
              </Button>
              <Button
                variant={upvoted ? "secondary" : "ghost"}
                size="sm"
                className="h-9 tabular-nums"
                aria-pressed={upvoted}
                aria-label={`${count}`}
                onClick={() => onToggleUpvote(r.id)}
              >
                <ThumbsUp className={`size-4 transition-transform duration-150 ease-[var(--ease-out)] ${upvoted ? "text-primary motion-safe:scale-110" : ""}`} aria-hidden="true" /> {count}
              </Button>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

export default function Wall() {
  const { lang, t } = useLanguage();
  const [type, setType] = useState("all");
  const [platform, setPlatform] = useState("all");
  const [q, setQ] = useState("");
  const [upvotedIds, setUpvotedIds] = useState([]);
  const [selectedId, setSelectedId] = useState(null);

  const toggleUpvote = (id) => {
    setUpvotedIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  // TODO: GET /reports/wall?scamType=&platform=&search= (TanStack Query)
  const reports = getWallReports(lang);
  const selectedReport = reports.find((r) => r.id === selectedId) || null;
  const list = reports.filter((r) =>
    (type === "all" || r.type === type) &&
    (platform === "all" || r.platform === platform) &&
    (!q || (r.title + r.summary + r.who).toLowerCase().includes(q.toLowerCase()))
  );

  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <PageHeader title={t.wall.title} description={t.wall.description} />

      <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <Tabs value={type} onValueChange={setType}>
          <TabsList className="h-auto flex-wrap">
            <TabsTrigger value="all">{t.scamTypes.all}</TabsTrigger>
            {scamTypeKeys.map((k) => <TabsTrigger key={k} value={k}>{t.scamTypes[k]}</TabsTrigger>)}
          </TabsList>
        </Tabs>
        <div className="flex gap-2">
          <div className="relative flex-1 lg:w-64">
            <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
            <Input value={q} onChange={(e) => setQ(e.target.value)} placeholder={t.wall.searchPlaceholder} aria-label={t.wall.searchAria} className="pl-9" />
          </div>
          <Select value={platform} onValueChange={setPlatform}>
            <SelectTrigger className="w-40" aria-label={t.wall.platformAria}><SelectValue placeholder={t.wall.platformAria} /></SelectTrigger>
            <SelectContent>
              <SelectItem value="all">{t.wall.allPlatforms}</SelectItem>
              {["TikTok", "Facebook", "Instagram", "WhatsApp"].map((p) => <SelectItem key={p} value={p}>{p}</SelectItem>)}
              <SelectItem value="Other">{t.wall.otherPlatform}</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {list.length ? (
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {list.map((r, index) => (
            <ReportCard
              key={r.id}
              r={r}
              index={index}
              upvoted={upvotedIds.includes(r.id)}
              onToggleUpvote={toggleUpvote}
              onOpenEvidence={(item) => setSelectedId(item.id)}
            />
          ))}
        </div>
      ) : (
        <p className="mt-6 rounded-xl border border-dashed p-10 text-center text-muted-foreground">
          {t.wall.empty}
        </p>
      )}

      <Sheet open={!!selectedReport} onOpenChange={(open) => !open && setSelectedId(null)}>
        <SheetContent side="right" className="w-full sm:max-w-md">
          {selectedReport && (
            <>
              <SheetHeader className="border-b pb-4">
                <SheetTitle>{selectedReport.title}</SheetTitle>
                <SheetDescription>
                  {selectedReport.who} · {t.wall.reportedPrefix(selectedReport.date)}
                </SheetDescription>
              </SheetHeader>
              <div className="space-y-5 p-4">
                <div className="flex items-center justify-between rounded-lg border bg-muted/40 p-3">
                  <span className="flex items-center gap-2 text-sm font-medium text-success">
                    <BadgeCheck className="size-4" aria-hidden="true" /> {t.wall.aiConfidence}
                  </span>
                  <span className="font-display font-bold tabular-nums">{selectedReport.confidence}%</span>
                </div>

                <div className="space-y-2">
                  <h4 className="text-sm font-semibold">{t.wall.evidenceHeading}</h4>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    {(selectedReport.evidenceNotes || []).map((note) => (
                      <li key={note} className="rounded-lg border bg-card p-3">{note}</li>
                    ))}
                  </ul>
                </div>

                <div className="flex items-start gap-2.5 rounded-lg border border-warning/30 bg-warning/10 p-3 text-xs text-muted-foreground">
                  <ShieldAlert className="mt-0.5 size-4 shrink-0 text-warning" aria-hidden="true" />
                  <span>{t.wall.redactionNote}</span>
                </div>
              </div>
            </>
          )}
        </SheetContent>
      </Sheet>
    </div>
  );
}
