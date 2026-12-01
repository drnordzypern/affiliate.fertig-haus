import { render, screen } from "@testing-library/react";
import { describe, expect, test } from "vitest";
import PartnerApplicationNoticePage from "@/app/datenschutz-partnerbewerbung/page";

describe("partner application notice page", () => {
  test("names the agreed controller and legal basis, the six-month retention and the separate abuse-protection basis, and claims nothing else", () => {
    const { container } = render(<PartnerApplicationNoticePage />);
    const text = container.textContent ?? "";
    expect(screen.getByRole("heading", { level: 1, name: "Datenschutzhinweis zur Partnerbewerbung" })).toBeTruthy();
    expect(text).toContain("Deutschen Neubau & Fertighaus GmbH");
    expect(text).toContain("kontakt@fertig-haus.net");
    expect(text).toContain("Wir verarbeiten Ihre Angaben, um Ihre Partnerbewerbung zu prüfen und Sie dazu zu kontaktieren. Rechtsgrundlage ist Art. 6 Abs. 1 lit. b DSGVO (vorvertragliche Maßnahmen auf Ihre Anfrage).");
    expect(text).toContain("sechs Monate nach der Entscheidung");
    expect(text).toContain("derzeit keine automatische Löschfrist");
    expect(text).toMatch(/Art\. 6 Abs\. 1 lit\. f DSGVO/);
    for (const unsupported of [/Ltd|AG/, /Königsallee|Manchester/, /Datenschutzbeauftragte/, /24 Stunden/i, /fertig-haus\.net\/datenschutz/, /Provision|Vergütung pro/i]) {
      expect(text).not.toMatch(unsupported);
    }
  });
});
