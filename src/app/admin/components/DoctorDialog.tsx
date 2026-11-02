"use client";

import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ImageUpload } from "@/components/ui/ImageUpload";
import { Doctor } from "@/services/db";
import { generateDoctorSlug } from "@/lib/slugify";
import { DoctorChamberItem } from "@/lib/doctorChamberUtils";
import { DoctorChambersEditor } from "./DoctorChambersEditor";
import { Building2 } from "lucide-react";

export interface DoctorFormData {
  name: string;
  nameEn: string;
  slug: string;
  specialty: string;
  department: string;
  degrees: string;
  designation: string;
  chamberName: string;
  chamberAddress: string;
  roomNo: string;
  visitingDays: string;
  visitingHours: string;
  serialPhone: string;
  consultationFee: string;
  imageUrl: string;
  upazila: string;
  isActive: boolean;
  availableToday: boolean;
  onLeaveUntil: string;
  notice: string;
  chambers: DoctorChamberItem[];
}

interface DoctorDialogProps {
  isOpen: boolean;
  onClose: () => void;
  editingDoctor: Doctor | null;
  newDoctor: DoctorFormData;
  setNewDoctor: React.Dispatch<React.SetStateAction<DoctorFormData>> | ((doc: DoctorFormData) => void);
  onSubmit: (e: React.FormEvent) => void;
  t?: (key: string) => string;
}

const DEPT_OPTIONS = [
  { value: "medicine", label: "মেডিসিন ও লিভার (Medicine & Gastro)" },
  { value: "cardiology", label: "কার্ডিওলজি (হৃদরোগ)" },
  { value: "gynecology", label: "স্ত্রী ও প্রসূতি রোগ (Gynaecology)" },
  { value: "orthopedics", label: "অর্থোপেডিকস (হাড় ও বাত)" },
  { value: "psychiatry", label: "মানসিক রোগ ও নিউরোসাইকিয়াট্রি" },
  { value: "nephrology", label: "কিডনি রোগ (Nephrology)" },
  { value: "hepatology", label: "লিভার রোগ (Hepatology)" },
  { value: "surgery", label: "সার্জারি ও ভাস্কুলার সার্জারি" },
  { value: "pediatrics", label: "শিশু রোগ (Pediatrics)" },
  { value: "rheumatology", label: "বাত, ব্যাথা ও রিউমাটোলজি" },
  { value: "nutrition", label: "খাদ্য ও পুষ্টি (Nutrition)" },
  { value: "dermatology", label: "চর্ম ও যৌন রোগ" },
  { value: "ent", label: "নাক, কান ও গলা (ENT)" },
  { value: "eye", label: "চক্ষু রোগ (Eye)" },
  { value: "dental", label: "দন্ত রোগ (Dental)" },
  { value: "other", label: "অন্যান্য (Other)" },
];

