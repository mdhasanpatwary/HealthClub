# Google Tag (gtag.js / GTM) in Next.js — Critical Detection Rule

## Problem

Google's tag verification tool ("Your Google tag wasn't detected on your website") scans the **initial server-rendered HTML `<head>`** for the gtag.js / GTM script. It does NOT execute JavaScript — it only parses the raw HTML response.

Next.js `<Script>` with `strategy="afterInteractive"` (the **default**) injects scripts **client-side via JavaScript after hydration**. These scripts **never appear** in the server-rendered HTML `<head>` that Google's tag checker, crawlers, and verification tools inspect. This causes Google to report the tag as "not detected" even though it loads and works for real users.

## Mandatory Fix

When implementing Google Tag (gtag.js) or Google Tag Manager (GTM) in any Next.js App Router project:

1. **MUST use `strategy="beforeInteractive"`** — This is the ONLY strategy that injects scripts into the `<head>` of the server-rendered HTML document, regardless of where the `<Script>` component is placed in the JSX tree.

2. **MUST place the `<Script>` components inside the root layout** (`app/layout.tsx`) — `beforeInteractive` scripts are required to be in the root layout per Next.js docs.

3. **Place between `<html>` and `<body>`** for semantic clarity (they'll be injected into `<head>` regardless).

## Correct Implementation

```tsx
// app/layout.tsx
import Script from "next/script";

export default function RootLayout({ children }) {
  return (
    <html lang="bn">
      {/* Google Tag — beforeInteractive injects into <head> for tag detection */}
      <Script
        src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX"
        strategy="beforeInteractive"
      />
      <Script
        id="google-tag-init"
        strategy="beforeInteractive"
        dangerouslySetInnerHTML={{
          __html: `
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-XXXXXXXXXX');
          `,
        }}
      />
      <body>{children}</body>
    </html>
  );
}
```

## Common Mistake (DO NOT DO THIS)

```tsx
// ❌ WRONG — afterInteractive does NOT appear in server-rendered HTML <head>
<Script
  src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX"
  strategy="afterInteractive"  // Google's verifier will NOT detect this
/>
```

## Why This Matters

- Google Tag Assistant, Google Ads tag verification, and Google Analytics setup verification all check the **raw HTML source** — not the DOM after JavaScript execution.
- `strategy="beforeInteractive"` is explicitly documented by Next.js: *"Scripts with `beforeInteractive` will always be injected inside the `head` of the HTML document regardless of where it's placed in the component."*
- Using `afterInteractive` causes the tag to work functionally for real users (it loads after hydration), but fails all automated tag detection checks from Google.
