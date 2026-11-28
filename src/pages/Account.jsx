import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import PageHeader from "@/components/PageHeader";
import VerdictBadge from "@/components/VerdictBadge";
import { useTheme } from "@/components/theme-provider";
import { useLanguage } from "@/components/language-provider";
import { history } from "@/lib/mock";

function Row({ id, label, ...p }) {
  return <div className="space-y-1.5"><Label htmlFor={id}>{label}</Label><Input id={id} {...p} /></div>;
}

export default function Account() {
  const { theme, setTheme } = useTheme();
  const { lang, setLang, t } = useLanguage();
  const [profileSaved, setProfileSaved] = useState(false);
  const [passwordSaved, setPasswordSaved] = useState(false);

  return (
    <div className="mx-auto max-w-3xl px-4 py-12">
      <PageHeader title={t.account.title} description={t.account.description} />
      <Tabs defaultValue="profile">
        <TabsList className="h-auto flex-wrap">
          <TabsTrigger value="profile">{t.account.tabs.profile}</TabsTrigger>
          <TabsTrigger value="security">{t.account.tabs.security}</TabsTrigger>
          <TabsTrigger value="prefs">{t.account.tabs.prefs}</TabsTrigger>
          <TabsTrigger value="activity">{t.account.tabs.activity}</TabsTrigger>
        </TabsList>

        <TabsContent value="profile">
          <Card>
            <CardHeader><CardTitle>{t.account.profileTitle}</CardTitle></CardHeader>
            <CardContent>
              <form
                className="space-y-4"
                onSubmit={(e) => {
                  e.preventDefault();
                  // TODO: PATCH /users/me
                  setProfileSaved(true);
                }}
              >
                <div className="grid gap-4 sm:grid-cols-2">
                  <Row id="fn" label={t.account.firstName} defaultValue="Nimal" onChange={() => setProfileSaved(false)} />
                  <Row id="ln" label={t.account.lastName} defaultValue="Perera" onChange={() => setProfileSaved(false)} />
                </div>
                <Row id="un" label={t.account.username} defaultValue="nimal_p" onChange={() => setProfileSaved(false)} />
                <Row id="em" label={t.account.email} type="email" defaultValue="nimal@example.com" disabled />
                <div className="flex flex-wrap items-center gap-3">
                  <Button type="submit">{t.account.saveChanges}</Button>
                  {profileSaved && <span className="text-sm text-success" role="status">{t.account.profileSaved}</span>}
                </div>
              </form>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="security">
          <Card>
            <CardHeader><CardTitle>{t.account.passwordTitle}</CardTitle></CardHeader>
            <CardContent>
              <form
                className="space-y-4"
                onSubmit={(e) => {
                  e.preventDefault();
                  // TODO: PATCH /users/me/password
                  setPasswordSaved(true);
                }}
              >
                <Row id="cur" label={t.account.currentPassword} type="password" autoComplete="current-password" required onChange={() => setPasswordSaved(false)} />
                <Row id="new" label={t.account.newPassword} type="password" autoComplete="new-password" required onChange={() => setPasswordSaved(false)} />
                <Row id="cnf" label={t.account.confirmPassword} type="password" autoComplete="new-password" required onChange={() => setPasswordSaved(false)} />
                <div className="flex flex-wrap items-center gap-3">
                  <Button type="submit">{t.account.updatePassword}</Button>
                  {passwordSaved && <span className="text-sm text-success" role="status">{t.account.passwordUpdated}</span>}
                </div>
              </form>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="prefs">
          <Card>
            <CardHeader>
              <CardTitle>{t.account.prefsTitle}</CardTitle>
              <CardDescription>{t.account.prefsDesc}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <Label>{t.account.langTitle}</Label>
                  <p className="text-sm text-muted-foreground">{t.account.langDesc}</p>
                </div>
                <ToggleGroup type="single" value={lang} onValueChange={(v) => v && setLang(v)} variant="outline" aria-label={t.nav.languageLabel}>
                  <ToggleGroupItem value="en">English</ToggleGroupItem>
                  <ToggleGroupItem value="si">සිංහල</ToggleGroupItem>
                </ToggleGroup>
              </div>
              <div className="flex items-center justify-between gap-4">
                <div>
                  <Label htmlFor="dark">{t.account.darkTitle}</Label>
                  <p className="text-sm text-muted-foreground">{t.account.darkDesc}</p>
                </div>
                <Switch id="dark" checked={theme === "dark"} onCheckedChange={(c) => setTheme(c ? "dark" : "light")} />
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="activity">
          <Card>
            <CardHeader><CardTitle>{t.account.recentChecks}</CardTitle></CardHeader>
            <CardContent className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>{t.landing.table.link}</TableHead>
                    <TableHead>{t.landing.table.verdict}</TableHead>
                    <TableHead className="text-right">{t.landing.table.when}</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {history.slice(0, 4).map((h) => (
                    <TableRow key={h.url}>
                      <TableCell className="font-medium">{h.url}</TableCell>
                      <TableCell><VerdictBadge verdict={h.verdict} /></TableCell>
                      <TableCell className="text-right text-muted-foreground">{lang === "si" ? h.timeSi : h.time}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
          <Card className="mt-4">
            <CardHeader><CardTitle>{t.account.yourReports}</CardTitle></CardHeader>
            <CardContent className="flex items-center justify-between gap-3">
              <p className="text-sm">{t.account.sampleReportTitle}</p>
              <Badge variant="outline" className="border-success/30 bg-success/10 text-success">{t.account.verified}</Badge>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
