import type { Metadata } from "next";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Section, SectionHeading } from "@/components/ui/Section";

export const metadata: Metadata = {
  title: "So funktioniert es",
  description:
    "Der Ablauf im Fertig Haus Partnerprogramm: Bewerbung, Prüfung, Einladung und Empfehlung.",
};

const steps = [
  {
    title: "Bewerbung",
    description:
      "Sie bewerben sich über das Online-Formular. Nach dem Absenden sehen Sie eine Bestätigung mit Ihrer Referenz. Mit der Bewerbung entstehen weder ein Zugang noch ein Partnerstatus noch ein Provisionsanspruch.",
  },
  {
    title: "Prüfung",
    description:
      "Wir prüfen Ihre Bewerbung und entscheiden über die Aufnahme. Eine Aufnahme ist nicht zugesichert. Bei Bedarf bitten wir Sie um weitere Angaben.",
  },
  {
    title: "Einladung",
    description:
      "Nach einer Freigabe senden wir Ihnen eine Einladung per E-Mail. Bitte prüfen Sie auch Ihren Spam-Ordner. Der Link in der E-Mail bestätigt Ihre E-Mail-Adresse, ist zeitlich befristet und kann nur einmal verwendet werden. Für spätere Anmeldungen fordern Sie einen neuen Anmeldelink an.",
  },
  {
    title: "Empfehlung",
    description:
      "Im Partnerbereich finden Sie unter „Mein QR-Code“ Ihren persönlichen Empfehlungslink und Ihren QR-Code. Eine Anfrage kann Ihnen nur zugeordnet werden, wenn die interessierte Person über diesen Link oder QR-Code zu fertig-haus.net gelangt und dort eine Anfrage absendet.",
  },
  {
    title: "Status Ihrer Empfehlungen",
    description:
      "Sie sehen, wie viele abgesendete Anfragen Ihnen zugeordnet sind und in welchem Stand sie sind. Namen und Kontaktdaten der Interessenten bleiben für Sie verborgen.",
  },
  {
    title: "Vereinbarung und Provisionen",
    description:
      "Unser Team bespricht die Vereinbarung und Ihre Vergütung persönlich mit Ihnen. Eine Provision ist nicht garantiert; maßgeblich sind die vereinbarten Bedingungen. Erfasste Provisionen und ihren Status sehen Sie unter „Meine Provisionen“.",
  },
];

export default function SoFunktioniertEsPage() {
  return (
    <>
      <Section className="pt-16 sm:pt-20">
        <SectionHeading
          level="h1"
          eyebrow="So funktioniert es"
          title="So läuft eine Partnerschaft ab"
          description="Von der Bewerbung bis zur Empfehlung: die einzelnen Schritte im Überblick."
        />
      </Section>

      <Section tone="muted" className="pt-0 sm:pt-0">
        <h2 className="sr-only">Ablaufschritte</h2>
        <ol className="grid gap-6">
          {steps.map((item, index) => (
            <li key={item.title}>
              <Card className="flex flex-col gap-3 sm:flex-row sm:items-start sm:gap-6">
                <div className="flex items-center gap-4 sm:w-40 sm:shrink-0">
                  <span className="font-semibold text-2xl text-olive-600">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>
                <div>
                  <h3 className="text-base font-medium text-charcoal-900">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-charcoal-500">
                    {item.description}
                  </p>
                </div>
              </Card>
            </li>
          ))}
        </ol>
      </Section>

      <Section>
        <div className="flex flex-col items-start gap-6">
          <h2 className="font-semibold text-2xl text-charcoal-900">
            Jetzt bewerben
          </h2>
          <p className="max-w-2xl text-sm leading-relaxed text-charcoal-500">
            Sie können sich als Partner bewerben. Ihre Bewerbung wird
            geprüft. Der Zugang zum Partnerportal erfolgt ausschließlich über
            eine persönliche Einladung.
          </p>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Button href="/apply" variant="primary">
              Zur Bewerbung
            </Button>
          </div>
        </div>
      </Section>
    </>
  );
}