export function DoctorDialog({
  isOpen,
  onClose,
  editingDoctor,
  newDoctor,
  setNewDoctor,
  onSubmit,
}: DoctorDialogProps) {
  return (
    <Dialog
      open={isOpen}
      onOpenChange={(open) => {
        if (!open) onClose();
      }}
    >
      <DialogContent className="border-border bg-background max-h-[92vh] overflow-y-auto w-full sm:max-w-2xl md:max-w-3xl lg:max-w-4xl p-5 sm:p-7">
        <DialogHeader>
          <DialogTitle className="font-heading font-bold text-secondary text-lg sm:text-xl">
            {editingDoctor ? "ডাক্তার সম্পাদনা করুন" : "নতুন ডাক্তার যুক্ত করুন"}
          </DialogTitle>
        </DialogHeader>
        <form onSubmit={onSubmit} className="space-y-4 pt-2">
          <ImageUpload
            value={newDoctor.imageUrl || ""}
            onChange={(url) => setNewDoctor({ ...newDoctor, imageUrl: url })}
            label="ডাক্তারের ছবি"
            fallbackType="doctor"
            folder="doctors"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label htmlFor="admin-doc-name" className="text-xs font-semibold text-secondary cursor-pointer">ডাক্তারের নাম (বাংলা) *</label>
              <Input
                id="admin-doc-name"
                type="text"
                required
                placeholder="যেমন: ডাঃ মোঃ শাহাদাত হোসেন"
                value={newDoctor.name}
                onChange={(e) => {
                  const newName = e.target.value;
                  setNewDoctor({
                    ...newDoctor,
                    name: newName,
                    ...(!editingDoctor && !newDoctor.slug ? { slug: generateDoctorSlug(newName, newDoctor.nameEn) } : {}),
                  });
                }}
                className="border-border bg-background"
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="admin-doc-name-en" className="text-xs font-semibold text-secondary cursor-pointer">
                ডাক্তারের নাম (English)
                <span className="text-[10px] text-muted-foreground ml-1.5 font-normal">(যেমন: Dr. Md. Shahadat Hossain)</span>
              </label>
              <Input
                id="admin-doc-name-en"
                type="text"
                placeholder="যেমন: Dr. Md. Shahadat Hossain"
                value={newDoctor.nameEn || ""}
                onChange={(e) => {
                  const newNameEn = e.target.value;
                  setNewDoctor({
                    ...newDoctor,
                    nameEn: newNameEn,
                    ...(!editingDoctor ? { slug: generateDoctorSlug(newDoctor.name, newNameEn) } : {}),
                  });
                }}
                className="border-border bg-background"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label htmlFor="admin-doc-slug" className="text-xs font-semibold text-secondary cursor-pointer">
                ইউআরএল স্লাগ (URL Slug)
                <span className="text-[10px] text-muted-foreground ml-1.5 font-normal">(খালি রাখলে স্বয়ংক্রিয় ক্লিন ইংরেজি তৈরি হবে)</span>
              </label>
              <Input
                id="admin-doc-slug"
                type="text"
                placeholder="যেমন: dr-md-shahadat-hossain"
                value={newDoctor.slug || ""}
                onChange={(e) => setNewDoctor({ ...newDoctor, slug: e.target.value })}
                className="border-border bg-background font-mono text-xs"
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="admin-doc-dept" className="text-xs font-semibold text-secondary cursor-pointer">বিভাগ (Department) *</label>
              <select
                id="admin-doc-dept"
                value={newDoctor.department}
                onChange={(e) => setNewDoctor({ ...newDoctor, department: e.target.value })}
                className="w-full h-10 rounded-md border border-border bg-background px-3 text-sm focus-visible:outline-hidden focus-visible:ring-1 focus-visible:ring-primary focus-visible:border-primary"
              >
                {DEPT_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="space-y-1.5">
            <label htmlFor="admin-doc-specialty" className="text-xs font-semibold text-secondary cursor-pointer">স্পেশালিটি / পদ *</label>
            <Input
              id="admin-doc-specialty"
              type="text"
              required
              placeholder="যেমন: মেডিসিন ও পরিপাকতন্ত্র বিশেষজ্ঞ"
              value={newDoctor.specialty}
              onChange={(e) => setNewDoctor({ ...newDoctor, specialty: e.target.value })}
              className="border-border bg-background"
            />
          </div>

          <div className="space-y-1.5">
            <label htmlFor="admin-doc-degrees" className="text-xs font-semibold text-secondary cursor-pointer">ডিগ্রি ও যোগ্যতা *</label>
            <Input
              id="admin-doc-degrees"
              type="text"
              required
              placeholder="যেমন: MBBS, BCS, FCPS (Medicine)"
              value={newDoctor.degrees}
              onChange={(e) => setNewDoctor({ ...newDoctor, degrees: e.target.value })}
              className="border-border bg-background"
            />
          </div>

          <div className="space-y-1.5">
            <label htmlFor="admin-doc-designation" className="text-xs font-semibold text-secondary cursor-pointer">বর্তমান কর্মস্থল / পদবি *</label>
            <Input
              id="admin-doc-designation"
              type="text"
              required
              placeholder="যেমন: সহকারী অধ্যাপক, বিএসএমএমইউ (পিজি হাসপাতাল), ঢাকা"
              value={newDoctor.designation}
              onChange={(e) => setNewDoctor({ ...newDoctor, designation: e.target.value })}
              className="border-border bg-background"
            />
          </div>

          <div className="pt-2 border-t border-border flex items-center gap-2 text-xs font-bold text-foreground">
            <Building2 className="h-4 w-4 text-primary" />
            <span>প্রধান চেম্বারের বিবরণ (চেম্বার ১)</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="space-y-1.5">
              <label htmlFor="admin-doc-chambername" className="text-xs font-semibold text-secondary cursor-pointer">চেম্বারের নাম *</label>
              <Input
                id="admin-doc-chambername"
                type="text"
                required
                placeholder="যেমন: পপুলার ডায়াগনস্টিক সেন্টার"
                value={newDoctor.chamberName}
                onChange={(e) => setNewDoctor({ ...newDoctor, chamberName: e.target.value })}
                className="border-border bg-background"
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="admin-doc-chamberaddress" className="text-xs font-semibold text-secondary cursor-pointer">চেম্বারের ঠিকানা *</label>
              <Input
                id="admin-doc-chamberaddress"
                type="text"
                required
                placeholder="যেমন: মা প্লাজা, শহীদ শহীদুল্লাহ কায়সার রোড, ফেনী"
                value={newDoctor.chamberAddress}
                onChange={(e) => setNewDoctor({ ...newDoctor, chamberAddress: e.target.value })}
                className="border-border bg-background"
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="admin-doc-upazila" className="text-xs font-semibold text-secondary cursor-pointer">উপজেলা / এলাকা *</label>
              <select
                id="admin-doc-upazila"
                value={newDoctor.upazila || "feni-sadar"}
                onChange={(e) => setNewDoctor({ ...newDoctor, upazila: e.target.value })}
                className="w-full h-10 rounded-md border border-border bg-background px-3 text-sm focus-visible:outline-hidden focus-visible:ring-1 focus-visible:ring-primary focus-visible:border-primary"
              >
                <option value="feni-sadar">ফেনী সদর (Feni Sadar)</option>
                <option value="chhagalnaiya">ছাগলনাইয়া (Chhagalnaiya)</option>
                <option value="daganbhuiyan">দাগনভূঞা (Daganbhuiyan)</option>
                <option value="sonagazi">সোনাগাজী (Sonagazi)</option>
                <option value="parshuram">পরশুরাম (Parshuram)</option>
                <option value="fulgazi">ফুলগাজী (Fulgazi)</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="space-y-1.5">
              <label htmlFor="admin-doc-visitingdays" className="text-xs font-semibold text-secondary cursor-pointer">রোগী দেখার দিন *</label>
              <Input
                id="admin-doc-visitingdays"
                type="text"
                required
                placeholder="যেমন: শনি থেকে বৃহস্পতি"
                value={newDoctor.visitingDays}
                onChange={(e) => setNewDoctor({ ...newDoctor, visitingDays: e.target.value })}
                className="border-border bg-background"
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="admin-doc-visitinghours" className="text-xs font-semibold text-secondary cursor-pointer">রোগী দেখার সময় *</label>
              <Input
                id="admin-doc-visitinghours"
                type="text"
                required
                placeholder="যেমন: বিকাল ৫:০০ - রাত ৯:০০"
                value={newDoctor.visitingHours}
                onChange={(e) => setNewDoctor({ ...newDoctor, visitingHours: e.target.value })}
                className="border-border bg-background"
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="admin-doc-roomno" className="text-xs font-semibold text-secondary cursor-pointer">রুম নম্বর</label>
              <Input
                id="admin-doc-roomno"
                type="text"
                placeholder="যেমন: রুম নং: ২০৩"
                value={newDoctor.roomNo}
                onChange={(e) => setNewDoctor({ ...newDoctor, roomNo: e.target.value })}
                className="border-border bg-background"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label htmlFor="admin-doc-serialphone" className="text-xs font-semibold text-secondary cursor-pointer">সিরিয়াল হটলাইন নম্বর *</label>
              <Input
                id="admin-doc-serialphone"
                type="text"
                required
                placeholder="যেমন: 01898221111, 01898445555"
                value={newDoctor.serialPhone}
                onChange={(e) => setNewDoctor({ ...newDoctor, serialPhone: e.target.value })}
                className="border-border bg-background"
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="admin-doc-fee" className="text-xs font-semibold text-secondary cursor-pointer">ভিজিট ফি</label>
              <Input
                id="admin-doc-fee"
                type="text"
                placeholder="যেমন: ৳৮০০"
                value={newDoctor.consultationFee}
                onChange={(e) => setNewDoctor({ ...newDoctor, consultationFee: e.target.value })}
                className="border-border bg-background"
              />
            </div>
          </div>

          {/* Multi-Chamber Support: Additional Chambers */}
          <DoctorChambersEditor
            additionalChambers={newDoctor.chambers ? newDoctor.chambers.slice(1) : []}
            onChange={(additional) => {
              const primaryChamber = {
                chamberName: newDoctor.chamberName,
                chamberAddress: newDoctor.chamberAddress,
                roomNo: newDoctor.roomNo,
                visitingDays: newDoctor.visitingDays,
                visitingHours: newDoctor.visitingHours,
                serialPhone: newDoctor.serialPhone,
                consultationFee: newDoctor.consultationFee,
                upazila: newDoctor.upazila,
              };
              setNewDoctor({
                ...newDoctor,
                chambers: [primaryChamber, ...additional],
              });
            }}
          />

          {/* Availability & Chamber Notices Section */}
          <div className="p-4 bg-muted/20 border border-border/80 rounded-2xl space-y-4">
            <h4 className="text-xs font-bold text-secondary uppercase tracking-wider">
              চেম্বার উপস্থিতি ও বিশেষ বিজ্ঞপ্তি
            </h4>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-center">
              <div className="flex items-center justify-between p-3 bg-background border border-border/80 rounded-xl">
                <div>
                  <label htmlFor="admin-doc-available-today" className="text-xs font-bold text-foreground block cursor-pointer">
                    আজ চেম্বার খোলা আছে
                  </label>
                  <span className="text-[10px] text-muted-foreground">
                    {newDoctor.availableToday ? "রোগীদের জন্য আজ চেম্বার খোলা দেখাবে" : "আজ চেম্বার বন্ধ দেখাবে"}
                  </span>
                </div>
                <input
                  id="admin-doc-available-today"
                  type="checkbox"
                  checked={newDoctor.availableToday}
                  onChange={(e) => setNewDoctor({ ...newDoctor, availableToday: e.target.checked })}
                  className="h-5 w-5 rounded border-border text-primary focus:ring-primary cursor-pointer accent-primary"
                />
              </div>

              <div className="space-y-1.5">
                <label htmlFor="admin-doc-onleaveuntil" className="text-xs font-semibold text-secondary cursor-pointer">
                  ছুটির শেষ তারিখ (ঐচ্ছিক)
                </label>
                <Input
                  id="admin-doc-onleaveuntil"
                  type="date"
                  value={newDoctor.onLeaveUntil}
                  onChange={(e) => setNewDoctor({ ...newDoctor, onLeaveUntil: e.target.value })}
                  className="border-border bg-background"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label htmlFor="admin-doc-notice" className="text-xs font-semibold text-secondary cursor-pointer">
                চেম্বার সংক্রান্ত বিশেষ বিজ্ঞপ্তি (ঐচ্ছিক)
              </label>
              <Input
                id="admin-doc-notice"
                type="text"
                placeholder="যেমন: শুধুমাত্র পূর্বনির্ধারিত সিরিয়াল গ্রহণ করা হবে অথবা চেম্বার সন্ধ্যা ৬টায় শুরু হবে"
                value={newDoctor.notice}
                onChange={(e) => setNewDoctor({ ...newDoctor, notice: e.target.value })}
                className="border-border bg-background"
              />
            </div>
          </div>

          {/* Status & Review Approval Section */}
          <div className="p-4 bg-primary/5 border border-primary/20 rounded-2xl space-y-3">
            <div className="flex items-center justify-between">
              <div>
                <label htmlFor="admin-doc-is-active" className="text-xs font-bold text-foreground block cursor-pointer">
                  মূল ডিরেক্টরিতে প্রকাশিত (Active / Approved)
                </label>
                <span className="text-[10px] text-muted-foreground">
                  {newDoctor.isActive
                    ? "অনুমোদিত — রোগীরা সরাসরি মূল ডিরেক্টরি ও সার্চে এই চিকিৎসকের চেম্বার তথ্য দেখতে পাবেন"
                    : "যাচাইাধীন (অপেক্ষমাণ) — ডিরেক্টরিতে এখনও প্রকাশিত হয়নি, এডমিন অনুমোদনের অপেক্ষায়"}
                </span>
              </div>
              <input
                id="admin-doc-is-active"
                type="checkbox"
                checked={newDoctor.isActive}
                onChange={(e) => setNewDoctor({ ...newDoctor, isActive: e.target.checked })}
                className="h-5 w-5 rounded border-border text-primary focus:ring-primary cursor-pointer accent-primary"
              />
            </div>
          </div>

          <Button type="submit" className="w-full bg-primary hover:bg-primary-dark text-white font-semibold h-11">
            {editingDoctor ? "পরিবর্তন সংরক্ষণ করুন" : "ডাক্তার যুক্ত করুন"}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}
