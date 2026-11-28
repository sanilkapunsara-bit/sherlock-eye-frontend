import { useEffect, useRef, useState } from "react";
import { Link, NavLink, Outlet, useLocation } from "react-router-dom";
import { Menu, Moon, Sun, LogOut, User, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger, SheetTitle, SheetDescription } from "@/components/ui/sheet";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import {
  DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel,
  DropdownMenuSeparator, DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { useTheme } from "@/components/theme-provider";
import { useLanguage } from "@/components/language-provider";
import CircleCursor from "@/components/CircleCursor";
import { cn } from "@/lib/utils";

// TODO: replace with your auth context (GET /users/me)
const user = null; // e.g. { firstName: "Nimal", lastName: "Perera", username: "nimal_p" }

// TODO: replace with your Discord username or server tag
const DISCORD_NAME = "sherlockeye";

function DiscordIcon({ className }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994a.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.028ZM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418Zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418Z" />
    </svg>
  );
}

function Brand() {
  return (
    <Link to="/" className="flex items-center gap-2.5 rounded-md transition-opacity duration-200 hover:opacity-90 focus-visible:ring-2 focus-visible:ring-ring outline-none">
      <img src="/logo-mark.png" alt="" className="h-9 w-auto" />
      <span className="font-display text-lg font-bold tracking-tight">SherlockEye</span>
    </Link>
  );
}

function LangToggle() {
  const { lang, setLang, t } = useLanguage();
  return (
    <ToggleGroup
      type="single" value={lang} onValueChange={(v) => v && setLang(v)}
      variant="outline" size="sm" aria-label={t.nav.languageLabel}
    >
      <ToggleGroupItem value="en" className="px-2.5 text-xs">EN</ToggleGroupItem>
      <ToggleGroupItem value="si" className="px-2.5 text-xs">සිං</ToggleGroupItem>
    </ToggleGroup>
  );
}

function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const { t } = useLanguage();
  return (
    <Button
      variant="ghost" size="icon"
      aria-label={theme === "dark" ? t.nav.toLight : t.nav.toDark}
      onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
    >
      {theme === "dark" ? <Sun className="size-4" /> : <Moon className="size-4" />}
    </Button>
  );
}

function UserArea({ onNavigate }) {
  const { t } = useLanguage();
  if (!user) {
    return (
      <div className="flex items-center gap-2">
        <Button variant="ghost" size="sm" asChild><Link to="/login" onClick={onNavigate}>{t.nav.login}</Link></Button>
        <Button size="sm" asChild><Link to="/register" onClick={onNavigate}>{t.nav.signup}</Link></Button>
      </div>
    );
  }
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="icon" aria-label={t.nav.accountMenu}>
          <Avatar className="size-8"><AvatarFallback>{user.firstName[0]}{user.lastName[0]}</AvatarFallback></Avatar>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-52">
        <DropdownMenuLabel>@{user.username}</DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuItem asChild><Link to="/account" onClick={onNavigate}><User className="size-4" /> {t.nav.myAccount}</Link></DropdownMenuItem>
        <DropdownMenuItem><LogOut className="size-4" /> {t.nav.logout}</DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

export default function AppLayout() {
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const copyTimerRef = useRef(null);
  const { pathname } = useLocation();
  const { t } = useLanguage();

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
    };
  }, []);

  const copyDiscord = async () => {
    try {
      await navigator.clipboard.writeText(DISCORD_NAME);
      setCopied(true);
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
      copyTimerRef.current = setTimeout(() => setCopied(false), 1800);
    } catch {
      // ignore clipboard errors when blocked
    }
  };

  const nav = [
    { to: "/", label: t.nav.scan },
    { to: "/lookup", label: t.nav.lookup },
    { to: "/wall", label: t.nav.wall },
    { to: "/report", label: t.nav.report },
  ];

  return (
    <div className="relative flex min-h-screen flex-col">
      <CircleCursor />

      <div aria-hidden="true" className="bg-dot-mask pointer-events-none fixed inset-0 -z-10 overflow-hidden">
        <div className="bg-dot-grid absolute -inset-12 text-foreground/[0.08] dark:text-foreground/[0.09]" />
      </div>

      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-primary focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-primary-foreground focus:shadow-lg"
      >
        {t.skipToMain}
      </a>

      <header className="sticky top-0 z-40 border-b bg-background/85 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-6xl items-center gap-6 px-4">
          <Brand />
          <nav className="hidden items-center gap-1 md:flex" aria-label="Main">
            {nav.map((n) => (
              <NavLink
                key={n.to} to={n.to} end={n.to === "/"}
                className={({ isActive }) => cn(
                  "rounded-md px-3 py-2 text-sm font-medium text-muted-foreground transition-colors duration-200 hover:bg-accent/50 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                  isActive && "bg-accent text-foreground"
                )}
              >
                {n.label}
              </NavLink>
            ))}
          </nav>
          <div className="ml-auto hidden items-center gap-2 md:flex">
            <LangToggle /><ThemeToggle /><UserArea />
          </div>

          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="ml-auto md:hidden" aria-label={t.nav.openMenu}><Menu className="size-5" /></Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-72">
              <SheetTitle className="sr-only">{t.nav.menuTitle}</SheetTitle>
              <SheetDescription className="sr-only">{t.nav.menuDesc}</SheetDescription>
              <nav className="mt-10 flex flex-col gap-1 px-4" aria-label="Mobile">
                {nav.map((n) => (
                  <NavLink key={n.to} to={n.to} end={n.to === "/"} onClick={() => setOpen(false)}
                    className={({ isActive }) => cn(
                      "rounded-md px-3 py-2.5 text-base font-medium transition-colors duration-200",
                      isActive ? "bg-accent text-foreground" : "text-muted-foreground hover:bg-accent/50 hover:text-foreground"
                    )}>
                    {n.label}
                  </NavLink>
                ))}
              </nav>
              <div className="mt-6 flex items-center justify-between px-4"><LangToggle /><ThemeToggle /></div>
              <div className="mt-6 px-4"><UserArea onNavigate={() => setOpen(false)} /></div>
            </SheetContent>
          </Sheet>
        </div>
      </header>

      <main id="main-content" className="flex-1 outline-none" tabIndex={-1}>
        <div key={pathname} className="page-enter">
          <Outlet />
        </div>
      </main>

      <footer className="border-t border-border bg-background/90">
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-3 px-4 py-4 text-xs text-muted-foreground md:grid-cols-3">
          <div className="flex justify-center md:justify-start">
            <button
              type="button"
              onClick={copyDiscord}
              aria-label={`${t.footer.copyDiscord}: ${DISCORD_NAME}`}
              className="inline-flex items-center gap-1.5 rounded-md py-1 text-xs text-muted-foreground transition-colors duration-150 ease-[var(--ease-out)] hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <DiscordIcon className="size-3.5 text-primary" />
              <span>Discord: {DISCORD_NAME}</span>
              {copied && (
                <span className="panel-enter inline-flex items-center gap-1 text-success">
                  <Check className="size-3" aria-hidden="true" />
                  {t.footer.discordCopied}
                </span>
              )}
            </button>
          </div>

          <p className="text-center">{t.footer.tagline}</p>

          <nav className="flex items-center justify-center gap-5 md:justify-end" aria-label="Footer">
            <Link
              to="/privacy"
              className="transition-colors duration-150 ease-[var(--ease-out)] hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              {t.footer.privacy}
            </Link>
            <Link
              to="/terms"
              className="transition-colors duration-150 ease-[var(--ease-out)] hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              {t.footer.terms}
            </Link>
          </nav>
        </div>
      </footer>
    </div>
  );
}
