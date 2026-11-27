import { useState } from "react";
import { Search, BadgeCheck, ThumbsUp, Image as ImageIcon, Phone, MessageSquare, Link2, Store } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import PageHeader from "@/components/PageHeader";
import { wallReports, scamTypeLabel } from "@/lib/mock";

const typeIcon = { call: Phone, sms: MessageSquare, link: Link2, online_shop: Store };

function ReportCard({ r }) {
  const Icon = typeIcon[r.type];
  return (
    <Card>
      <CardContent className="flex h-full flex-col gap-3 p-5">
        <div className="flex items-center justify-between gap-2">
          <Badge variant="secondary" className="gap-1.5"><Icon className="size-3.5" />{scamTypeLabel[r.type]}</Badge>
          <span className="flex items-center gap-1 text-xs text-success" title="Evidence and report checked by AI">
            <BadgeCheck className="size-4" /> AI verified · {r.confidence}%
          </span>
        </div>
        <h3 className="text-lg font-bold leading-snug">{r.title}</h3>
        <p className="text-sm text-muted-foreground">{r.summary}</p>
        <div className="mt-auto space-y-3 pt-2">
          <p className="rounded-md bg-muted px-3 py-2 text-sm font-medium">{r.who}{r.platform && <span className="font-normal text-muted-foreground"> on {r.platform}</span>}</p>
          <div className="flex items-center justify-between text-sm text-muted-foreground">
            <span>{r.date}</span>
            <div className="flex items-center gap-1">
              <Button variant="ghost" size="sm"><ImageIcon className="size-4" /> Evidence</Button>
              <Button variant="ghost" size="sm" aria-label={`Upvote, ${r.upvotes} so far`}><ThumbsUp className="size-4" /> {r.upvotes}</Button>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

export default function Wall() {
  const [type, setType] = useState("all");
  const [platform, setPlatform] = useState("all");
  const [q, setQ] = useState("");

  // TODO: GET /reports/wall?scamType=&platform=&search= (TanStack Query)
  const list = wallReports.filter((r) =>
    (type === "all" || r.type === type) &&
    (platform === "all" || r.platform === platform) &&
    (!q || (r.title + r.summary + r.who).toLowerCase().includes(q.toLowerCase()))
  );

  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <PageHeader title="Scam wall" description="Reports from the community. Each one is checked by AI against its evidence before it appears here." />

      <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <Tabs value={type} onValueChange={setType}>
          <TabsList className="h-auto flex-wrap">
            <TabsTrigger value="all">All</TabsTrigger>
            {Object.entries(scamTypeLabel).map(([k, v]) => <TabsTrigger key={k} value={k}>{v}</TabsTrigger>)}
          </TabsList>
        </Tabs>
        <div className="flex gap-2">
          <div className="relative flex-1 lg:w-64">
            <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" aria-hidden />
            <Input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search number, shop or link" aria-label="Search reports" className="pl-9" />
          </div>
          <Select value={platform} onValueChange={setPlatform}>
            <SelectTrigger className="w-40" aria-label="Platform"><SelectValue placeholder="Platform" /></SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All platforms</SelectItem>
              {["TikTok", "Facebook", "Instagram", "WhatsApp", "Other"].map((p) => <SelectItem key={p} value={p}>{p}</SelectItem>)}
            </SelectContent>
          </Select>
        </div>
      </div>

      {list.length ? (
        <div className="mt-6 grid gap-4 md:grid-cols-2">{list.map((r) => <ReportCard key={r.id} r={r} />)}</div>
      ) : (
        <p className="mt-6 rounded-xl border border-dashed p-10 text-center text-muted-foreground">
          No reports match. Try a different type or search term.
        </p>
      )}
    </div>
  );
}
