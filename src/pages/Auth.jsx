import { useState } from "react";
import { Link } from "react-router-dom";
import { Check, Eye, EyeOff } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

function Shell({ title, subtitle, children, footer }) {
  return (
    <div className="mx-auto flex max-w-md flex-col px-4 py-14">
      <img src="/logo-mark.png" alt="" className="mx-auto h-16 w-auto" />
      <h1 className="mt-4 text-center text-3xl font-bold">{title}</h1>
      <p className="mt-1 text-center text-muted-foreground">{subtitle}</p>
      <div className="mt-8 rounded-xl border bg-card p-6">{children}</div>
      <p className="mt-6 text-center text-sm text-muted-foreground">{footer}</p>
    </div>
  );
}

function Field({ id, label, error, ...props }) {
  return (
    <div className="space-y-1.5">
      <Label htmlFor={id}>{label}</Label>
      <Input id={id} name={id} aria-invalid={!!error} aria-describedby={error ? `${id}-err` : undefined} {...props} />
      {error && <p id={`${id}-err`} className="text-xs text-destructive" role="alert">{error}</p>}
    </div>
  );
}

function PasswordField({ id, label, value, onChange, autoComplete }) {
  const [show, setShow] = useState(false);
  return (
    <div className="space-y-1.5">
      <Label htmlFor={id}>{label}</Label>
      <div className="relative">
        <Input
          id={id}
          name={id}
          type={show ? "text" : "password"}
          autoComplete={autoComplete}
          value={value}
          onChange={onChange}
          required
          className="pr-10"
        />
        <Button
          type="button"
          variant="ghost"
          size="icon-sm"
          aria-label={show ? "Hide password" : "Show password"}
          onClick={() => setShow((s) => !s)}
          className="absolute right-1 top-1/2 -translate-y-1/2"
        >
          {show ? <EyeOff className="size-4" aria-hidden="true" /> : <Eye className="size-4" aria-hidden="true" />}
        </Button>
      </div>
    </div>
  );
}

export function Login() {
  const [password, setPassword] = useState("");
  const [notice, setNotice] = useState("");

  return (
    <Shell
      title="Welcome back"
      subtitle="Log in to report scams and save your history."
      footer={<>New here? <Link to="/register" className="font-medium text-primary underline-offset-4 hover:underline">Create an account</Link></>}
    >
      <form
        className="space-y-4"
        onSubmit={(e) => {
          e.preventDefault();
          // TODO: POST /auth/login
          setNotice("Signed in (preview mode — connect backend POST /auth/login to persist session).");
        }}
      >
        <Field id="identifier" label="Email or username" autoComplete="username" required />
        <PasswordField id="password" label="Password" value={password} onChange={(e) => setPassword(e.target.value)} autoComplete="current-password" />
        {notice && <p className="panel-enter rounded-lg border border-success/30 bg-success/10 p-3 text-xs text-success" role="status">{notice}</p>}
        <Button type="submit" className="w-full">Log in</Button>
      </form>
    </Shell>
  );
}

const passwordChecks = [
  { label: "8 or more characters", test: (v) => v.length >= 8 },
  { label: "An uppercase and a lowercase letter", test: (v) => /[A-Z]/.test(v) && /[a-z]/.test(v) },
  { label: "A number", test: (v) => /\d/.test(v) },
  { label: "A special character", test: (v) => /[^A-Za-z0-9]/.test(v) },
];

export function Register() {
  const [password, setPassword] = useState("");
  const [notice, setNotice] = useState("");

  return (
    <Shell
      title="Create your account"
      subtitle="Free. Takes a minute."
      footer={<>Already have an account? <Link to="/login" className="font-medium text-primary underline-offset-4 hover:underline">Log in</Link></>}
    >
      <form
        className="space-y-4"
        onSubmit={(e) => {
          e.preventDefault();
          // TODO: RHF + Zod -> POST /auth/register
          setNotice("Account ready (preview mode — connect backend POST /auth/register to create account).");
        }}
      >
        <div className="grid gap-4 sm:grid-cols-2">
          <Field id="firstName" label="First name" autoComplete="given-name" required />
          <Field id="lastName" label="Last name" autoComplete="family-name" required />
        </div>
        <Field id="username" label="Username" autoComplete="username" placeholder="lowercase, numbers, _" required />
        <Field id="email" label="Email" type="email" autoComplete="email" required />
        <div>
          <PasswordField id="password" label="Password" value={password} onChange={(e) => setPassword(e.target.value)} autoComplete="new-password" />
          <ul className="mt-2 grid gap-1 text-xs sm:grid-cols-2">
            {passwordChecks.map((r) => {
              const met = r.test(password);
              return (
                <li key={r.label} className={`flex items-center gap-1.5 transition-colors duration-200 ${met ? "text-success" : "text-muted-foreground"}`}>
                  <Check className="size-3.5 shrink-0" aria-hidden="true" />
                  {r.label}
                </li>
              );
            })}
          </ul>
        </div>
        {notice && <p className="panel-enter rounded-lg border border-success/30 bg-success/10 p-3 text-xs text-success" role="status">{notice}</p>}
        <Button type="submit" className="w-full">Create account</Button>
      </form>
    </Shell>
  );
}
