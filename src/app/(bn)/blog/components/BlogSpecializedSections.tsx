import { BlogPost } from "@/types/blog";
import { toBanglaNums } from "@/lib/utils";
import { HospitalReviewCard } from "./HospitalReviewCard";
import { HospitalComparisonTable } from "./HospitalComparisonTable";
import { DiagnosticComparisonTable } from "./DiagnosticComparisonTable";
import { DiagnosticReviewCard } from "./DiagnosticReviewCard";
import { DiagnosticPriceTable } from "./DiagnosticPriceTable";
import { MedicalTestPriceTable } from "./MedicalTestPriceTable";
import { DentalComparisonTable } from "./DentalComparisonTable";
import { DentalReviewCard } from "./DentalReviewCard";
import { PhysiotherapyComparisonTable } from "./PhysiotherapyComparisonTable";
import { PhysiotherapyReviewCard } from "./PhysiotherapyReviewCard";
import { BlogEmergencyCareSections } from "./BlogEmergencyCareSections";
import { BlogSpecialtyPriceTables } from "./BlogSpecialtyPriceTables";
import { BlogDiagnosticReferralSection } from "@/components/blog/BlogDiagnosticReferralSection";
import { getBlogDoctorDepartment } from "@/data/blog/departmentBlogMapping";
import {
  getDiagnosticTocTitles,
  getDiagnosticReviewsSubtitle,
} from "@/app/(bn)/blog/utils/blogDiagnosticMetadata";
import {
  formatAeoMatrixHeading,
  formatAeoReviewsHeading,
  getMatrixDirectAnswer,
} from "@/app/(bn)/blog/utils/blogAeoHeadingUtils";

interface BlogSpecializedSectionsProps {
  post: BlogPost;
  matrixNum?: number;
  reviewsNum?: number;
  pricingNum?: number;
}

