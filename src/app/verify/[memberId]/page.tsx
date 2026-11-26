import VerificationClient from "./VerificationClient";
import { isMalformedSlug } from "@/lib/slugValidation";
import { notFound } from "next/navigation";

export const revalidate = false; // Pure static SSG (zero ISR writes)
export const dynamicParams = true; // Must stay true — verification is fully client-side, any memberId must render the shell page

export function generateStaticParams() {
  return [];
}

interface PageProps {
  params: Promise<{ memberId: string }>;
}

export default async function VerificationPage({ params }: PageProps) {
  const { memberId } = await params;

  // Fast-drop scanner probes and garbage slugs before any rendering or ISR write
  if (isMalformedSlug(memberId) || memberId.length > 30) {
    notFound();
  }

  return <VerificationClient />;
}
