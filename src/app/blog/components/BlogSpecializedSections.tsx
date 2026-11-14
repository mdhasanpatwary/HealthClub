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
} from "@/app/blog/utils/blogDiagnosticMetadata";
import {
  formatAeoMatrixHeading,
  formatAeoReviewsHeading,
  getMatrixDirectAnswer,
} from "@/app/blog/utils/blogAeoHeadingUtils";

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
              : post.slug === "feni-hospital-and-clinic-list"
              ? "কোথায় চিকিৎসা নেবেন: একনজরে ফেনীর সকল হাসপাতাল, ক্লিনিক ও ডায়াগনস্টিক সেন্টারের তুলনামূলক তালিকা (৫০+ প্রতিষ্ঠান)"
              : "কোথায় করাবেন: একনজরে ফেনীর সেরা ১০ হাসপাতালের তুলনামূলক তালিকা"}`}
          </h2>
          <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
            {getMatrixDirectAnswer(post)}
          </p>
          <HospitalComparisonTable items={post.comparisonTable} />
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
