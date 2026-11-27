import { useState } from "react";
import { Link } from "react-router-dom";
import { Upload, X, Phone, MessageSquare, Link2, Store, Plus, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import PageHeader from "@/components/PageHeader";

function Field({ id, label, hint, children }) {
  return (
    <div className="space-y-1.5">
      <Label htmlFor={id}>{label}</Label>
      {children}
      {hint && <p className="text-xs text-muted-foreground">{hint}</p>}
    </div>
  );
}

const MAX_BYTES = 5 * 1024 * 1024;

function Dropzone({ files, setFiles }) {
  const [dragging, setDragging] = useState(false);
  const [fileError, setFileError] = useState("");

  const add = (list) => {
    const incoming = Array.from(list);
    const oversized = incoming.find((f) => f.size > MAX_BYTES);
    if (oversized) {
      setFileError(`${oversized.name} is larger than 5 MB.`);
      return;
    }
    setFileError("");
    setFiles((f) => [...f, ...incoming].slice(0, 5));
  };

  return (
    <div className="space-y-3">
      <label
        htmlFor="proof"
        onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
        onDragLeave={() => setDragging(false)}
        onDrop={(e) => { e.preventDefault(); setDragging(false); add(e.dataTransfer.files); }}
        className={`flex cursor-pointer flex-col items-center gap-2 rounded-xl border-2 border-dashed p-8 text-center transition-colors duration-200 focus-within:ring-2 focus-within:ring-ring ${
          dragging ? "border-primary bg-accent/60" : "hover:border-primary hover:bg-accent/40"
        }`}
      >
        <Upload className="size-6 text-muted-foreground" aria-hidden="true" />
        <span className="font-medium">Drop bank slips or chat screenshots here</span>
        <span className="text-xs text-muted-foreground">JPG, PNG or WebP. Up to 5 files, 5 MB each.</span>
        <input
          id="proof"
          type="file"
          accept="image/jpeg,image/png,image/webp"
          multiple
          className="sr-only"
          onChange={(e) => add(e.target.files)}
        />
      </label>
      {fileError && <p className="text-xs text-destructive" role="alert">{fileError}</p>}
      {files.length > 0 && (
        <ul className="grid gap-2 sm:grid-cols-2">
          {files.map((f, i) => (
            <li key={`${f.name}-${i}`} className="panel-enter flex items-center justify-between gap-2 rounded-lg border bg-card px-3 py-1.5 text-sm">
              <span className="truncate">{f.name}</span>
              <Button
                type="button"
                variant="ghost"
                size="icon-sm"
                aria-label={`Remove ${f.name}`}
                onClick={() => setFiles(files.filter((_, j) => j !== i))}
              >
                <X className="size-4" aria-hidden="true" />
              </Button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default function Report() {
  const [type, setType] = useState("online_shop");
  const [platform, setPlatform] = useState("");
  const [files, setFiles] = useState([]);
  const [links, setLinks] = useState([""]);
  const [submitted, setSubmitted] = useState(false);

  const submit = (e) => {
    e.preventDefault();
    // TODO: POST /reports (multipart/form-data)
    setSubmitted(true);
  };

  const resetForm = () => {
    setFiles([]);
    setLinks([""]);
    setPlatform("");
    setSubmitted(false);
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <PageHeader title="Report a scam" description="Tell us what happened. Your report helps other people avoid the same scammer." />
      <div className="grid gap-8 lg:grid-cols-[1fr_20rem]">
        {submitted ? (
          <Card className="verdict-enter" role="status" aria-live="polite">
            <CardContent className="flex flex-col items-start gap-4 p-8">
              <div className="flex size-11 items-center justify-center rounded-full bg-success/15 text-success">
                <CheckCircle2 className="size-6" aria-hidden="true" />
              </div>
              <div>
                <h2 className="text-2xl font-bold">Report received</h2>
                <p className="mt-1 text-muted-foreground">
                  Thank you. Our AI check is reviewing your submission and redacting any personal details before it goes to the scam wall.
                </p>
              </div>
              <div className="flex flex-wrap gap-3 pt-2">
                <Button asChild><Link to="/wall">View scam wall</Link></Button>
                <Button type="button" variant="outline" onClick={resetForm}>Submit another report</Button>
              </div>
            </CardContent>
          </Card>
        ) : (
          <form onSubmit={submit} className="space-y-6">
            <Tabs value={type} onValueChange={setType}>
              <TabsList className="h-auto w-full flex-wrap sm:w-auto">
                <TabsTrigger value="call"><Phone className="size-4" aria-hidden="true" /> Call</TabsTrigger>
                <TabsTrigger value="sms"><MessageSquare className="size-4" aria-hidden="true" /> SMS</TabsTrigger>
                <TabsTrigger value="link"><Link2 className="size-4" aria-hidden="true" /> Link</TabsTrigger>
                <TabsTrigger value="online_shop"><Store className="size-4" aria-hidden="true" /> Online shop</TabsTrigger>
              </TabsList>
            </Tabs>

            <Card>
              <CardContent className="space-y-5 p-6">
                <Field id="title" label="Short title">
                  <Input id="title" placeholder="What happened in one line" required />
                </Field>

                <div key={type} className="panel-enter space-y-5">
                {type === "call" && (
                  <>
                    <Field id="num" label="Caller number"><Input id="num" inputMode="tel" placeholder="07X XXX XXXX" required /></Field>
                    <Field id="who" label="Who did they pretend to be?"><Input id="who" placeholder="e.g. Sampath Bank" /></Field>
                  </>
                )}
                {type === "sms" && (
                  <>
                    <Field id="sender" label="Sender ID or number"><Input id="sender" placeholder="e.g. DIALOG-OFFER" required /></Field>
                    <Field id="body" label="Message text"><Textarea id="body" rows={3} placeholder="Paste the SMS" /></Field>
                    <Field id="slink" label="Link in the message"><Input id="slink" type="url" placeholder="https://" /></Field>
                  </>
                )}
                {type === "link" && (
                  <>
                    <Field id="plink" label="Scam link"><Input id="plink" type="url" placeholder="https://" required /></Field>
                    <Field id="brand" label="Brand it imitates"><Input id="brand" placeholder="e.g. Sri Lanka Post" /></Field>
                  </>
                )}
                {type === "online_shop" && (
                  <>
                    <div className="grid gap-5 sm:grid-cols-2">
                      <Field id="shop" label="Shop or page name"><Input id="shop" placeholder="e.g. Beauty Life Shop" required /></Field>
                      <Field id="platform" label="Where did you find them?">
                        <Select value={platform} onValueChange={setPlatform}>
                          <SelectTrigger id="platform"><SelectValue placeholder="Choose a platform" /></SelectTrigger>
                          <SelectContent>
                            {["TikTok", "Facebook", "Instagram", "WhatsApp", "Other"].map((p) => (
                              <SelectItem key={p} value={p}>{p}</SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </Field>
                    </div>
                    <div className="space-y-2">
                      <Label>Page or profile links</Label>
                      {links.map((l, i) => (
                        <div key={i} className="flex items-center gap-2">
                          <Input
                            value={l}
                            type="url"
                            placeholder="https://"
                            aria-label={`Page link ${i + 1}`}
                            onChange={(e) => setLinks(links.map((x, j) => (j === i ? e.target.value : x)))}
                          />
                          {links.length > 1 && (
                            <Button
                              type="button"
                              variant="ghost"
                              size="icon"
                              aria-label={`Remove link ${i + 1}`}
                              onClick={() => setLinks(links.filter((_, j) => j !== i))}
                            >
                              <X className="size-4" aria-hidden="true" />
                            </Button>
                          )}
                        </div>
                      ))}
                      <Button type="button" variant="ghost" size="sm" onClick={() => setLinks([...links, ""])}>
                        <Plus className="size-4" aria-hidden="true" /> Add another link
                      </Button>
                    </div>
                    <div className="grid gap-5 sm:grid-cols-2">
                      <Field id="phone" label="Phone number"><Input id="phone" inputMode="tel" placeholder="07X XXX XXXX" /></Field>
                      <Field id="email" label="Email"><Input id="email" type="email" placeholder="seller@example.com" /></Field>
                    </div>
                  </>
                )}
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <Field id="date" label="Date it happened"><Input id="date" type="date" required /></Field>
                </div>
                <Field id="desc" label="What happened?" hint="Do not include your NIC or full card number. We hide these automatically.">
                  <Textarea id="desc" rows={5} required />
                </Field>

                {type === "online_shop" && (
                  <div className="space-y-2">
                    <Label htmlFor="proof">Proof</Label>
                    <Dropzone files={files} setFiles={setFiles} />
                  </div>
                )}
              </CardContent>
            </Card>

            <Button type="submit" size="lg">Submit report</Button>
          </form>
        )}

        <aside className="h-fit rounded-xl border bg-card p-6 lg:sticky lg:top-24">
          <h2 className="text-lg font-bold">What happens next</h2>
          <ol className="mt-4 space-y-4 text-sm">
            {[
              ["You submit", "Your report and proof are saved privately."],
              ["AI checks it", "We read the screenshots and compare them with your story."],
              ["It goes public", "Verified reports appear on the scam wall. Others are held for review."],
            ].map(([t, d], i) => (
              <li key={t} className="flex gap-3">
                <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground tabular-nums">{i + 1}</span>
                <div><p className="font-medium">{t}</p><p className="text-muted-foreground">{d}</p></div>
              </li>
            ))}
          </ol>
        </aside>
      </div>
    </div>
  );
}
