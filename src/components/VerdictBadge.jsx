import { AlertTriangle, ShieldAlert, ShieldCheck } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { verdictStyle } from "@/lib/verdict";
import { useLanguage } from "@/components/language-provider";
import { cn } from "@/lib/utils";

const verdictIcon = {
  LEGIT: ShieldCheck,
  SUSPICIOUS: AlertTriangle,
  SCAM: ShieldAlert,
};

export default function VerdictBadge({ verdict, className }) {
  const { t } = useLanguage();
  const v = verdictStyle[verdict];
  const Icon = verdictIcon[verdict];
  return (
    <Badge variant="outline" className={cn("gap-1.5 font-medium", v.soft, className)}>
      {Icon && <Icon className="size-3.5 shrink-0" aria-hidden="true" />}
      {t.verdicts[verdict] || v.label}
    </Badge>
  );
}
