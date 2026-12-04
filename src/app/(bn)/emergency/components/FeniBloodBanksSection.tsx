import Link from "next/link";
import { PhoneCall, Building2, Droplets, MapPin, Clock } from "lucide-react";

interface BloodBankItem {
  nameBn: string;
  nameEn: string;
  typeBn: string;
  typeEn: string;
  addressBn: string;
  addressEn: string;
  phone: string;
  displayPhone: string;
  altPhone?: string;
  is24x7: boolean;
  servicesBn: string[];
  servicesEn: string[];
}

const FENI_BLOOD_BANKS: BloodBankItem[] = [
  {
    nameBn: "বাংলাদেশ রেড ক্রিসেন্ট সোসাইটি রক্ত কেন্দ্র (ফেনী ইউনিট)",
    nameEn: "Bangladesh Red Crescent Society Blood Center (Feni Unit)",
    typeBn: "অফিসিয়াল ব্লাড ব্যাংক ও স্ক্রিনিং ল্যাব",
    typeEn: "Official Blood Bank & Screening Lab",
    addressBn: "হাসপাতাল রোড (সদর হাসপাতালের বিপরীতে), ফেনী সদর",
    addressEn: "Hospital Road (Opposite Sadar Hospital), Feni Sadar",
    phone: "01819887766",
    displayPhone: "০১৮১৯-৮৮৭৭৬৬",
    altPhone: "0331-74120",
    is24x7: true,
    servicesBn: [
      "বাধ্যতামূলক ৫টি TTI স্ক্রিনিং (HIV, HBV, HCV, VDRL, Malaria)",
      "সার্বক্ষণিক ২°-৬° সেলসিয়াস কোল্ড চেইন ব্লাড ব্যাংক রেফ্রিজারেশন",
      "মেজর ও মাইনর ল্যাব ক্রস-ম্যাচিং এবং নিরাপদ রক্ত সংরক্ষণ",
    ],
    servicesEn: [
      "Mandatory 5-point TTI screening (HIV, HBV, HCV, VDRL, Malaria)",
      "24/7 2°–6°C cold-chain blood bank refrigeration",
      "Major & minor lab cross-matching and safe blood storage",
    ],
  },
  {
    nameBn: "ফেনী ২৫০ শয্যা জেনারেল হাসপাতাল ব্লাড ট্রান্সফিউশন ইউনিট",
    nameEn: "250-Bed Feni District Sadar Hospital Blood Transfusion Unit",
    typeBn: "সরকারি জেলা হাসপাতাল ব্লাড ব্যাংক (২য় তলা)",
    typeEn: "Govt. District Hospital Blood Bank (2nd Floor)",
    addressBn: "হাসপাতাল রোড, ফেনী সদর, ফেনী",
    addressEn: "Hospital Road, Feni Sadar, Feni",
    phone: "033174011",
    displayPhone: "০৩৩১-৭৪০১১",
    is24x7: true,
    servicesBn: [
      "সরকারি জরুরি ট্রমা, প্রসূতি সিজারিয়ান ও থ্যালাসেমিয়া রক্ত পরিসঞ্চালন",
      "ইনডোর ভর্তি রোগীদের তাৎক্ষণিক রক্ত স্ক্রিনিং ও ট্রান্সফিউশন সাপোর্ট",
    ],
    servicesEn: [
      "Emergency trauma, obstetric C-section & thalassemia blood transfusion",
      "Immediate blood screening & transfusion support for indoor patients",
    ],
  },
  {
    nameBn: "ফেনী জেলা দুর্লভ নেগেটিভ রক্তের গ্রুপ জরুরি সেল",
    nameEn: "Feni Rare Negative Blood Group (Rh-Negative) Support Cell",
    typeBn: "জরুরি নেগেটিভ রক্তদাতা সমন্বয় হটলাইন",
    typeEn: "Emergency Rh-Negative Donor Coordination Hotline",
    addressBn: "ফেনী সদর ও ৬টি উপজেলা সমন্বয় কেন্দ্র",
    addressEn: "Feni Sadar & All Upazila Emergency Coordination",
    phone: "01852919044",
    displayPhone: "০১৮৫২-৯১৯০৪৪",
    is24x7: true,
    servicesBn: [
      "O-, A-, B-, AB- বিরল নেগেটিভ রক্তের তাৎক্ষণিক ডোনার কলআউট",
      "জরুরি অপারেশন ও সিজার রোগীদের জন্য প্রি-শিডিউল ডোনার সহায়তা",
    ],
    servicesEn: [
      "Immediate donor callout for rare O-, A-, B-, AB- negative groups",
      "Pre-scheduled donor coordination for urgent surgeries & C-sections",
    ],
  },
];

