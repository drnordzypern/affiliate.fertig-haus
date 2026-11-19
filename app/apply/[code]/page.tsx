import type { Metadata } from "next";
import { redirect } from "next/navigation";

export const metadata: Metadata = {
  title: "Partnerbewerbung",
  robots: { index: false, follow: false },
};

/**
 * Retired: individual partner recruitment links (/apply/<code>[?qr=..&v=..]).
 * There is one shared recruitment entry, /apply, with no referring partner.
 * A link or QR generated earlier lands on that form; the code and the QR pair
 * are discarded here and never sent to SalesChain. Existing application
 * records are not touched.
 */
export default async function RetiredIndividualRecruitmentPage({
  params,
}: {
  params: Promise<{ code: string }>;
}): Promise<never> {
  await params;
  redirect("/apply");
}
