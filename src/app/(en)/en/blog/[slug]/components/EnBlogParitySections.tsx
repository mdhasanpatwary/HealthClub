import Link from "next/link";
import {
  Building2,
  FlaskConical,
  Stethoscope,
  MapPin,
  PhoneCall,
  CheckCircle2,
  ShieldCheck,
  Clock,
  Globe,
  Home,
} from "lucide-react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { resolveDepartmentEnglishLabel } from "@/data/departments";
import { resolveDoctorEnglishName } from "@/lib/seo/doctorTransliteration";
import {
  translateBengaliProfileTextToEn,
  toAsciiDigits,
} from "@/lib/seo/bilingualProfileHelper";
import { formatBdtRangeEn } from "@/lib/seo/enTestReportSeo";
import type {
  HospitalComparisonItem,
  DiagnosticComparisonItem,
  HospitalReviewItem,
  DiagnosticCenterReviewItem,
  DoctorSpecialtyGroup,
  DoctorChamberHub,
} from "@/types/blog";

function resolveEnglishField(enVal?: string | null, bnVal?: string | null, fallback = "—"): string {
  const cleanEn = enVal && !/[\u0980-\u09FF]/.test(enVal) ? enVal.trim() : "";
  if (cleanEn) return cleanEn;
  const translated = translateBengaliProfileTextToEn(bnVal);
  return translated || fallback;
}

function renderEnCapabilityCell(val?: boolean | string | null) {
  if (val === true) {
    return (
      <span className="inline-flex items-center px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 text-xs font-semibold">
        Available
      </span>
    );
  }
  if (val === false || val === undefined || val === null) {
    return <span className="text-muted-foreground text-xs">—</span>;
  }
  const translated = resolveEnglishField(
    val === "রেফারেল" ? "Referral" : String(val),
    String(val),
    "On-Call"
  );
  return <span className="text-amber-700 dark:text-amber-400 text-xs font-medium">{translated}</span>;
}

