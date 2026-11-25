import VerificationClient from "./VerificationClient";

export const revalidate = false; // Pure static SSG (zero ISR writes)
export const dynamicParams = true; // Allow newly registered member cards to verify immediately

export function generateStaticParams() {
  return [];
}

export default function VerificationPage() {
  return <VerificationClient />;
}
