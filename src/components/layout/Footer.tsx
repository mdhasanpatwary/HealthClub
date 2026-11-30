import Link from "next/link";
import Image from "next/image";
import { Phone, Mail, MapPin } from "lucide-react";
import { getCachedContactSettings } from "@/app/actions/systemSettingsActions";
import { toBanglaNums } from "@/lib/utils";
import {
  FacebookIcon,
  WhatsAppIcon,
  YouTubeIcon,
  InstagramIcon,
  XIcon,
  LinkedInIcon,
} from "@/components/ui/SocialBrandIcons";
import { getWhatsAppUniversalUrl } from "@/lib/whatsapp";

function formatSocialUrl(url?: string): string {
  if (!url || !url.trim()) return "";
  const trimmed = url.trim();
  if (trimmed.startsWith("http://") || trimmed.startsWith("https://")) {
    return trimmed;
  }
  return `https://${trimmed}`;
}

interface FooterLinkItem {
  href: string;
  label: string;
}

interface FooterCategory {
  title: string;
  links: FooterLinkItem[];
}

const FOOTER_CATEGORIES: FooterCategory[] = [
  {
    title: "চিকিৎসা ও ডাক্তার সেবা",
    links: [
      { href: "/consultants", label: "ডাক্তার ও কনসালট্যান্টস" },
      { href: "/appointment", label: "ডাক্তার সিরিয়াল ও বুকিং" },
      { href: "/probashi", label: "প্রবাসী হেলথ কেয়ার ডেস্ক" },
      { href: "/symptoms", label: "লক্ষণ দেখে ডাক্তার" },
      { href: "/tests", label: "ডায়াগনস্টিক টেস্ট ও প্রস্তুতি" },
      { href: "/consultants/department/dental", label: "ডেন্টাল ও দাঁতের সেবা" },
      { href: "/partner-hospitals", label: "পার্টনার হাসপাতাল" },
    ],
  },
  {
    title: "জরুরি সেবা ও সহায়তা",
    links: [
      { href: "/emergency", label: "জরুরি সেবা ডিরেক্টরি" },
      { href: "/emergency/blood-donors", label: "রক্তদাতা ডিরেক্টরি (Blood Donors)" },
      { href: "/emergency/ambulances", label: "২৪/৭ অ্যাম্বুলেন্স সেবা" },
      { href: "/emergency/first-aid", label: "জরুরি প্রাথমিক চিকিৎসা" },
      { href: "/emergency/hotlines", label: "জরুরি মেডিকেল হটলাইন" },
      { href: "/emergency/blood-donors/register", label: "রক্তদাতা হতে যুক্ত হোন" },
    ],
  },
  {
    title: "স্বাস্থ্য তথ্য ও টুলস",
    links: [
      { href: "/blog", label: "স্বাস্থ্য ব্লগ ও গাইড" },
      { href: "/health-tips", label: "স্বাস্থ্য টিপস" },
      { href: "/medicines", label: "ওষুধ নির্দেশিকা" },
      { href: "/health-tools", label: "হেলথ ক্যালকুলেটর" },
      { href: "/shop", label: "প্রোডাক্ট শপ" },
    ],
  },
  {
    title: "প্ল্যাটফর্ম ও মেম্বারশিপ",
    links: [
      { href: "/membership", label: "মেম্বারশিপ প্ল্যান" },
      { href: "/become-partner", label: "পার্টনার হোন" },
      { href: "/login/partner", label: "পার্টনার লগইন" },
      { href: "/doctor-registration", label: "ডাক্তার রেজিস্ট্রেশন" },
      { href: "/about-us", label: "আমাদের সম্পর্কে" },
      { href: "/contact", label: "যোগাযোগ" },
    ],
  },
];

