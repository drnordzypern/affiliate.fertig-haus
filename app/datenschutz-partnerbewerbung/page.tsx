import type { Metadata } from "next";
import { Section, SectionHeading } from "@/components/ui/Section";

export const metadata: Metadata = {
  title: "Datenschutzhinweis zur Partnerbewerbung",
  description: "Datenschutzhinweis zur Bewerbung als Fertig-Haus Partner.",
};

/**
 * Notice for the partner application form only. Wording agreed with the owner on 19 Nov 2026; it is shown
 * under consent version fh-partnerprogramm-1 and must change together with a new version if it changes.
 * Controller and legal basis are open for confirmation by the owners (internal note, never shown in the UI).
 * Retention applies to rejected and withdrawn applications only; the IP hash has no automatic deletion period.
 */
const paragraphs: ReadonlyArray<{ title: string; text: string }> = [
  { title: "Verantwortlich", text: "Deutschen Neubau & Fertighaus GmbH. Kontakt: kontakt@fertig-haus.net." },
  {
    title: "Zweck und Rechtsgrundlage",
    text: "Wir verarbeiten Ihre Angaben, um Ihre Partnerbewerbung zu prüfen und Sie dazu zu kontaktieren. Rechtsgrundlage ist Art. 6 Abs. 1 lit. b DSGVO (vorvertragliche Maßnahmen auf Ihre Anfrage).",
  },
  {
    title: "Daten",
    text: "Pflichtangaben sind Name, E-Mail-Adresse, Telefonnummer und Partnertyp. Freiwillig sind Region, Unternehmen, Website oder Profil und Nachricht. Wir speichern außerdem Zeitpunkt und Version Ihrer Bestätigung. Zur Erkennung doppelter Bewerbungen speichern wir Hashwerte Ihrer E-Mail-Adresse und Telefonnummer.",
  },
  {
    title: "Ablauf",
    text: "Ihre Bewerbung wird im Kundenverwaltungssystem (CRM) gespeichert. Nur berechtigte Administratorinnen und Administratoren sehen sie. Menschen entscheiden; es gibt keine automatisierte Entscheidung. Aus dem Absenden folgt kein Anspruch auf Zulassung. Bei Zulassung erhalten Sie eine Einladungs-E-Mail und ein Konto im Partnerportal. Wenn Sie über eine Partnerin oder einen Partner kommen, speichern wir das; diese Person erfährt nichts über Ihre Bewerbung. Vereinbarungen und Zahlungen regeln wir direkt mit Ihnen.",
  },
  {
    title: "Speicherdauer",
    text: "Abgelehnte oder zurückgezogene Bewerbungen anonymisieren wir sechs Monate nach der Entscheidung beziehungsweise nach dem Widerruf.",
  },
  {
    title: "Sicherheitsprüfung und Missbrauchsschutz",
    text: "Wir nutzen Cloudflare Turnstile gegen automatisierte Eingaben. Ihr Browser kommuniziert dabei direkt mit Cloudflare. Zum Schutz vor Missbrauch speichern wir einen Hashwert Ihrer IP-Adresse; dafür besteht derzeit keine automatische Löschfrist. Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO (berechtigtes Interesse am Schutz des Formulars vor Missbrauch).",
  },
  {
    title: "Ihre Rechte",
    text: "Sie können Auskunft, Berichtigung und Löschung verlangen: kontakt@fertig-haus.net. Sie können sich bei einer Datenschutz-Aufsichtsbehörde beschweren.",
  },
];

export default function PartnerApplicationNoticePage() {
  return (
    <Section>
      <div className="flex max-w-3xl flex-col gap-8">
        <SectionHeading level="h1" title="Datenschutzhinweis zur Partnerbewerbung" />
        {paragraphs.map((item) => (
          <section key={item.title} className="flex flex-col gap-2">
            <h2 className="font-semibold text-lg text-charcoal-900">{item.title}</h2>
            <p className="text-sm leading-relaxed text-charcoal-700">{item.text}</p>
          </section>
        ))}
      </div>
    </Section>
  );
}
