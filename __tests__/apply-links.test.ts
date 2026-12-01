import { readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";
import { expect, test } from "vitest";
import nextConfig from "@/next.config";
import { primaryNavLinks } from "@/lib/navigation";

const sources = (dir: string): string[] =>
  readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    return statSync(path).isDirectory() ? sources(path) : /\.tsx?$/.test(name) ? [path] : [];
  });

test("the old application URL redirects to the working form", async () => {
  await expect(nextConfig.redirects!()).resolves.toContainEqual({ source: "/partner-werden", destination: "/apply", permanent: false });
});

test("no page or component links to the old URL, and the navigation points to /apply", () => {
  expect(primaryNavLinks.find((link) => link.label === "Partner werden")?.href).toBe("/apply");
  for (const file of ["app", "components", "lib"].flatMap(sources)) expect(readFileSync(file, "utf8"), file).not.toContain("/partner-werden");
});

test("the home page no longer says the application is inactive", () => {
  const home = readFileSync("app/page.tsx", "utf8").replace(/\s+/g, " ");
  expect(home).not.toContain("Bewerbungsstrecke ist derzeit nicht aktiv");
  expect(home).toContain("Wir prüfen Ihre Bewerbung und melden uns per E-Mail.");
});
