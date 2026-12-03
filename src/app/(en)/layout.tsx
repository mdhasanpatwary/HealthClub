import { Noto_Sans_Bengali } from "next/font/google";
import "../globals.css";
import { AppRootShell } from "@/components/layout/AppRootShell";
import { ROOT_VIEWPORT, buildRootMetadata } from "@/lib/seo/rootLayoutConfig";

const notoSansBengali = Noto_Sans_Bengali({
  variable: "--font-noto-sans-bengali",
  subsets: ["latin", "bengali"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
  preload: true,
});

export const viewport = ROOT_VIEWPORT;
export const metadata = buildRootMetadata("en");

export default function EnRootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <AppRootShell
      locale="en"
      fontClassName={notoSansBengali.variable}
    >
      {children}
    </AppRootShell>
  );
}
