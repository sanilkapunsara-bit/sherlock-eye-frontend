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
  const { lang, setLang } = useLanguage();
  const [profileSaved, setProfileSaved] = useState(false);
  const [passwordSaved, setPasswordSaved] = useState(false);

  return (
    <div className="mx-auto max-w-3xl px-4 py-12">
      <PageHeader title="Your account" description="Manage your details, preferences and history." />
      <Tabs defaultValue="profile">
        <TabsList className="h-auto flex-wrap">
          <TabsTrigger value="profile">Profile</TabsTrigger>
          <TabsTrigger value="security">Password</TabsTrigger>
          <TabsTrigger value="prefs">Preferences</TabsTrigger>
          <TabsTrigger value="activity">History</TabsTrigger>
        </TabsList>

        <TabsContent value="profile">
          <Card>
            <CardHeader><CardTitle>Profile</CardTitle></CardHeader>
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
                  <Row id="fn" label="First name" defaultValue="Nimal" onChange={() => setProfileSaved(false)} />
                  <Row id="ln" label="Last name" defaultValue="Perera" onChange={() => setProfileSaved(false)} />
                </div>
                <Row id="un" label="Username" defaultValue="nimal_p" onChange={() => setProfileSaved(false)} />
                <Row id="em" label="Email" type="email" defaultValue="nimal@example.com" disabled />
                <div className="flex flex-wrap items-center gap-3">
                  <Button type="submit">Save changes</Button>
                  {profileSaved && <span className="text-sm text-success" role="status">Profile changes saved.</span>}
                </div>
              </form>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="security">
          <Card>
            <CardHeader><CardTitle>Change password</CardTitle></CardHeader>
            <CardContent>
              <form
                className="space-y-4"
                onSubmit={(e) => {
                  e.preventDefault();
                  // TODO: PATCH /users/me/password
                  setPasswordSaved(true);
                }}
              >
                <Row id="cur" label="Current password" type="password" autoComplete="current-password" required onChange={() => setPasswordSaved(false)} />
                <Row id="new" label="New password" type="password" autoComplete="new-password" required onChange={() => setPasswordSaved(false)} />
                <Row id="cnf" label="Confirm new password" type="password" autoComplete="new-password" required onChange={() => setPasswordSaved(false)} />
                <div className="flex flex-wrap items-center gap-3">
                  <Button type="submit">Update password</Button>
                  {passwordSaved && <span className="text-sm text-success" role="status">Password updated.</span>}
                </div>
              </form>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="prefs">
          <Card>
            <CardHeader>
              <CardTitle>Preferences</CardTitle>
              <CardDescription>Saved to your account and used on every device.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <Label>Language</Label>
                  <p className="text-sm text-muted-foreground">Also sets the language of AI explanations.</p>
                </div>
                <ToggleGroup type="single" value={lang} onValueChange={(v) => v && setLang(v)} variant="outline" aria-label="Preferred language">
                  <ToggleGroupItem value="en">English</ToggleGroupItem>
                  <ToggleGroupItem value="si">සිංහල</ToggleGroupItem>
                </ToggleGroup>
              </div>
              <div className="flex items-center justify-between gap-4">
                <div>
                  <Label htmlFor="dark">Dark theme</Label>
                  <p className="text-sm text-muted-foreground">On by default.</p>
                </div>
                <Switch id="dark" checked={theme === "dark"} onCheckedChange={(c) => setTheme(c ? "dark" : "light")} />
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="activity">
          <Card>
            <CardHeader><CardTitle>Recent link checks</CardTitle></CardHeader>
            <CardContent className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Link</TableHead>
                    <TableHead>Verdict</TableHead>
                    <TableHead className="text-right">When</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {history.slice(0, 4).map((h) => (
                    <TableRow key={h.url}>
                      <TableCell className="font-medium">{h.url}</TableCell>
                      <TableCell><VerdictBadge verdict={h.verdict} /></TableCell>
                      <TableCell className="text-right text-muted-foreground">{h.time}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
          <Card className="mt-4">
            <CardHeader><CardTitle>Your reports</CardTitle></CardHeader>
            <CardContent className="flex items-center justify-between gap-3">
              <p className="text-sm">Paid for a skincare set, shop blocked me</p>
              <Badge variant="outline" className="border-success/30 bg-success/10 text-success">Verified</Badge>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
