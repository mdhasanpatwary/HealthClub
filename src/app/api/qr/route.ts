import { NextRequest, NextResponse } from "next/server";
import QRCode from "qrcode";

export const runtime = "nodejs";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const data = searchParams.get("data");
  const size = searchParams.get("size") || "150x150";
  const color = searchParams.get("color") || "0f172a";
  const bgcolor = searchParams.get("bgcolor") || "ffffff";

  if (!data) {
    return new NextResponse("Missing data parameter", { status: 400 });
  }

  // Enforce reasonable length limit (max 512 chars) to prevent QR code generation CPU exhaustion
  if (data.length > 512) {
    return new NextResponse("Data parameter too long (max 512 characters)", { status: 413 });
  }

  // Sanitize size and color to prevent abuse
  const safeSize = /^\d{2,3}x\d{2,3}$/.test(size) ? size : "150x150";
  const safeColor = /^[0-9a-fA-F]{3,8}$/.test(color) ? color : "0f172a";
  const safeBgcolor = /^[0-9a-fA-F]{3,8}$/.test(bgcolor) ? bgcolor : "ffffff";

  try {
    const width = parseInt(safeSize.split("x")[0], 10) || 150;
    const buffer = await QRCode.toBuffer(data, {
      type: "png",
      width,
      margin: 1,
      color: {
        dark: `#${safeColor}`,
        light: `#${safeBgcolor}`,
      },
      errorCorrectionLevel: "M",
    });

    return new NextResponse(new Uint8Array(buffer), {
      status: 200,
      headers: {
        "Content-Type": "image/png",
        "Cache-Control": "public, max-age=31536000, s-maxage=31536000, stale-while-revalidate=86400, immutable",
        "Vercel-CDN-Cache-Control": "public, max-age=31536000, immutable",
        "CDN-Cache-Control": "public, max-age=31536000, immutable",
        "Cloudflare-CDN-Cache-Control": "public, max-age=31536000, immutable",
      },
    });
  } catch {
    return new NextResponse("Error generating QR code", { status: 500 });
  }
}