export default async function Footer() {
  const contact = await getCachedContactSettings();

  const rawHotline = contact.hotline.replace(/[^0-9]/g, "");
  const normalizedHotline = rawHotline.replace(/^(880|88|0)/, "");
  const hotlineTel = `+880${normalizedHotline}`;
  const hotlineDisplay = toBanglaNums(`+880 ${normalizedHotline}`);

  const rawWhatsapp = contact.whatsapp.replace(/[^0-9]/g, "");
  const normalizedWhatsapp = rawWhatsapp.replace(/^(880|88|0)/, "");
  const whatsappUrl = normalizedWhatsapp ? getWhatsAppUniversalUrl(normalizedWhatsapp) : "";

  const socialLinks = [
    {
      key: "facebook",
      url: formatSocialUrl(contact.facebookUrl),
      label: "Facebook",
      icon: FacebookIcon,
      hoverClass: "hover:bg-blue-600/20 hover:border-blue-600/30 hover:text-white",
    },
    {
      key: "whatsapp",
      url: whatsappUrl,
      label: "WhatsApp",
      icon: WhatsAppIcon,
      hoverClass: "hover:bg-emerald-500/20 hover:border-emerald-500/30 hover:text-white",
    },
    {
      key: "youtube",
      url: formatSocialUrl(contact.youtubeUrl),
      label: "YouTube",
      icon: YouTubeIcon,
      hoverClass: "hover:bg-red-500/20 hover:border-red-500/30 hover:text-white",
    },
    {
      key: "instagram",
      url: formatSocialUrl(contact.instagramUrl),
      label: "Instagram",
      icon: InstagramIcon,
      hoverClass: "hover:bg-pink-500/20 hover:border-pink-500/30 hover:text-white",
    },
    {
      key: "x",
      url: formatSocialUrl(contact.xUrl),
      label: "X (Twitter)",
      icon: XIcon,
      hoverClass: "hover:bg-slate-700/50 hover:border-slate-500/50 hover:text-white",
    },
    {
      key: "linkedin",
      url: formatSocialUrl(contact.linkedinUrl),
      label: "LinkedIn",
      icon: LinkedInIcon,
      hoverClass: "hover:bg-blue-700/20 hover:border-blue-700/30 hover:text-white",
    },
  ].filter((item) => Boolean(item.url));

  return (
    <footer
      className="relative bg-gradient-to-b from-slate-950 to-[#030712] text-slate-400 border-t border-slate-800/60 overflow-hidden pb-[calc(5rem+var(--safe-area-bottom,env(safe-area-inset-bottom,0px)))] min-[992px]:pb-0"
    >
      {/* Decorative top glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-2/3 h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1/3 h-6 bg-primary/5 blur-2xl" />

      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16 relative">
        {/* Top Bar: Brand, Quick Contact & Socials */}
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8 pb-12 sm:pb-20 lg:pb-20 border-b border-slate-800/80">
          <div className="space-y-3 max-w-xl">
            <Link href="/" prefetch={false} className="flex items-center space-x-2.5 group">
              <Image
                src="/images/member-card-logo.webp"
                alt="Health Club Logo"
                width={36}
                height={36}
                sizes="36px"
                quality={60}
                loading="lazy"
                className="h-8 w-8 sm:h-9 sm:w-9 object-contain drop-shadow-[0_2px_8px_rgba(34,197,94,0.3)] transition-transform duration-300 group-hover:scale-110 shrink-0"
              />
              <span className="font-heading text-xl font-bold tracking-tight text-white">
                হেলথ{" "}
                <span className="gradient-text">ক্লাব</span>
              </span>
            </Link>
            <p className="text-sm text-slate-400 leading-relaxed">
              স্বাস্থ্য সেবা হোক সহজ ও সাশ্রয়ী। হেলথ ক্লাব মেম্বারশিপের সাথে পান নির্ধারিত পার্টনার হাসপাতালে বিশেষ সুবিধা ও ডিসকাউন্ট।
            </p>
          </div>

          <div className="flex flex-col sm:flex-row flex-wrap items-start sm:items-center gap-4 lg:gap-6">
            {/* Contact Pills */}
            <div className="flex flex-wrap items-center gap-3 text-xs">
              <address className="not-italic inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-800 text-slate-300">
                <MapPin className="h-3.5 w-3.5 text-primary shrink-0" aria-hidden="true" />
                <span>মিজান রোড, ফেনী সদর, ফেনী - ৩৯০০</span>
              </address>
              <a
                href={`tel:${hotlineTel}`}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-800 text-slate-300 hover:text-white hover:border-primary/50 transition-colors font-medium"
              >
                <Phone className="h-3.5 w-3.5 text-primary shrink-0" aria-hidden="true" />
                <span>{hotlineDisplay}</span>
              </a>
              <a
                href={`mailto:${contact.email}`}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-800 text-slate-300 hover:text-white hover:border-primary/50 transition-colors"
              >
                <Mail className="h-3.5 w-3.5 text-primary shrink-0" aria-hidden="true" />
                <span>{contact.email}</span>
              </a>
            </div>

            {/* Social Icons */}
            {socialLinks.length > 0 && (
              <div className="flex items-center gap-2">
                {socialLinks.map(({ key, url, label, icon: Icon, hoverClass }) => (
                  <a
                    key={key}
                    href={url}
                    target="_blank"
                    rel="noreferrer"
                    className={`h-8 w-8 flex items-center justify-center rounded-lg bg-slate-900 border border-slate-800 text-slate-400 transition-all duration-200 ${hoverClass}`}
                    aria-label={label}
                  >
                    <Icon className="h-3.5 w-3.5 fill-current" />
                  </a>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Full Width 4-Column Links Section */}
        <div className="w-full grid grid-cols-2 md:grid-cols-4 gap-8 lg:gap-12 py-12 sm:py-16">
          {FOOTER_CATEGORIES.map((category) => (
            <div key={category.title} className="space-y-4">
              <h2 className="text-xs font-semibold text-white/90 tracking-wider uppercase">
                {category.title}
              </h2>
              <ul role="list" className="space-y-3">
                {category.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      prefetch={false}
                      className="text-sm text-slate-400 hover:text-white transition-colors duration-200 flex items-center gap-2 group"
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-primary/60 group-hover:bg-primary group-hover:scale-125 transition-all duration-200 shrink-0" />
                      <span className="leading-snug">{link.label}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Bar: Copyright & Legal */}
        <div className="border-t border-slate-800/80 pt-6 flex flex-col sm:flex-row justify-between items-center gap-3">
          <p className="text-xs text-slate-400">
            &copy; {new Date().getFullYear()} হেলথ ক্লাব। সর্বস্বত্ব সংরক্ষিত।
          </p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-slate-400">
            <Link href="/editorial-policy" prefetch={false} className="hover:text-white transition-colors">
              এডিটোরিয়াল নীতিমালা
            </Link>
            <Link href="/privacy-policy" prefetch={false} className="hover:text-white transition-colors">
              গোপনীয়তা নীতি
            </Link>
            <Link href="/terms-conditions" prefetch={false} className="hover:text-white transition-colors">
              শর্তাবলী ও নিয়ম
            </Link>
          </div>
        </div>

      </div>
    </footer>
  );
}
