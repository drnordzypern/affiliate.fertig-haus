import { afterEach, beforeEach, expect, test, vi } from "vitest";
import { cleanup, configure, render, screen } from "@testing-library/react";
import ApplyPage from "@/app/apply/page";
import ReferredApplyPage from "@/app/apply/[code]/page";
import ReferralPage from "@/app/r/[code]/page";

vi.mock("next/script", () => ({ default: () => null }));

// The whole suite runs in parallel; keep async queries patient so load never causes a false failure.
configure({ asyncUtilTimeout: 5_000 });

const CODE = "FH-recruit_referral-code";
let fetchMock: ReturnType<typeof vi.fn>;

beforeEach(() => {
  fetchMock = vi.fn().mockResolvedValue({ ok: false, status: 404, json: async () => ({ status: "UNAVAILABLE" }) });
  vi.stubGlobal("fetch", fetchMock);
});
afterEach(() => {
  cleanup();
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
});

test("with the gates unset the two pages render one heading each and an honest notice, with no request", async () => {
  render(await ApplyPage({ searchParams: Promise.resolve({}) }));
  expect(screen.getByRole("heading", { level: 1, name: "Bewerbung als Partner" })).toBeTruthy();
  cleanup();
  render(await ReferralPage({ params: Promise.resolve({ code: CODE }), searchParams: Promise.resolve({}) }));
  expect(screen.getByRole("heading", { level: 1, name: "Weiterleitung zu fertig-haus.net" })).toBeTruthy();
  expect(screen.getByText("Diese Seite ist derzeit nicht verfügbar.")).toBeTruthy();
  expect(fetchMock).not.toHaveBeenCalled();
});

test("a retired individual recruitment link redirects to the shared /apply form and sends no request", async () => {
  for (let i = 0; i < 2; i += 1) {
    await expect(
      ReferredApplyPage({ params: Promise.resolve({ code: CODE }) }),
    ).rejects.toMatchObject({ digest: expect.stringContaining("/apply;") });
  }
  expect(fetchMock).not.toHaveBeenCalled();
});

test("the old customer form flag no longer opens anything on /r: no form, no product list, no browser request", async () => {
  vi.stubEnv("AFFILIATE_CUSTOMER_REFERRALS_ENABLED", "true");
  const { container } = render(
    await ReferralPage({
      params: Promise.resolve({ code: CODE }),
      searchParams: Promise.resolve({ qr: "fhqr_public_asset", v: "1", utm_source: "newsletter", utm_medium: "email" }),
    }),
  );
  expect(screen.getByText("Diese Seite ist derzeit nicht verfügbar.")).toBeTruthy();
  expect(container.querySelector("form, input, select, button")).toBeNull();
  expect(fetchMock).not.toHaveBeenCalled();
});
