import { afterEach, expect, test } from "vitest";
import { cleanup, render } from "@testing-library/react";
import SoFunktioniertEsPage from "@/app/so-funktioniert-es/page";

afterEach(() => cleanup());

test("describes the working steps without calling them planned or inactive", () => {
  const { container } = render(<SoFunktioniertEsPage />);
  const text = container.textContent ?? "";
  for (const step of ["Bewerbung", "Prüfung", "Einladung", "Empfehlung", "Status Ihrer Empfehlungen", "Vereinbarung und Provisionen"])
    expect([...container.querySelectorAll("h3")].map((h) => h.textContent)).toContain(step);
  expect(text).not.toMatch(/Geplant|nicht funktionsfähig|nicht aktiv|künftig/);
  expect(container.querySelector('a[href="/apply"]')).not.toBeNull();
});

test("promises neither admission, immediate access nor a commission", () => {
  const text = render(<SoFunktioniertEsPage />).container.textContent ?? "";
  expect(text).toContain("Eine Aufnahme ist nicht zugesichert.");
  expect(text).toContain("Eine Provision ist nicht garantiert");
  expect(text).not.toMatch(/sofort|garantierte Provision|automatisch freigeschaltet/i);
});