export function FeniBloodBanksSection({ locale = "bn" }: { locale?: "bn" | "en" }) {
  const isEn = locale === "en";
  return (
    <section
      aria-labelledby="feni-blood-banks-heading"
      className="space-y-6 rounded-3xl border border-rose-500/25 bg-card/60 p-6 sm:p-8 backdrop-blur-xs"
    >
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 border-b border-border/70 pb-4">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-rose-500/10 text-rose-700 dark:text-rose-400 text-xs font-bold border border-rose-500/20">
            <Building2 className="h-3.5 w-3.5" />
            <span>
              {isEn
                ? "Institutional Blood Centers & Transfusion"
                : "প্রাতিষ্ঠানিক রক্ত কেন্দ্র ও ট্রান্সফিউশন"}
            </span>
          </div>
          <h2
            id="feni-blood-banks-heading"
            className="text-xl sm:text-2xl font-extrabold text-foreground font-heading tracking-tight"
          >
            {isEn ? (
              "Emergency Blood Banks & Hotlines in Feni"
            ) : (
              <>
                ফেনী জরুরি ব্লাড ব্যাংক ও হটলাইন{" "}
                <span className="text-rose-600 dark:text-rose-500 text-base sm:text-lg block sm:inline font-sans font-bold">
                  (Emergency Blood Banks in Feni)
                </span>
              </>
            )}
          </h2>
          <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
            {isEn
              ? "Official and government blood banks in Feni for hospital blood reserves, safe 5-point TTI screening, and lab cross-matching."
              : "হাসপাতালে রক্তের রিজার্ভ, নিরাপদ ৫-পয়েন্ট স্ক্রিনিং ও ক্রস-ম্যাচিংয়ের জন্য ফেনীর সরকারি ও অফিসিয়াল ব্লাড ব্যাংকগুলোর তালিকা।"}
          </p>
        </div>
        <Link
          href={isEn ? "/en/blog/feni-blood-bank-and-donors-guide" : "/blog/feni-blood-bank-and-donors-guide"}
          prefetch={false}
          className="text-xs font-bold text-rose-600 dark:text-rose-400 hover:underline shrink-0"
        >
          {isEn ? "Read Blood Bank Guide →" : "ব্লাড ব্যাংক গাইড পড়ুন →"}
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {FENI_BLOOD_BANKS.map((bank) => {
          const services = isEn ? bank.servicesEn : bank.servicesBn;
          const phoneText = isEn ? bank.phone.replace(/(\d{5})(\d+)/, "$1-$2") : bank.displayPhone;
          return (
            <div
              key={bank.nameEn}
              className="p-5 rounded-2xl bg-card border border-border/70 hover:border-rose-500/40 transition-all flex flex-col justify-between space-y-4 shadow-2xs"
            >
              <div className="space-y-2.5">
                <div className="flex items-start justify-between gap-2">
                  <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-rose-500/10 text-rose-600">
                    {isEn ? bank.typeEn : bank.typeBn}
                  </span>
                  {bank.is24x7 && (
                    <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-600 dark:text-emerald-400">
                      <Clock className="h-3 w-3" />
                      {isEn ? "24/7 Service" : "২৪/৭ সেবা"}
                    </span>
                  )}
                </div>

                <div>
                  <h3 className="font-heading font-bold text-sm sm:text-base text-foreground leading-snug">
                    {isEn ? bank.nameEn : bank.nameBn}
                  </h3>
                  {!isEn && (
                    <p className="text-[11px] text-muted-foreground font-medium mt-0.5">
                      {bank.nameEn}
                    </p>
                  )}
                </div>

                <div className="flex items-start gap-1.5 text-xs text-muted-foreground">
                  <MapPin className="h-3.5 w-3.5 text-rose-500 shrink-0 mt-0.5" />
                  <span>{isEn ? bank.addressEn : bank.addressBn}</span>
                </div>

                <ul className="text-xs text-muted-foreground space-y-1.5 pt-1">
                  {services.map((srv, idx) => (
                    <li key={idx} className="flex items-start gap-1.5 leading-relaxed">
                      <Droplets className="h-3 w-3 text-rose-500 shrink-0 mt-0.5" />
                      <span>{srv}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-3 border-t border-border/50">
                <a
                  href={`tel:${bank.phone}`}
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold shadow-xs hover:shadow-md transition-all cursor-pointer"
                >
                  <PhoneCall className="h-3.5 w-3.5" />
                  <span>{isEn ? `Call: ${phoneText}` : `কল করুন: ${bank.displayPhone}`}</span>
                </a>
                {bank.altPhone && (
                  <p className="text-[11px] text-center text-muted-foreground mt-1.5">
                    {isEn ? `Alt Phone: ${bank.altPhone}` : `বিকল্প ফোন: ${bank.altPhone}`}
                  </p>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
