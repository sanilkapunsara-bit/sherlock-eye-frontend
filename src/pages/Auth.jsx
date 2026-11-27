import { Link } from "react-router-dom";
import { Check } from "lucide-react";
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
      {error && <p id={`${id}-err`} className="text-xs text-destructive">{error}</p>}
    </div>
  );
}

export function Login() {
  return (
    <Shell title="Welcome back" subtitle="Log in to report scams and save your history."
      footer={<>New here? <Link to="/register" className="font-medium text-primary underline-offset-4 hover:underline">Create an account</Link></>}>
      <form className="space-y-4" onSubmit={(e) => e.preventDefault() /* TODO: POST /auth/login */}>
        <Field id="identifier" label="Email or username" autoComplete="username" required />
        <Field id="password" label="Password" type="password" autoComplete="current-password" required />
        <Button type="submit" className="w-full">Log in</Button>
      </form>
    </Shell>
  );
}

const rules = ["8 or more characters", "An uppercase and a lowercase letter", "A number", "A special character"];

export function Register() {
  return (
    <Shell title="Create your account" subtitle="Free. Takes a minute."
      footer={<>Already have an account? <Link to="/login" className="font-medium text-primary underline-offset-4 hover:underline">Log in</Link></>}>
      <form className="space-y-4" onSubmit={(e) => e.preventDefault() /* TODO: RHF + Zod → POST /auth/register */}>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field id="firstName" label="First name" autoComplete="given-name" required />
          <Field id="lastName" label="Last name" autoComplete="family-name" required />
        </div>
        <Field id="username" label="Username" autoComplete="username" placeholder="lowercase, numbers, _" required />
        <Field id="email" label="Email" type="email" autoComplete="email" required />
        <div>
          <Field id="password" label="Password" type="password" autoComplete="new-password" required />
          <ul className="mt-2 grid gap-1 text-xs text-muted-foreground sm:grid-cols-2">
            {rules.map((r) => <li key={r} className="flex items-center gap-1.5"><Check className="size-3.5" />{r}</li>)}
          </ul>
        </div>
        <Button type="submit" className="w-full">Create account</Button>
      </form>
    </Shell>
  );
}
