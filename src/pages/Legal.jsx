import PageHeader from "@/components/PageHeader";
import { Card, CardContent } from "@/components/ui/card";
import { useLanguage } from "@/components/language-provider";

function LegalDocument({ title, description, updated, sections }) {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12">
      <PageHeader title={title} description={description} />
      <p className="mb-6 text-xs text-muted-foreground">{updated}</p>
      <div className="space-y-4">
        {sections.map((section, index) => (
          <Card
            key={section.heading}
            className="stagger-card"
            style={{ "--stagger": `${Math.min(index * 45, 180)}ms` }}
          >
            <CardContent className="space-y-2 p-6">
              <h2 className="text-lg font-semibold text-foreground">{section.heading}</h2>
              <p className="text-sm leading-relaxed text-muted-foreground">{section.body}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}

export function Privacy() {
  const { t } = useLanguage();
  return (
    <LegalDocument
      title={t.legal.privacyTitle}
      description={t.legal.privacyDesc}
      updated={t.legal.updated}
      sections={t.legal.privacySections}
    />
  );
}

export function Terms() {
  const { t } = useLanguage();
  return (
    <LegalDocument
      title={t.legal.termsTitle}
      description={t.legal.termsDesc}
      updated={t.legal.updated}
      sections={t.legal.termsSections}
    />
  );
}
