import { useState } from "react";
import { Link, NavLink, Outlet, useLocation } from "react-router-dom";
import { Menu, Moon, Sun, LogOut, User } from "lucide-react";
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
import { cn } from "@/lib/utils";

const nav = [
  { to: "/", label: "Scan a link" },
  { to: "/lookup", label: "Check a shop" },
  { to: "/wall", label: "Scam wall" },
  { to: "/report", label: "Report a scam" },
];

// TODO: replace with your auth context (GET /users/me)
const user = null; // e.g. { firstName: "Nimal", lastName: "Perera", username: "nimal_p" }

function Brand() {
  return (
    <Link to="/" className="flex items-center gap-2.5 rounded-md transition-opacity duration-200 hover:opacity-90 focus-visible:ring-2 focus-visible:ring-ring outline-none">
      <img src="/logo-mark.png" alt="" className="h-9 w-auto" />
      <span className="font-display text-lg font-bold tracking-tight">SherlockEye</span>
    </Link>
  );
}

function LangToggle() {
  const { lang, setLang } = useLanguage();
  return (
    <ToggleGroup
      type="single" value={lang} onValueChange={(v) => v && setLang(v)}
      variant="outline" size="sm" aria-label="Language"
    >
      <ToggleGroupItem value="en" className="px-2.5 text-xs">EN</ToggleGroupItem>
      <ToggleGroupItem value="si" className="px-2.5 text-xs">සිං</ToggleGroupItem>
    </ToggleGroup>
  );
}

function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  return (
    <Button
      variant="ghost" size="icon"
      aria-label={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}
      onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
    >
      {theme === "dark" ? <Sun className="size-4" /> : <Moon className="size-4" />}
    </Button>
  );
}

function UserArea({ onNavigate }) {
  if (!user) {
    return (
      <div className="flex items-center gap-2">
        <Button variant="ghost" size="sm" asChild><Link to="/login" onClick={onNavigate}>Log in</Link></Button>
        <Button size="sm" asChild><Link to="/register" onClick={onNavigate}>Sign up</Link></Button>
      </div>
    );
  }
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="icon" aria-label="Account menu">
          <Avatar className="size-8"><AvatarFallback>{user.firstName[0]}{user.lastName[0]}</AvatarFallback></Avatar>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-52">
        <DropdownMenuLabel>@{user.username}</DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuItem asChild><Link to="/account" onClick={onNavigate}><User className="size-4" /> My account</Link></DropdownMenuItem>
        <DropdownMenuItem><LogOut className="size-4" /> Log out</DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

export default function AppLayout() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  return (
    <div className="flex min-h-screen flex-col">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-primary focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-primary-foreground focus:shadow-lg"
      >
        Skip to main content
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
              <Button variant="ghost" size="icon" className="ml-auto md:hidden" aria-label="Open navigation menu"><Menu className="size-5" /></Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-72">
              <SheetTitle className="sr-only">Navigation menu</SheetTitle>
              <SheetDescription className="sr-only">Navigate between SherlockEye pages and preferences.</SheetDescription>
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

      <footer className="border-t">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-8 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>SherlockEye. Built to keep Sri Lanka safe online.</p>
          <p>Results are AI-assisted. Always confirm with the official source before paying.</p>
        </div>
      </footer>
    </div>
  );
}