export function EnHospitalComparisonMatrix({
  items,
  isNonPartner,
}: {
  items: HospitalComparisonItem[];
  isNonPartner: boolean;
}) {
  if (!items || items.length === 0) return null;

  return (
    <section aria-labelledby="en-hospital-comparison-heading" className="space-y-3">
      <h2
        id="en-hospital-comparison-heading"
        className="font-heading text-xl font-bold text-foreground flex items-center gap-2"
      >
        <Building2 className="h-5 w-5 text-primary" />
        <span>At-a-Glance Hospital Comparison Matrix ({items.length} Facilities)</span>
      </h2>

      <div className="rounded-2xl border border-border/80 bg-card overflow-x-auto shadow-2xs">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-14 text-center">Rank</TableHead>
              <TableHead>Hospital / Medical Center</TableHead>
              <TableHead>Facility Type</TableHead>
              <TableHead className="text-center">Beds</TableHead>
              <TableHead className="text-center">ICU / CCU</TableHead>
              <TableHead className="text-center">Emergency</TableHead>
              {!isNonPartner && <TableHead>Health Club Benefit</TableHead>}
              <TableHead>Location</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {items.map((item) => {
              const name = resolveEnglishField(item.nameEn, item.nameBn, "Hospital");
              const type = resolveEnglishField(item.typeEn, item.typeBn, "General Care");
              const beds = resolveEnglishField(item.bedCountEn, item.bedCountBn, "Standard");
              const icu = resolveEnglishField(item.icuEn, item.icu, "Verify on Call");
              const emergency = resolveEnglishField(item.emergencyEn, item.emergency, "24/7");
              const location = resolveEnglishField(item.locationEn, item.locationBn, "Feni");
              const isPartner = Boolean(!isNonPartner && item.partnerStatus);

              return (
                <TableRow key={item.rank} className={isPartner ? "bg-emerald-500/5" : ""}>
                  <TableCell className="text-center font-mono text-xs font-bold">{item.rank}</TableCell>
                  <TableCell className="font-semibold text-foreground min-w-[180px]">
                    {name}
                    {isPartner && (
                      <span className="mt-1 inline-flex items-center gap-1 text-[11px] font-bold text-emerald-700 dark:text-emerald-400">
                        <ShieldCheck className="h-3 w-3" />
                        Partner
                      </span>
                    )}
                  </TableCell>
                  <TableCell className="text-xs text-muted-foreground">{type}</TableCell>
                  <TableCell className="text-center font-mono text-xs">{beds}</TableCell>
                  <TableCell className="text-center text-xs">{icu}</TableCell>
                  <TableCell className="text-center text-xs">{emergency}</TableCell>
                  {!isNonPartner && (
                    <TableCell className="text-xs">
                      {isPartner ? (
                        <span className="inline-flex items-center px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border border-emerald-500/25 font-bold">
                          10-30% Member Discount
                        </span>
                      ) : (
                        <span className="text-muted-foreground">Regular Fee</span>
                      )}
                    </TableCell>
                  )}
                  <TableCell className="text-xs text-muted-foreground">{location}</TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </div>
    </section>
  );
}

export function EnDiagnosticComparisonMatrix({
  items,
  isNonPartner,
}: {
  items: DiagnosticComparisonItem[];
  isNonPartner: boolean;
}) {
  if (!items || items.length === 0) return null;
  const hasMri = items.some((i) => i.mriAvailable !== undefined);

  return (
    <section aria-labelledby="en-diagnostic-comparison-heading" className="space-y-3">
      <h2
        id="en-diagnostic-comparison-heading"
        className="font-heading text-xl font-bold text-foreground flex items-center gap-2"
      >
        <FlaskConical className="h-5 w-5 text-primary" />
        <span>Diagnostic Equipment &amp; Facility Comparison ({items.length} Centers)</span>
      </h2>

      <div className="rounded-2xl border border-border/80 bg-card overflow-x-auto shadow-2xs">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-14 text-center">Rank</TableHead>
              <TableHead>Diagnostic Center</TableHead>
              {hasMri && <TableHead className="text-center">1.5T MRI</TableHead>}
              <TableHead className="text-center">CT Scan</TableHead>
              <TableHead className="text-center">4D Ultrasound</TableHead>
              <TableHead className="text-center">Digital X-Ray</TableHead>
              <TableHead className="text-center">Auto Lab</TableHead>
              {!isNonPartner && <TableHead>Member Benefit</TableHead>}
              <TableHead>Location</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {items.map((item) => {
              const name = resolveEnglishField(item.nameEn, item.nameBn, "Diagnostic Lab");
              const location = resolveEnglishField(item.locationEn, item.locationBn, "Feni Sadar");
              const isPartner = Boolean(!isNonPartner && item.partnerStatus);

              return (
                <TableRow key={item.rank} className={isPartner ? "bg-emerald-500/5" : ""}>
                  <TableCell className="text-center font-mono text-xs font-bold">{item.rank}</TableCell>
                  <TableCell className="font-semibold text-foreground min-w-[180px]">
                    {name}
                  </TableCell>
                  {hasMri && <TableCell className="text-center">{renderEnCapabilityCell(item.mriAvailable)}</TableCell>}
                  <TableCell className="text-center">{renderEnCapabilityCell(item.ctScanAvailable)}</TableCell>
                  <TableCell className="text-center">{renderEnCapabilityCell(item.ultrasound4D)}</TableCell>
                  <TableCell className="text-center">{renderEnCapabilityCell(item.digitalXray)}</TableCell>
                  <TableCell className="text-center">{renderEnCapabilityCell(item.automatedLab)}</TableCell>
                  {!isNonPartner && (
                    <TableCell className="text-xs">
                      {isPartner ? (
                        <span className="inline-flex items-center px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border border-emerald-500/25 font-bold">
                          10-30% Member Discount
                        </span>
                      ) : (
                        <span className="text-muted-foreground">Standard Market Rate</span>
                      )}
                    </TableCell>
                  )}
                  <TableCell className="text-xs text-muted-foreground">{location}</TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </div>
    </section>
  );
}

export function EnHospitalReviewCards({
  hospitals,
  isNonPartner,
}: {
  hospitals: HospitalReviewItem[];
  isNonPartner: boolean;
}) {
  if (!hospitals || hospitals.length === 0) return null;

  return (
    <section aria-labelledby="en-hospitals-heading" className="space-y-4">
      <h2
        id="en-hospitals-heading"
        className="font-heading text-xl font-bold text-foreground flex items-center gap-2"
      >
        <Building2 className="h-5 w-5 text-primary" />
        <span>Verified Hospitals &amp; Medical Centers ({hospitals.length})</span>
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {hospitals.map((h, idx) => {
          const isPartner = Boolean(!isNonPartner && h.partnerStatus);
          const features =
            h.keyFeaturesEn && h.keyFeaturesEn.length > 0
              ? h.keyFeaturesEn
              : (h.specialtiesEn || []);

          return (
            <article
              key={`${h.nameEn}-${idx}`}
              className={`rounded-2xl border p-5 space-y-3 bg-card ${
                isPartner ? "border-emerald-500/40 bg-emerald-500/[0.03]" : "border-border/80"
              }`}
            >
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
                    #{h.rank || idx + 1} • {resolveEnglishField(h.typeEn, h.typeBn, "Hospital")}
                  </span>
                  <h3 className="font-heading text-base sm:text-lg font-bold text-foreground leading-snug">
                    {resolveEnglishField(h.nameEn, h.nameBn)}
                  </h3>
                </div>
                {isPartner && (
                  <Badge className="bg-emerald-600 text-white text-[11px]">
                    10-30% Member Discount
                  </Badge>
                )}
              </div>

              {h.descriptionEn && (
                <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                  {h.descriptionEn}
                </p>
              )}

              <div className="flex flex-wrap gap-2 text-xs">
                {h.bedCountEn && (
                  <Badge variant="outline">Beds: {toAsciiDigits(h.bedCountEn)}</Badge>
                )}
                {h.icuAvailable && <Badge variant="outline">ICU / Critical Care</Badge>}
                {h.emergency24x7 && <Badge variant="outline">24/7 Emergency</Badge>}
              </div>

              {features.length > 0 && (
                <ul className="space-y-1 text-xs text-foreground/85 pt-1">
                  {features.slice(0, 4).map((feat, fIdx) => (
                    <li key={fIdx} className="flex items-start gap-1.5">
                      <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600 shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              )}

              <div className="pt-3 border-t border-border/60 flex flex-wrap items-center justify-between gap-2 text-xs">
                <span className="inline-flex items-center gap-1 text-muted-foreground">
                  <MapPin className="h-3.5 w-3.5 text-primary shrink-0" />
                  <span>{resolveEnglishField(h.addressEn, h.addressBn, "Feni")}</span>
                </span>
                <div className="flex items-center gap-3">
                  {(h.emergencyPhone || h.phone) && (
                    <span className="inline-flex items-center gap-1 font-mono font-semibold text-foreground">
                      <PhoneCall className="h-3.5 w-3.5 text-primary" />
                      {toAsciiDigits(h.emergencyPhone || h.phone)}
                    </span>
                  )}
                  {isPartner && h.partnerProfileSlug && (
                    <Link
                      href={`/partner-hospitals/${h.partnerProfileSlug}`}
                      prefetch={false}
                      className="font-semibold text-primary hover:underline"
                    >
                      Facility Profile &rarr;
                    </Link>
                  )}
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}

export function EnDiagnosticReviewCards({
  centers,
  isNonPartner,
}: {
  centers: DiagnosticCenterReviewItem[];
  isNonPartner: boolean;
}) {
  if (!centers || centers.length === 0) return null;

  return (
    <section aria-labelledby="en-diagnostic-centers-heading" className="space-y-4">
      <h2
        id="en-diagnostic-centers-heading"
        className="font-heading text-xl font-bold text-foreground flex items-center gap-2"
      >
        <FlaskConical className="h-5 w-5 text-primary" />
        <span>Diagnostic Labs &amp; Investigation Centers ({centers.length})</span>
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {centers.map((dc, idx) => {
          const isPartner = Boolean(!isNonPartner && dc.partnerStatus);
          const highlights =
            dc.keyFeaturesEn && dc.keyFeaturesEn.length > 0
              ? dc.keyFeaturesEn
              : (dc.equipmentHighlightsEn || []);

          return (
            <article
              key={`${dc.nameEn}-${idx}`}
              className={`rounded-2xl border p-5 space-y-3 bg-card ${
                isPartner ? "border-emerald-500/40 bg-emerald-500/[0.03]" : "border-border/80"
              }`}
            >
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
                    #{dc.rank || idx + 1} • {resolveEnglishField(dc.typeEn, dc.typeBn, "Diagnostic Lab")}
                  </span>
                  <h3 className="font-heading text-base sm:text-lg font-bold text-foreground leading-snug">
                    {resolveEnglishField(dc.nameEn, dc.nameBn)}
                  </h3>
                </div>
                {isPartner && (
                  <Badge className="bg-emerald-600 text-white text-[11px]">
                    10-30% Member Discount
                  </Badge>
                )}
              </div>

              {dc.descriptionEn && (
                <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                  {dc.descriptionEn}
                </p>
              )}

              <div className="flex flex-wrap gap-2 text-xs">
                {dc.onlineReport && (
                  <Badge variant="outline" className="gap-1">
                    <Globe className="h-3 w-3" />
                    Online Reports
                  </Badge>
                )}
                {dc.homeSampleCollection && (
                  <Badge variant="outline" className="gap-1">
                    <Home className="h-3 w-3" />
                    Home Sample Collection
                  </Badge>
                )}
                {dc.reportTimingEn && (
                  <Badge variant="outline" className="gap-1">
                    <Clock className="h-3 w-3" />
                    {toAsciiDigits(dc.reportTimingEn)}
                  </Badge>
                )}
              </div>

              {highlights.length > 0 && (
                <ul className="space-y-1 text-xs text-foreground/85 pt-1">
                  {highlights.slice(0, 4).map((feat, fIdx) => (
                    <li key={fIdx} className="flex items-start gap-1.5">
                      <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600 shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              )}

              <div className="pt-3 border-t border-border/60 flex flex-wrap items-center justify-between gap-2 text-xs">
                <span className="inline-flex items-center gap-1 text-muted-foreground">
                  <MapPin className="h-3.5 w-3.5 text-primary shrink-0" />
                  <span>{resolveEnglishField(dc.addressEn, dc.addressBn, "Feni Sadar")}</span>
                </span>
                <div className="flex items-center gap-3">
                  {(dc.hotline || dc.phone) && (
                    <span className="inline-flex items-center gap-1 font-mono font-semibold text-foreground">
                      <PhoneCall className="h-3.5 w-3.5 text-primary" />
                      {toAsciiDigits(dc.hotline || dc.phone)}
                    </span>
                  )}
                  {isPartner && dc.partnerProfileSlug && (
                    <Link
                      href={`/partner-hospitals/${dc.partnerProfileSlug}`}
                      prefetch={false}
                      className="font-semibold text-primary hover:underline"
                    >
                      Partner Details &rarr;
                    </Link>
                  )}
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}

export function EnDoctorGroupsSection({ groups }: { groups: DoctorSpecialtyGroup[] }) {
  const nonEmptyGroups = (groups || []).filter((g) => g.doctors && g.doctors.length > 0);
  if (nonEmptyGroups.length === 0) return null;

  return (
    <section aria-labelledby="en-curated-doctors-heading" className="space-y-6">
      <h2
        id="en-curated-doctors-heading"
        className="font-heading text-xl font-bold text-foreground flex items-center gap-2"
      >
        <Stethoscope className="h-5 w-5 text-primary" />
        <span>Curated Specialist Physician Directory</span>
      </h2>

      {nonEmptyGroups.map((group, gIdx) => {
        const groupLabel = resolveDepartmentEnglishLabel(
          group.department,
          group.departmentNameEn
        );

        return (
          <div key={`${group.department}-${gIdx}`} className="space-y-3">
            <h3 className="font-heading text-base sm:text-lg font-bold text-foreground">
              {group.departmentNameEn || groupLabel}
            </h3>
            {group.descriptionEn && (
              <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                {group.descriptionEn}
              </p>
            )}

            <div className="rounded-2xl border border-border/80 bg-card overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Specialist Physician</TableHead>
                    <TableHead>Department &amp; Focus</TableHead>
                    <TableHead>Chamber Location</TableHead>
                    <TableHead>Fee Range</TableHead>
                    <TableHead>Serial Hotline</TableHead>
                    <TableHead className="text-right">Profile</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {group.doctors.slice(0, 12).map((doc, dIdx) => {
                    const name = resolveDoctorEnglishName(doc.nameBn, doc.nameEn);
                    const deptLabel = resolveDepartmentEnglishLabel(
                      doc.department || group.department
                    );
                    const chamber = resolveEnglishField(
                      doc.chamberNameEn,
                      doc.chamberNameBn,
                      "Feni Chamber"
                    );
                    const fee = doc.consultationFeeBn
                      ? formatBdtRangeEn(doc.consultationFeeBn)
                      : "Standard";

                    return (
                      <TableRow key={`${doc.id}-${dIdx}`}>
                        <TableCell className="font-semibold text-foreground">
                          {name}
                        </TableCell>
                        <TableCell className="text-xs text-muted-foreground">
                          <span className="font-medium text-foreground/90 block">{deptLabel}</span>
                          {doc.specialtyEn && (
                            <span className="text-[11px] line-clamp-1">{doc.specialtyEn}</span>
                          )}
                        </TableCell>
                        <TableCell className="text-xs text-muted-foreground">{chamber}</TableCell>
                        <TableCell className="font-mono text-xs">{fee}</TableCell>
                        <TableCell className="font-mono text-xs">
                          {toAsciiDigits(doc.serialPhone || "+880 1886-763849")}
                        </TableCell>
                        <TableCell className="text-right">
                          <Link
                            href={doc.consultantProfileUrl || `/consultants/${doc.id}`}
                            prefetch={false}
                            className="text-xs font-semibold text-primary hover:underline whitespace-nowrap"
                          >
                            Schedule &rarr;
                          </Link>
                        </TableCell>
                      </TableRow>
                    );
                  })}
                </TableBody>
              </Table>
            </div>
          </div>
        );
      })}
    </section>
  );
}

export function EnChamberHubsSection({ hubs }: { hubs: DoctorChamberHub[] }) {
  if (!hubs || hubs.length === 0) return null;

  return (
    <section aria-labelledby="en-chamber-hubs-heading" className="space-y-4">
      <h2
        id="en-chamber-hubs-heading"
        className="font-heading text-xl font-bold text-foreground flex items-center gap-2"
      >
        <MapPin className="h-5 w-5 text-primary" />
        <span>Major Medical Consultation Hubs in Feni</span>
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {hubs.map((hub, idx) => (
          <div key={idx} className="rounded-2xl border border-border/80 bg-card p-5 space-y-2">
            <h3 className="font-heading text-base font-bold text-foreground">
              {resolveEnglishField(hub.areaNameEn, hub.areaNameBn)}
            </h3>
            {hub.descriptionEn && (
              <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                {hub.descriptionEn}
              </p>
            )}
            <div className="flex flex-wrap gap-1.5 pt-1">
              {(hub.popularHospitalsChambersEn?.length
                ? hub.popularHospitalsChambersEn
                : (hub.popularHospitalsChambersBn || []).map((c) => translateBengaliProfileTextToEn(c))
              )
                .filter(Boolean)
                .slice(0, 6)
                .map((place, pIdx) => (
                  <Badge key={pIdx} variant="outline" className="text-[11px]">
                    {place}
                  </Badge>
                ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
