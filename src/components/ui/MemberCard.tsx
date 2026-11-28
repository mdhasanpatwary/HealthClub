"use client";

import { forwardRef } from "react";
import Image from "next/image";
import { Member } from "@/services/db";
import { Star, ShieldCheck, User } from "lucide-react";
import { SITE_URL } from "@/lib/siteConfig";
import { trackEvent } from "@/lib/analytics";

interface MemberCardProps {
  member: Member;
  priority?: boolean;
}

const MemberCard = forwardRef<HTMLDivElement, MemberCardProps>(function MemberCard(
  { member, priority = false },
  ref
) {
  // Determine card tier badge & accent styling
  let badgeText = "Free Member";
  let badgeIcon = <Star className="h-3.5 w-3.5 fill-emerald-400 text-emerald-400 shrink-0 print:h-[2.5mm] print:w-[2.5mm]" />;
  let badgeBg = "bg-emerald-500/20 text-emerald-300 border border-emerald-400/40 shadow-sm";
  let borderAccent = "border-emerald-500/30";

  if (member.tier === "premium") {
    badgeText = "Premium Member";
    badgeIcon = <ShieldCheck className="h-3.5 w-3.5 text-amber-400 shrink-0 print:h-[2.5mm] print:w-[2.5mm]" />;
    badgeBg = "bg-amber-500/20 text-amber-300 border border-amber-400/40 shadow-sm";
    borderAccent = "border-amber-400/30";
  }

  // Use stored QR code URL from DB if available (sanitizes legacy external api.qrserver.com URLs).
  const appBaseUrl = SITE_URL;
  const verificationUrl = `${appBaseUrl}/verify/${member.id}`;
  const storedQr =
    member.qrCodeUrl && !member.qrCodeUrl.includes("api.qrserver.com") ? member.qrCodeUrl : null;
  const qrCodeSrc =
    storedQr ||
    `/api/qr?size=150x150&data=${encodeURIComponent(verificationUrl)}&color=0f172a&bgcolor=ffffff`;

  const isFreeTier = member.tier?.toLowerCase() !== "premium";
  const expiryDate = new Date(member.expiryDate);
  expiryDate.setHours(23, 59, 59, 999);
  const isExpired = !isFreeTier && expiryDate < new Date();

  return (
    <div
      ref={ref}
      lang="en"
      translate="no"
      data-member-card="true"
      className={`notranslate relative w-full max-w-md mx-auto rounded-2xl p-3.5 sm:p-5 overflow-hidden shadow-2xl flex flex-col justify-between min-h-[200px] sm:min-h-[220px] bg-slate-950 text-white border ${borderAccent} print:w-[85.60mm] print:h-[53.98mm] print:min-h-[53.98mm] print:max-h-[53.98mm] print:max-w-[85.60mm] print:min-w-[85.60mm] print:rounded-[3.18mm] print:p-[3.2mm] print:m-0 print:border-none print:shadow-none print:box-border print:overflow-hidden`}
      style={{
        fontFamily: "var(--font-sans), ui-sans-serif, system-ui, sans-serif",
        backgroundColor: "#020617",
      }}
    >
      {/* Custom Generated Background Texture — uses next/image with unoptimized for instant CDN hit & sync decoding for zero LCP render delay */}
      <Image
        src="/images/member-card-bg.webp"
        alt="Health Club Membership Card Background"
        fill
        unoptimized
        sizes="(max-width: 640px) 100vw, 448px"
        className="object-cover opacity-60 sm:mix-blend-screen pointer-events-none rounded-2xl print:rounded-[3.18mm] print:opacity-80"
        priority={priority}
        fetchPriority={priority ? "high" : "auto"}
        loading={priority ? "eager" : "lazy"}
        decoding={priority ? "sync" : "async"}
      />

      {/* Radial ambient glow & glass overlay — uses lightweight radial gradients on mobile, sm:blur-3xl for desktop compositing */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-950/85 via-slate-900/60 to-emerald-950/80 pointer-events-none" />
      <div className="absolute -right-10 -top-10 w-36 h-36 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-emerald-500/20 via-emerald-500/5 to-transparent sm:bg-emerald-500/15 sm:blur-3xl rounded-full pointer-events-none print:opacity-50" />
      <div className="absolute -left-10 -bottom-10 w-36 h-36 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-blue-600/20 via-blue-600/5 to-transparent sm:bg-blue-600/15 sm:blur-3xl rounded-full pointer-events-none print:opacity-50" />

      {/* Shimmer overlay effect - hidden in print */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden rounded-2xl print:hidden" aria-hidden="true">
        <div className="absolute inset-y-0 -left-full w-1/2 bg-gradient-to-r from-transparent via-white/10 to-transparent animate-shimmer" />
      </div>

      {/* Header section with branded 3D logo badge */}
      <div className="relative flex justify-between items-center z-10 gap-1.5 sm:gap-2 print:gap-1">
        <div className="flex items-center space-x-2 sm:space-x-2.5 min-w-0 print:space-x-1.5">
          {/* Branded Logo Emblem */}
          <Image
            src="/images/member-card-logo.webp"
            alt="Health Club Logo Emblem"
            width={40}
            height={40}
            sizes="40px"
            className="h-8 w-8 sm:h-10 sm:w-10 object-contain drop-shadow-[0_2px_8px_rgba(34,197,94,0.4)] shrink-0 print:h-[7.5mm] print:w-[7.5mm] print:drop-shadow-none"
          />
          <div className="min-w-0">
            <div className="font-heading text-sm sm:text-lg font-bold tracking-tight text-white flex items-center gap-1 leading-tight print:text-[9pt] print:leading-none">
              <span>Health</span>
              <span className="text-emerald-400">Club</span>
            </div>
            <p className="text-[7.5px] sm:text-[9px] text-emerald-200/70 tracking-widest uppercase font-mono mt-0.5 print:text-[4.8pt] print:mt-0 print:tracking-wider">
              Digital Healthcare Card
            </p>
          </div>
        </div>

        {/* Tier Badge */}
        <div
          className={`flex items-center gap-1 sm:gap-1.5 px-2 sm:px-3 py-1 rounded-full text-[9px] sm:text-xs font-bold shrink-0 ${badgeBg} sm:backdrop-blur-md print:px-[1.8mm] print:py-[0.6mm] print:text-[5.5pt] print:border`}
        >
          {badgeIcon}
          <span className="whitespace-nowrap">{badgeText}</span>
        </div>
      </div>

      {/* Card body */}
      <div className="relative flex items-center mt-3.5 sm:mt-5 z-10 gap-2 sm:gap-3 print:mt-[1.8mm] print:gap-[2mm]">
        {/* Profile Picture */}
        <div className="h-12 w-12 sm:h-16 sm:w-16 rounded-xl border border-emerald-400/30 bg-slate-900/80 overflow-hidden flex items-center justify-center shrink-0 shadow-lg relative print:h-[13mm] print:w-[13mm] print:rounded-[1.8mm] print:shadow-none print:border-emerald-400/50">
          {member.profilePictureUrl ? (
            <Image
              src={member.profilePictureUrl}
              alt={`${member.name} Profile Picture`}
              width={64}
              height={64}
              sizes="(max-width: 640px) 48px, 64px"
              className="h-full w-full object-cover object-left-top"
              unoptimized
            />
          ) : (
            <div className="h-full w-full bg-gradient-to-br from-emerald-500/20 to-slate-800 flex items-center justify-center">
              <User className="h-5 w-5 sm:h-7 sm:w-7 text-emerald-300 print:h-[5mm] print:w-[5mm]" />
            </div>
          )}
        </div>

        {/* Member Info */}
        <div className="flex-1 min-w-0 space-y-1 sm:space-y-1.5 print:space-y-[0.6mm]">
          <div>
            <p className="text-[7.5px] sm:text-[9px] text-slate-400 uppercase tracking-widest font-mono print:text-[4.5pt] print:leading-none">
              Member Name
            </p>
            <p className="text-xs sm:text-sm font-bold tracking-wide mt-0.5 font-heading text-white truncate drop-shadow-sm print:text-[7.5pt] print:mt-0 print:leading-tight">
              {member.name}
            </p>
          </div>

          <div className="flex gap-2 sm:gap-3 print:gap-[2mm]">
            <div className="min-w-0">
              <p className="text-[7px] sm:text-[8px] text-slate-400 uppercase tracking-widest font-mono print:text-[4.2pt] print:leading-none">
                Member ID
              </p>
              <p className="text-[9px] sm:text-[11px] font-semibold font-mono text-emerald-400 truncate print:text-[6.5pt] print:leading-none">
                {member.id}
              </p>
            </div>
            <div className="shrink-0">
              <p className="text-[7px] sm:text-[8px] text-slate-400 uppercase tracking-widest font-mono print:text-[4.2pt] print:leading-none">
                Status
              </p>
              {isExpired ? (
                <p className="text-[9px] sm:text-[11px] font-bold text-rose-400 flex items-center gap-1 print:text-[6.5pt] print:leading-none">
                  <span className="h-1.5 w-1.5 rounded-full bg-rose-500 animate-pulse shrink-0 print:h-[1.2mm] print:w-[1.2mm]" />
                  EXPIRED
                </p>
              ) : (
                <p className="text-[9px] sm:text-[11px] font-bold text-emerald-400 flex items-center gap-1 print:text-[6.5pt] print:leading-none">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse shrink-0 print:h-[1.2mm] print:w-[1.2mm]" />
                  {member.status.toUpperCase()}
                </p>
              )}
            </div>
          </div>
        </div>

        {/* QR Code Container */}
        <div
          onClick={() => {
            trackEvent("member_qr_view", {
              source: "card_click",
              tier: member?.tier || "free",
            });
          }}
          className="relative flex flex-col items-center gap-0.5 sm:gap-1 bg-white p-1 sm:p-1.5 rounded-xl border border-emerald-400/20 shadow-xl shrink-0 overflow-hidden print:p-[1mm] print:rounded-[1.8mm] print:shadow-none print:border-none cursor-pointer"
        >
          <Image
            src={qrCodeSrc}
            alt={`Health Club Membership QR Code for ${member.name} (${member.id})`}
            width={72}
            height={72}
            className={`w-[52px] h-[52px] sm:w-[70px] sm:h-[70px] select-none rounded-sm transition-all duration-300 print:w-[11.5mm] print:h-[11.5mm] ${
              isExpired ? "blur-md select-none pointer-events-none opacity-40" : ""
            }`}
            priority={priority}
            unoptimized
          />
          <span
            className={`text-[6px] sm:text-[7px] font-bold font-mono tracking-widest uppercase print:text-[4pt] print:leading-none ${
              isExpired ? "text-rose-600" : "text-slate-700"
            }`}
          >
            {isExpired ? "EXPIRED" : "SCAN ME"}
          </span>
        </div>
      </div>

      {/* Footer section with dates */}
      <div className="relative flex justify-between border-t border-white/10 pt-2 sm:pt-3 text-[8.5px] sm:text-[10px] text-slate-400 z-10 font-mono mt-2.5 sm:mt-4 gap-2 print:mt-auto print:pt-[1.2mm] print:text-[5.5pt] print:leading-none print:border-white/20">
        <div className="min-w-0">
          <span className="text-slate-400">JOINED: </span>
          <span className="text-emerald-300 font-semibold">{member.joinedDate}</span>
        </div>
        <div className="shrink-0">
          <span className="text-slate-400">VALID THRU: </span>
          <span className="text-emerald-300 font-semibold">{member.expiryDate}</span>
        </div>
      </div>
    </div>
  );
});

export default MemberCard;
