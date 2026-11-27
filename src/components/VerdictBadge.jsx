import { Badge } from "@/components/ui/badge";
import { verdictStyle } from "@/lib/verdict";
import { cn } from "@/lib/utils";

export default function VerdictBadge({ verdict, className }) {
  const v = verdictStyle[verdict];
  return <Badge variant="outline" className={cn("font-medium", v.soft, className)}>{v.label}</Badge>;
}
