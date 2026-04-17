import { ShieldCheck } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { CERTIFICATIONS } from "@/data/certifications";
import type { CertificationCode } from "@/types";

export function CertificationBadge({ code }: { code: CertificationCode }) {
  const cert = CERTIFICATIONS[code];
  return (
    <Badge variant="default" title={`${cert.fullName} — ${cert.issuer}`}>
      <ShieldCheck className="h-3 w-3" />
      {cert.shortLabel}
    </Badge>
  );
}