export function BlogSpecializedSections({
  post,
  matrixNum,
  reviewsNum,
  pricingNum,
}: BlogSpecializedSectionsProps) {
  const isUpazila =
    post.slug.includes("healthcare-guide") || post.slug.includes("patient-guide");
  const isIcu = post.slug === "feni-icu-ccu-nicu-bed-charges-and-facilities-guide";
  const isStrokeCardiac = post.slug === "stroke-and-heart-attack-emergency-protocol-feni";
  const isHomeCare = post.slug === "home-sample-collection-and-nursing-service-in-feni";
  const isOxygen = post.slug === "feni-oxygen-cylinder-refill-and-home-rent-guide";
  const isDengueTyphoid = post.slug === "dengue-and-typhoid-test-cost-management-guide-feni";
  const isSingleGovtHospital =
    /^(dhaka-medical|shaheed-suhrawardy|sir-salimullah|mugda-medical|national-|chittagong-|sylhet-|rajshahi-|mymensingh-|sher-e-bangla-|rangpur-|bangladesh-shishu|sheikh-hasina|bsmmu|nitor|birdem)/i.test(
      post.slug || ""
    );

  const isHospitalArticle =
    post.category === "hospital-guide" ||
    (post.hospitals && post.hospitals.length > 0) ||
    post.slug.includes("hospital");

  const isDoctorArticle =
    post.category === "doctor-guide" ||
    (post.doctorGroups && post.doctorGroups.some((g) => g.doctors && g.doctors.length > 0)) ||
    post.slug.includes("doctor");

  const targetDept = getBlogDoctorDepartment(post.slug, post.doctorGroups?.[0]?.department);

  const matrixNumStr = `${toBanglaNums(matrixNum || 1)}. `;
  const reviewsNumStr = `${toBanglaNums(reviewsNum || 2)}. `;

  return (
    <>
      {/* Diagnostic Center Comparison Table */}
      {post.diagnosticComparisonTable && post.diagnosticComparisonTable.length > 0 && (
        <section id="comparison-matrix" className="scroll-mt-24 space-y-4">
          <h2 className="font-heading text-xl sm:text-2xl font-bold text-foreground">
            {`${matrixNumStr}${formatAeoMatrixHeading(getDiagnosticTocTitles(post.slug).matrixTitle)}`}
          </h2>
          <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
            {getMatrixDirectAnswer(post)}
          </p>
          <DiagnosticComparisonTable items={post.diagnosticComparisonTable} />
        </section>
      )}

      {/* Diagnostic Center In-Depth Reviews */}
      {post.diagnosticCenters && post.diagnosticCenters.length > 0 && (
        <section id="diagnostic-reviews" className="scroll-mt-24 space-y-6">
          <div>
            <h2 className="font-heading text-xl sm:text-2xl font-bold text-foreground">
              {`${reviewsNumStr}${formatAeoReviewsHeading(getDiagnosticTocTitles(post.slug).reviewsTitle)}`}
            </h2>
            <p className="text-xs sm:text-sm text-muted-foreground mt-1 leading-relaxed">
              {getDiagnosticReviewsSubtitle(post.slug)}
            </p>
          </div>

          <div className="space-y-8">
            {post.diagnosticCenters.map((center) => (
              <DiagnosticReviewCard
                key={center.rank}
                center={center}
              />
            ))}
          </div>
        </section>
      )}

      {/* Diagnostic Test Pricing & Member Savings Table */}
      {post.diagnosticTestPricingBn &&
        (post.slug === "feni-medical-test-price-list" ? (
          <MedicalTestPriceTable
            pricingData={post.diagnosticTestPricingBn}
            pricingNum={pricingNum}
          />
        ) : (
          <DiagnosticPriceTable
            pricingData={post.diagnosticTestPricingBn}
            pricingNum={pricingNum}
            slug={post.slug}
          />
        ))}

      {/* Dental Clinic Comparison Table */}
      {post.dentalComparisonTable && post.dentalComparisonTable.length > 0 && (
        <section id="comparison-matrix" className="scroll-mt-24 space-y-4">
          <h2 className="font-heading text-xl sm:text-2xl font-bold text-foreground">
            {`${matrixNumStr}কোথায় করাবেন: একনজরে ফেনীর সেরা ১০ ডেন্টাল ক্লিনিকের সুবিধা তুলনা`}
          </h2>
          <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
            ফেনী সদরে বিশ্বস্ত ও আধুনিক দাঁতের চিকিৎসার জন্য ডিজিটাল আরভিজি এক্স-রে, অটোকেভ জীবাণুমুক্তকরণ ও বিশেষজ্ঞ ডেন্টাল সার্জন সংবলিত শীর্ষ ক্লিনিকগুলোর তুলনামূলক তালিকা নিচে দেওয়া হলো।
          </p>
          <DentalComparisonTable items={post.dentalComparisonTable} />
        </section>
      )}

      {/* Dental Clinic In-Depth Reviews */}
      {post.dentalClinics && post.dentalClinics.length > 0 && (
        <section id="dental-reviews" className="scroll-mt-24 space-y-6">
          <div>
            <h2 className="font-heading text-xl sm:text-2xl font-bold text-foreground">
              {`${reviewsNumStr}কোথায় সেবা পাবেন: ফেনীর সেরা ১০টি ডেন্টাল ক্লিনিকের পূর্ণাঙ্গ পর্যালোচনা`}
            </h2>
            <p className="text-xs sm:text-sm text-muted-foreground mt-1 leading-relaxed">
              প্রতিটি ক্লিনিকের আধুনিক প্রযুক্তি, স্কেলিং ও রুট ক্যানেল সুবিধা, চেম্বার শিডিউল এবং হেলথ ক্লাব মেম্বারদের জন্য নির্ধারিত ১০-৩০% ছাড়ের বিস্তারিত তথ্য।
            </p>
          </div>

          <div className="space-y-8">
            {post.dentalClinics.map((clinic) => (
              <DentalReviewCard
                key={clinic.rank}
                clinic={clinic}
              />
            ))}
          </div>
        </section>
      )}

      {/* Physiotherapy Center Comparison Table */}
      {post.physiotherapyComparisonTable && post.physiotherapyComparisonTable.length > 0 && (
        <section id="comparison-matrix" className="scroll-mt-24 space-y-4">
          <h2 className="font-heading text-xl sm:text-2xl font-bold text-foreground">
            {`${matrixNumStr}কোথায় করাবেন: একনজরে ফেনীর সেরা ফিজিওথেরাপি সেন্টারের সুবিধা তুলনা`}
          </h2>
          <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
            স্ট্রোক রিহ্যাব, কোমর ও ঘাড় ব্যথা নিরাময়ে আধুনিক ইলেকট্রোথেরাপি ও ফিজিওথেরাপিস্ট পরিচালিত ফেনীর শীর্ষ সেন্টারের তুলনা নিচে তুলে ধরা হলো।
          </p>
          <PhysiotherapyComparisonTable items={post.physiotherapyComparisonTable} />
        </section>
      )}

      {/* Physiotherapy Center In-Depth Reviews */}
      {post.physiotherapyCenters && post.physiotherapyCenters.length > 0 && (
        <section id="physiotherapy-reviews" className="scroll-mt-24 space-y-6">
          <div>
            <h2 className="font-heading text-xl sm:text-2xl font-bold text-foreground">
              {`${reviewsNumStr}কোথায় সেবা পাবেন: ফেনীর সেরা ফিজিওথেরাপি সেন্টারের পূর্ণাঙ্গ পর্যালোচনা`}
            </h2>
            <p className="text-xs sm:text-sm text-muted-foreground mt-1 leading-relaxed">
              প্রতিটি সেন্টারের আধুনিক ইলেকট্রোথেরাপি, স্ট্রোক রিহ্যাব, হোম সার্ভিস ও মেম্বার ছাড়ের তথ্য।
            </p>
          </div>

          <div className="space-y-8">
            {post.physiotherapyCenters.map((center) => (
              <PhysiotherapyReviewCard
                key={center.rank}
                center={center}
              />
            ))}
          </div>
        </section>
      )}

      {/* Hospital / Upazila Comparison Matrix Table */}
      {post.comparisonTable && post.comparisonTable.length > 0 && (
        <section id="comparison-matrix" className="scroll-mt-24 space-y-4">
          <h2 className="font-heading text-xl sm:text-2xl font-bold text-foreground">
            {`${matrixNumStr}${isUpazila
              ? "কোথায় করাবেন: একনজরে উপজেলা হাসপাতাল ও ক্লিনিকের তুলনামূলক তালিকা"
              : isIcu
              ? "কোথায় করাবেন: একনজরে ফেনীর শীর্ষ আইসিইউ, সিসিইউ ও এনআইসিইউ সুবিধা তুলনা"
              : isStrokeCardiac
              ? "কোথায় করাবেন: একনজরে ফেনীর শীর্ষ স্ট্রোক ও কার্ডিয়াক ইমার্জেন্সি সেন্টারের সুবিধা তুলনা"
              : isHomeCare
              ? "কোথায় করাবেন: একনজরে ফেনীর শীর্ষ হোম স্যাম্পল ও নার্সিং সেবা তুলনা"
              : isOxygen
              ? "কোথায় পাবেন: একনজরে ফেনীর শীর্ষ অক্সিজেন ও ভেন্টিলেটর সরবরাহকারী তুলনা"
              : isDengueTyphoid
              ? "কোথায় করাবেন: একনজরে ফেনীর শীর্ষ ডেঙ্গু ও টাইফয়েড চিকিৎসা সুবিধা তুলনা"
              : post.slug === "top-10-best-hospitals-in-bangladesh-guide"
              ? "কোথায় চিকিৎসা নেবেন: একনজরে দেশের সেরা ১০টি হাসপাতালের সুবিধা ও র‍্যাংকিং তুলনা"
              : post.slug === "specialized-hospitals-list-and-guide-bangladesh"
              ? "কোথায় চিকিৎসা নেবেন: একনজরে দেশের সব বিশেষায়িত সরকারি হাসপাতালের তুলনামূলক তালিকা (১২টি শীর্ষ প্রতিষ্ঠান)"
              : post.slug === "bangladesh-government-hospitals-category-wise-guide"
              ? "কোথায় চিকিৎসা নেবেন: একনজরে সরকারি হাসপাতালের ৫টি প্রধান ক্যাটাগরির তুলনামূলক তালিকা"
              : isSingleGovtHospital
              ? `কোথায় সেবা নেবেন: একনজরে ${post.facilityLabelBn || "প্রধান ক্লিনিক্যাল উইং ও জরুরি ব্লক"}-এর সুবিধা ও ফি তুলনা`
              : post.slug === "feni-hospital-and-clinic-list"
              ? "কোথায় চিকিৎসা নেবেন: একনজরে ফেনীর সকল হাসপাতাল, ক্লিনিক ও ডায়াগনস্টিক সেন্টারের তুলনামূলক তালিকা (৫০+ প্রতিষ্ঠান)"
              : "কোথায় করাবেন: একনজরে ফেনীর সেরা ১০ হাসপাতালের তুলনামূলক তালিকা"}`}
          </h2>
          <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
            {getMatrixDirectAnswer(post)}
          </p>
          {post.slug === "top-10-best-hospitals-in-bangladesh-guide" && (
            <div className="rounded-xl border border-amber-500/30 bg-amber-500/10 p-3.5 sm:p-4 text-xs sm:text-sm text-foreground flex items-start gap-2.5">
              <span className="text-amber-600 dark:text-amber-400 font-bold shrink-0 mt-0.5">ℹ</span>
              <div className="space-y-1">
                <p className="font-bold text-amber-900 dark:text-amber-200">
                  সতর্কতা ও মেম্বারশিপ স্পষ্টীকরণ:
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  এই গাইডে পর্যালোচিত জাতীয় পর্যায়ের শীর্ষ ১০টি টারশিয়ারি হাসপাতালের কোনোটির সাথেই হেলথ ক্লাবের কোনো পার্টনারশিপ বা মেম্বার ডিসকাউন্ট চুক্তি নেই। হেলথ ক্লাবের ১০-৩০% মেম্বার ছাড়ের সুবিধা কঠোরভাবে শুধুমাত্র ফেনী সদর উপজেলায় অবস্থিত অনুমোদিত পার্টনার স্বাস্থ্যসেবা প্রতিষ্ঠানসমূহের মধ্যে সীমাবদ্ধ। ঢাকার এসব জাতীয় হাসপাতালে রোগীরা সরাসরি সংশ্লিষ্ট প্রতিষ্ঠানের নিজস্ব ফি ও নিয়মানুযায়ী চিকিৎসা গ্রহণ করবেন।
                </p>
              </div>
            </div>
          )}
          {post.slug === "specialized-hospitals-list-and-guide-bangladesh" && (
            <div className="rounded-xl border border-amber-500/30 bg-amber-500/10 p-3.5 sm:p-4 text-xs sm:text-sm text-foreground flex items-start gap-2.5">
              <span className="text-amber-600 dark:text-amber-400 font-bold shrink-0 mt-0.5">ℹ</span>
              <div className="space-y-1">
                <p className="font-bold text-amber-900 dark:text-amber-200">
                  সরকারি ভর্তুকি ও ফি স্পষ্টীকরণ:
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  এই গাইডে পর্যালোচিত ১২টি শীর্ষ জাতীয় প্রতিষ্ঠান বাংলাদেশ সরকারের স্বাস্থ্য ও পরিবার কল্যাণ মন্ত্রণালয়ের অধীনস্থ জাতীয় রেফারেল ইনস্টিটিউট। এগুলোতে আউটডোর টিকিটের ফি মাত্র ১০ থেকে ৩০ টাকা এবং চিকিৎসাসেবা সর্বোচ্চ সরকারি ভর্তুকিযুক্ত বা বিনামূল্যে প্রদান করা হয়। এসব সরকারি হাসপাতালে হেলথ ক্লাবের কোনো বেসরকারি মেম্বার ছাড় প্রযোজ্য নয়।
                </p>
              </div>
            </div>
          )}
          {post.slug === "bangladesh-government-hospitals-category-wise-guide" && (
            <div className="rounded-xl border border-amber-500/30 bg-amber-500/10 p-3.5 sm:p-4 text-xs sm:text-sm text-foreground flex items-start gap-2.5">
              <span className="text-amber-600 dark:text-amber-400 font-bold shrink-0 mt-0.5">ℹ</span>
              <div className="space-y-1">
                <p className="font-bold text-amber-900 dark:text-amber-200">
                  সরকারি স্বাস্থ্যসেবা ও ফি স্পষ্টীকরণ:
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  এই গাইডে পর্যালোচিত ৫টি স্তরের সরকারি স্বাস্থ্যসেবা ব্যবস্থা (কমিউনিটি ক্লিনিক থেকে জাতীয় বিশেষায়িত ইনস্টিটিউট) বাংলাদেশ সরকারের স্বাস্থ্য ও পরিবার কল্যাণ মন্ত্রণালয়ের অর্থায়নে পরিচালিত। এগুলোতে বহির্বিভাগ টিকিট ফি শূন্য থেকে সর্বোচ্চ ৩০ টাকা এবং সেবা রাষ্ট্রীয় ভর্তুকিযুক্ত। এসব সরকারি প্রতিষ্ঠানে হেলথ ক্লাবের কোনো বেসরকারি মেম্বার ছাড় প্রযোজ্য নয়।
                </p>
              </div>
            </div>
          )}
          <HospitalComparisonTable
            items={post.comparisonTable}
            titleBn={
              post.slug === "top-10-best-hospitals-in-bangladesh-guide"
                ? "একনজরে দেশের সেরা ১০টি হাসপাতালের তুলনামূলক তালিকা ও র‍্যাংকিং"
                : post.slug === "specialized-hospitals-list-and-guide-bangladesh"
                ? "একনজরে দেশের সব বিশেষায়িত সরকারি হাসপাতালের তুলনামূলক তালিকা (১২টি শীর্ষ প্রতিষ্ঠান)"
                : post.slug === "bangladesh-government-hospitals-category-wise-guide"
                ? "একনজরে সরকারি হাসপাতালের ৫টি প্রধান ক্যাটাগরির তুলনামূলক তালিকা"
                : isSingleGovtHospital && post.facilityLabelBn
                ? `একনজরে ${post.facilityLabelBn}-এর তুলনামূলক তালিকা`
                : isSingleGovtHospital
                ? "একনজরে প্রধান ক্লিনিক্যাল উইং ও জরুরি ব্লকের তুলনামূলক তালিকা"
                : undefined
            }
            benefitColumnTitle={
              post.slug === "top-10-best-hospitals-in-bangladesh-guide"
                ? "ভর্তি ও পেমেন্ট টিয়ার"
                : post.slug === "specialized-hospitals-list-and-guide-bangladesh" ||
                  post.slug === "bangladesh-government-hospitals-category-wise-guide" ||
                  isSingleGovtHospital
                ? "সরকারি টিকিট ও ফি"
                : undefined
            }
          />
        </section>
      )}

      {/* Hospital / Upazila Reviews */}
      {post.hospitals && post.hospitals.length > 0 && (
        <section id="hospital-reviews" className="scroll-mt-24 space-y-6">
          <div>
            <h2 className="font-heading text-xl sm:text-2xl font-bold text-foreground">
              {`${reviewsNumStr}${isUpazila
                ? `কোথায় সেবা পাবেন: উপজেলার ${toBanglaNums(post.hospitals.length)}টি শীর্ষ হাসপাতাল ও ক্লিনিকের পূর্ণাঙ্গ পর্যালোচনা`
                : isIcu
                ? "কোথায় সেবা পাবেন: ফেনীর শীর্ষ আইসিইউ, সিসিইউ ও নিওনেটাল হাসপাতালের পর্যালোচনা"
                : isStrokeCardiac
                ? "কোথায় সেবা পাবেন: ফেনীর শীর্ষ স্ট্রোক ও কার্ডিয়াক ইমার্জেন্সি চিকিৎসাকেন্দ্রের পর্যালোচনা"
                : isHomeCare
                ? "কোথায় সেবা পাবেন: ফেনীর শীর্ষ হোম স্যাম্পল ও নার্সিং কেয়ার প্রতিষ্ঠানের পর্যালোচনা"
                : isOxygen
                ? "কোথায় সেবা পাবেন: ফেনীর শীর্ষ অক্সিজেন সিলিন্ডার ও হোম ভেন্টিলেটর প্রদানকারী প্রতিষ্ঠানের পর্যালোচনা"
                : isDengueTyphoid
                ? "কোথায় সেবা পাবেন: ফেনীর শীর্ষ ডেঙ্গু ও টাইফয়েড চিকিৎসাকেন্দ্রের পর্যালোচনা"
                : post.slug === "top-10-best-hospitals-in-bangladesh-guide"
                ? "কোথায় সেবা পাবেন: দেশের সেরা ১০টি টারশিয়ারি হাসপাতালের বিস্তারিত পর্যালোচনা ও ভর্তি গাইড"
                : post.slug === "specialized-hospitals-list-and-guide-bangladesh"
                ? "কোথায় সেবা পাবেন: অঙ্গ ও রোগভিত্তিক ১২টি শীর্ষ জাতীয় বিশেষায়িত ইনস্টিটিউটের পূর্ণাঙ্গ পর্যালোচনা"
                : post.slug === "bangladesh-government-hospitals-category-wise-guide"
                ? "কোথায় সেবা পাবেন: ৫টি সরকারি স্বাস্থ্য টিয়ারের বিস্তারিত পর্যালোচনা ও আউটডোর সেবা গাইড"
                : isSingleGovtHospital
                ? `কোথায় সেবা পাবেন: ${post.facilityLabelBn ? `${post.facilityLabelBn}-এর পূর্ণাঙ্গ পর্যালোচনা ও ওয়ার্ড গাইড` : `হাসপাতালের ${toBanglaNums(post.hospitals.length)}টি প্রধান ক্লিনিক্যাল উইং ও ইউনিটের পর্যালোচনা`}`
                : post.slug === "feni-hospital-and-clinic-list"
                ? `কোথায় সেবা পাবেন: ফেনীর প্রধান ${toBanglaNums(post.hospitals.length)}টি হাসপাতাল ও চিকিৎসাকেন্দ্রের বিস্তারিত পর্যালোচনা`
                : "কোথায় সেবা পাবেন: ফেনীর সেরা ১০টি হাসপাতালের পূর্ণাঙ্গ পর্যালোচনা"}`}
            </h2>
            <p className="text-xs sm:text-sm text-muted-foreground mt-1 leading-relaxed">
              {isIcu
                ? "প্রতিটি হাসপাতালের শয্যা সংখ্যা, আইসিইউ/সিসিইউ/এনআইসিইউ প্রযুক্তি, ভেন্টিলেটর, সেন্ট্রাল অক্সিজেন ও মেম্বার ছাড়ের তথ্য।"
                : isStrokeCardiac
                ? "প্রতিটি প্রতিষ্ঠানের জরুরি ট্রাইয়েজ, সার্বক্ষণিক সিসিইউ/এইচডিইউ, সিটি স্ক্যান সুবিধা, হটলাইন ও পার্টনার ছাড়ের তথ্য।"
                : isHomeCare
                ? "প্রতিটি প্রতিষ্ঠানের হোম স্যাম্পল কালেকশন, অন-কল নার্সিং সেবা, ক্যাথেটার, ক্ষত ড্রেসিং ও মেম্বার ছাড়ের তথ্য।"
                : isOxygen
                ? "প্রতিটি প্রতিষ্ঠানের অক্সিজেন রিফিল, ২৪/৭ হোম ডেলিভারি, কনসেনট্রেটর, বাইপ্যাপ সেটআপ, হটলাইন ও মেম্বার ছাড়ের তথ্য।"
                : post.slug === "top-10-best-hospitals-in-bangladesh-guide"
                ? "প্রতিটি হাসপাতালের শয্যা সংখ্যা, ২৪/৭ আইসিইউ/সিসিইউ প্রস্তুতি, সেন্টার অব এক্সিলেন্স বিভাগ, জরুরি হটলাইন ও ভর্তি ফি টিয়ারের বিস্তারিত তথ্য।"
                : post.slug === "specialized-hospitals-list-and-guide-bangladesh"
                ? "প্রতিটি জাতীয় ইনস্টিটিউটের শয্যা সংখ্যা, বহির্বিভাগ টিকিটের সময় ও ফি (৳১০-৳৩০), বিশেষায়িত ল্যাব ও অপারেশন থিয়েটার, ইনডোর ভর্তি ও জরুরি হটলাইনের তথ্য।"
                : post.slug === "bangladesh-government-hospitals-category-wise-guide"
                ? "প্রতিটি সরকারি স্বাস্থ্য টিয়ারের শয্যা সংখ্যা, আউটডোর টিকিটের নিয়ম (০-৩০ টাকা), জরুরি ইনডোর ভর্তি, বিনামূল্যে ওষুধ সরবরাহ ও রেফারেল প্রোটোকলের তথ্য।"
                : isSingleGovtHospital
                ? "প্রতিটি ক্লিনিক্যাল উইংয়ের বহির্বিভাগ সময়সূচি, সরকারি টিকিট ফি (৳১০), জরুরি সেবা কার্যক্রম ও ইনডোর ওয়ার্ডের বিস্তারিত তথ্য।"
                : post.slug === "feni-hospital-and-clinic-list"
                ? "ফেনী শহরের প্রধান সরকারি ও বেসরকারি হাসপাতাল, অফিসিয়াল পার্টনার চিকিৎসাকেন্দ্র এবং ডায়াগনস্টিক কমপ্লেক্সের সুযোগ-সুবিধা ও মেম্বার ছাড়ের তথ্য।"
                : isDengueTyphoid
                ? "প্রতিটি প্রতিষ্ঠানের ডেঙ্গু বেড, স্ট্যাট প্লাটিলেট কাউন্ট, এনএস১ ও টাইফয়েড কালচার সুবিধা, হটলাইন ও মেম্বার ছাড়ের তথ্য।"
                : "প্রতিটি হাসপাতালের শয্যা সংখ্যা, আইসিইউ সুবিধা, বিশেষজ্ঞ ডাক্তার, যোগাযোগের নম্বর ও ডিসকাউন্ট তথ্য।"}
            </p>
          </div>

          <div className="space-y-8">
            {post.hospitals.map((hospital) => (
              <HospitalReviewCard
                key={hospital.rank}
                hospital={hospital}
              />
            ))}
          </div>
        </section>
      )}

      {/* Specialized Care Pricing Tables (Modularized for performance & strict 500-line limit) */}
      <BlogSpecialtyPriceTables post={post} pricingNum={pricingNum} />

      {/* Contextual Diagnostic Referral Section for Doctor & Hospital Hubs (TODO-533) */}
      {(isDoctorArticle || isHospitalArticle) && (
        <BlogDiagnosticReferralSection
          post={post}
          departmentId={targetDept}
          isHospitalArticle={isHospitalArticle}
        />
      )}

      {/* Emergency Care Specialized Sections: Pharmacies, Blood Banks & Ambulances */}
      <BlogEmergencyCareSections
        post={post}
        matrixNum={matrixNum}
        reviewsNum={reviewsNum}
        pricingNum={pricingNum}
      />
    </>
  );
}
