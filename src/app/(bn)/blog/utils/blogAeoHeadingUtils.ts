import { BlogPost } from "@/types/blog";
import { toBanglaNums } from "@/lib/utils";

/**
 * Strips existing numeric prefixes and bullet punctuation like "১. ", "২. ", " - "
 */
export function cleanSectionTitle(rawTitle?: string): string {
  if (!rawTitle) return "";
  return rawTitle
    .replace(/^[০-৯১-৯\d]+[\.\s\:\-—]*/, "")
    .replace(/^একনজরে\s*/, "")
    .trim();
}

/**
 * Standardizes overview heading to conversational voice query in Bengali ("কী" & "কেন")
 */
export function formatAeoOverviewHeading(slug: string, rawTitle?: string): string {
  const clean = cleanSectionTitle(rawTitle);

  if (clean.includes("কী") && clean.includes("কেন")) {
    return clean;
  }

  if (slug === "feni-medical-test-price-list") {
    return "ফেনীতে ডায়াগনস্টিক ও প্যাথলজি টেস্ট কী এবং কেন করাবেন?";
  }
  if (slug === "feni-doctor-serial-appointment-guide") {
    return "ফেনীতে বিশেষজ্ঞ ডাক্তার সিরিয়াল কী এবং কেন সঠিক সময়ে নেওয়া জরুরি?";
  }
  if (slug === "best-dental-specialists-in-feni") {
    return "ফেনীতে আধুনিক ডেন্টাল কেয়ার কী এবং কেন বিশেষজ্ঞ দন্ত চিকিৎসক দেখানো প্রয়োজন?";
  }
  if (slug === "feni-hospital-road-ss-k-road-chamber-hub-guide") {
    return "হাসপাতাল রোড ও এসএসকে রোড স্বাস্থ্যসেবা করিডোর কী এবং কেন গুরুত্বপূর্ণ?";
  }
  if (slug === "feni-trunk-road-mizan-road-clinic-pharmacy-hub-guide") {
    return "ট্রাঙ্ক রোড ও মিজান রোড স্বাস্থ্যসেবা হাব কী এবং কেন প্রয়োজন?";
  }
  if (slug === "best-10-hospitals-in-feni") {
    return "ফেনী সদর ও জেলার হাসপাতাল স্বাস্থ্যসেবা পরিকাঠামো কী এবং কেন গুরুত্বপূর্ণ?";
  }
  if (slug === "feni-sadar-hospital-guide") {
    return "ফেনী ২৫০ শয্যা আধুনিক সদর হাসপাতালের সরকারি স্বাস্থ্যসেবা কী এবং কেন গুরুত্বপূর্ণ?";
  }
  if (slug === "feni-diabetic-hospital-guide") {
    return "ফেনী ডায়াবেটিক হাসপাতালের বিশেষায়িত চিকিৎসাসেবা কী এবং কেন গুরুত্বপূর্ণ?";
  }
  if (slug === "feni-ambulance-and-oxygen-service-guide") {
    return "ফেনীতে জরুরি অ্যাম্বুলেন্স ও অক্সিজেন সিলিন্ডার সেবা কী এবং কেন প্রয়োজন?";
  }
  if (slug === "10-emergency-drugs-name-and-uses-bangladesh-guide") {
    return "জরুরি জীবনরক্ষাকারী ওষুধ কী এবং কেন এগুলোর সঠিক ব্যবহার জানা জীবন-মরণ বিষয়?";
  }
  if (slug === "top-10-best-hospitals-in-bangladesh-guide") {
    return "বাংলাদেশে টারশিয়ারি স্বাস্থ্যসেবা কী এবং কেন সেরা হাসপাতাল নির্বাচন গুরুত্বপূর্ণ?";
  }
  if (slug === "specialized-hospitals-list-and-guide-bangladesh") {
    return "বিশেষায়িত সরকারি স্বাস্থ্য ইনস্টিটিউট কী এবং কেন এদের চিকিৎসা পরিকাঠামো অনন্য?";
  }
  if (slug === "bangladesh-government-hospitals-category-wise-guide") {
    return "সরকারি ৫-স্তরের স্বাস্থ্য পরিকাঠামো কী এবং কেন সঠিক হাসপাতাল নির্বাচন জরুরি?";
  }
  if (slug === "feni-blood-bank-and-donors-guide" || slug.includes("blood")) {
    return "ফেনীতে জরুরি রক্ত পরিসঞ্চালন ও নিরাপদ রক্তদাতা নেটওয়ার্ক কী এবং কেন প্রয়োজন?";
  }
  if (slug === "24-hour-pharmacy-in-feni" || slug.includes("pharmacy")) {
    return "ফেনীতে ২৪ ঘণ্টা জরুরি ফার্মেসি ও ওষুধ ডেলিভারি কী এবং কেন প্রয়োজন?";
  }
  if (slug.includes("healthcare-guide") || slug.includes("patient-guide")) {
    return "উপজেলায় প্রাথমিক স্বাস্থ্যসেবা কী এবং কখন ফেনী সদর রেফারেল প্রয়োজন?";
  }

  // General medical / diagnostic topic
  const subject = clean.replace(/পরিকাঠামো|প্রেক্ষাপট|পটভূমি/g, "").trim();
  return `${subject || "স্বাস্থ্য পরীক্ষা ও চিকিৎসা"} কী এবং কেন প্রয়োজন?`;
}

/**
 * Standardizes comparison matrix heading to conversational voice query ("কোথায় করাবেন")
 */
export function formatAeoMatrixHeading(rawTitle: string): string {
  const clean = cleanSectionTitle(rawTitle);
  if (clean.startsWith("কোথায়")) {
    return clean;
  }
  return `কোথায় করাবেন: একনজরে ফেনীর শীর্ষ ${clean} সুবিধা তুলনা`;
}

/**
 * Standardizes facility reviews heading to conversational voice query ("কোথায় করাবেন" / "কোথায় সেবা পাবেন")
 */
export function formatAeoReviewsHeading(rawTitle: string): string {
  const clean = cleanSectionTitle(rawTitle);
  if (clean.startsWith("কোথায়")) {
    return clean;
  }
  return `কোথায় করাবেন: ${clean}`;
}

/**
 * Standardizes price table heading to conversational voice query ("খরচ কত")
 */
export function formatAeoPriceHeading(rawTitle?: string): string {
  const clean = cleanSectionTitle(rawTitle);
  if (!clean) return "খরচ কত: ফেনীতে স্বাস্থ্যসেবা ও ডায়াগনস্টিক টেস্টের মূল্যতালিকা";
  if (clean.startsWith("খরচ কত")) {
    return clean;
  }
  return `খরচ কত: ${clean}`;
}

/**
 * Standardizes selection guide heading to conversational voice query ("কীভাবে")
 */
export function formatAeoSelectionHeading(rawTitle?: string): string {
  const clean = cleanSectionTitle(rawTitle);
  if (!clean) return "কীভাবে নির্বাচন করবেন: নির্ভরযোগ্য স্বাস্থ্যসেবা প্রতিষ্ঠান বাছাইয়ের ৫টি উপায়";
  if (clean.startsWith("কীভাবে")) {
    return clean;
  }
  return `কীভাবে নির্বাচন করবেন: ${clean}`;
}

/**
 * Standardizes emergency directory heading to conversational voice query ("কখন জরুরি বিভাগে যাবেন")
 */
export function formatAeoEmergencyHeading(rawTitle?: string): string {
  const clean = cleanSectionTitle(rawTitle);
  if (!clean) return "কখন জরুরি বিভাগে যাবেন: ফেনীর জরুরি স্বাস্থ্য লক্ষণ ও ২৪ ঘণ্টা হটলাইন";
  if (clean.startsWith("কখন জরুরি বিভাগে যাবেন")) {
    return clean;
  }
  return `কখন জরুরি বিভাগে যাবেন: ${clean}`;
}

/**
 * Standardizes specialist doctor heading to conversational voice query ("কোথায় দেখাবেন")
 */
export function formatAeoDoctorHeading(rawTitle?: string): string {
  const clean = cleanSectionTitle(rawTitle);
  if (!clean) return "কোথায় দেখাবেন: ফেনীর শীর্ষ বিশেষজ্ঞ ডাক্তারদের তালিকা ও চেম্বার শিডিউল";
  if (clean.startsWith("কোথায়")) {
    return clean;
  }
  return `কোথায় দেখাবেন: ${clean}`;
}

/**
 * Standardizes chamber hubs heading to conversational voice query ("কোথায় চেম্বার পাবেন")
 */
export function formatAeoChamberHubHeading(rawTitle?: string): string {
  const clean = cleanSectionTitle(rawTitle);
  if (!clean) return "কোথায় চেম্বার পাবেন: ফেনীর প্রধান ডাক্তার চেম্বার ও ক্লিনিক্যাল হাবসমূহ";
  if (clean.startsWith("কোথায়")) {
    return clean;
  }
  return `কোথায় চেম্বার পাবেন: ${clean}`;
}

/**
 * Standardizes booking guide heading to conversational voice query ("কীভাবে")
 */
export function formatAeoBookingHeading(rawTitle?: string): string {
  const clean = cleanSectionTitle(rawTitle);
  if (!clean) return "কীভাবে সিরিয়াল নিবেন: বিশেষজ্ঞ ডাক্তারের অ্যাপয়েন্টমেন্ট ও সিরিয়াল বুকিং নিয়ম";
  if (clean.startsWith("কীভাবে")) {
    return clean;
  }
  return `কীভাবে সিরিয়াল নিবেন: ${clean}`;
}

/**
 * Self-contained 1-2 sentence direct answer for Overview (answering "কী" and "কেন")
 */
export function getOverviewDirectAnswer(post: BlogPost): string {
  if (post.geoAnswerCapsule?.directAnswerBn) {
    return post.geoAnswerCapsule.directAnswerBn;
  }
  return `ফেনী সদরে ${post.titleBn} সম্পর্কিত সঠিক চিকিৎসা ও নির্ভরযোগ্য ডায়াগনস্টিক পরীক্ষার জন্য বিএমডিসি নিবন্ধিত বিশেষজ্ঞ চিকিৎসক এবং ডিজিএইচএস অনুমোদিত প্রতিষ্ঠান সক্রিয় রয়েছে। হেলথ ক্লাবের নিবন্ধিত পার্টনার হাসপাতাল ও ডায়াগনস্টিক সেন্টারে মেম্বারশিপ কার্ড দেখালে নির্ধারিত ফি-এর উপর নিশ্চিত ১০-৩০% বিশেষ ছাড় পাওয়া যায়।`;
}

/**
 * Self-contained 1-2 sentence direct answer for Comparison Matrix
 */
export function getMatrixDirectAnswer(post?: BlogPost): string {
  if (post?.slug === "top-10-best-hospitals-in-bangladesh-guide") {
    return "বাংলাদেশে জটিল ও বিশেষায়িত চিকিৎসার জন্য জেসিআই অ্যাক্রিডিটেড প্রাইভেট টারশিয়ারি হাসপাতাল এবং জাতীয় পর্যায়ের শীর্ষ সরকারি মেডিকেল বিশ্ববিদ্যালয় ও ইনস্টিটিউটগুলো প্রধান ভরসাস্থল। শয্যা সংখ্যা, আইসিইউ সক্ষমতা ও জরুরি সেবার ভিত্তিতে শীর্ষ ১০টি হাসপাতালের তুলনামূলক বিশ্লেষণ নিচে দেওয়া হলো।";
  }
  if (post?.slug === "specialized-hospitals-list-and-guide-bangladesh") {
    return "বাংলাদেশে অঙ্গ ও জটিল রোগভিত্তিক চিকিৎসার জন্য ১২টি জাতীয় শীর্ষ সরকারি ইনস্টিটিউট রয়েছে, যেখানে ১০ থেকে ৩০ টাকার টিকিটে দেশের সর্বোচ্চ অধ্যাপক পর্যায়ের চিকিৎসা ও বিনামূল্যে/ভর্তুকিযুক্ত ওষুধ-অস্ত্রোপচার সেবা পাওয়া যায়। একনজরে ১২টি বিশেষায়িত ইনস্টিটিউটের তুলনামূলক তালিকা নিচে বিশ্লেষণ করা হলো।";
  }
  if (post?.slug === "bangladesh-government-hospitals-category-wise-guide") {
    return "বাংলাদেশের সরকারি চিকিৎসাব্যবস্থা গ্রামীণ কমিউনিটি ক্লিনিক থেকে শুরু করে জাতীয় বিশেষায়িত ইনস্টিটিউট পর্যন্ত ৫টি স্তরে বিভক্ত। টিকিট ফি, শয্যা সক্ষমতা, জরুরি ক্যাজুয়ালটি ও রেফারেল সুবিধার ভিত্তিতে ৫টি ক্যাটাগরির তুলনামূলক বিশ্লেষণ নিচে দেওয়া হলো।";
  }
  const isGovtHospital = /^(dhaka-medical|shaheed-suhrawardy|sir-salimullah|mugda-medical|national-|chittagong-|sylhet-|rajshahi-|mymensingh-|sher-e-bangla-|rangpur-|bangladesh-shishu|sheikh-hasina|bsmmu|nitor|birdem)/i.test(post?.slug || "");
  if (isGovtHospital) {
    return "হাসপাতালের বহির্বিভাগ (OPD), ২৪/৭ জরুরি ক্যাজুয়ালটি, সাধারণ ফ্রি ওয়ার্ড এবং ক্রিটিক্যাল কেয়ার ইউনিটের শয্যা সক্ষমতা, সরকারি টিকিট ফি ও ইনডোর সুবিধা একনজরে বিশ্লেষণ করা হলো।";
  }
  const topic = post?.titleBn ? ` ${post.titleBn}-এর জন্য` : "";
  return `ফেনী সদর ও পার্শ্ববর্তী উপজেলার রোগীদের জন্য${topic} আধুনিক প্রযুক্তি, সার্বক্ষণিক ইমার্জেন্সি সাপোর্ট ও হেলথ ক্লাব মেম্বার সুবিধার ভিত্তিতে শীর্ষ প্রতিষ্ঠানগুলোর তুলনামূলক বিবরণ নিচে বিশ্লেষণ করা হলো।`;
}

/**
 * Self-contained 1-2 sentence direct answer for Facility Reviews
 */
export function getReviewsDirectAnswer(post?: BlogPost): string {
  if (post?.slug === "top-10-best-hospitals-in-bangladesh-guide") {
    return "সঠিক হাসপাতাল বাছাইয়ে প্রতিটি প্রতিষ্ঠানের সেন্টার অব এক্সিলেন্স বিভাগ, ২৪/৭ আইসিইউ/সিসিইউ ও ক্যাথল্যাব প্রস্তুতি, কেবিন ও বেড সুবিধা এবং জরুরি ভর্তির হটলাইন নিচে বিস্তারিত তুলে ধরা হলো।";
  }
  if (post?.slug === "specialized-hospitals-list-and-guide-bangladesh") {
    return "প্রতিটি জাতীয় ইনস্টিটিউটের আউটডোর টিকিট কাউন্টার খোলার সময়, শয্যা সক্ষমতা, সার্বক্ষণিক জরুরি ইউনিট, জটিল সার্জারি সুবিধা ও যোগাযোগের ফোন নম্বর নিচে বিস্তারিত পর্যালোচনা করা হলো।";
  }
  if (post?.slug === "bangladesh-government-hospitals-category-wise-guide") {
    return "প্রতিটি সরকারি স্বাস্থ্য টিয়ারের শয্যা সংখ্যা, আউটডোর টিকিটের নিয়ম (০-৩০ টাকা), জরুরি ইনডোর ভর্তি, বিনামূল্যে ওষুধ সরবরাহ ও রেফারেল প্রোটোকল নিচে বিস্তারিত তুলে ধরা হলো।";
  }
  const isGovtHospital = /^(dhaka-medical|shaheed-suhrawardy|sir-salimullah|mugda-medical|national-|chittagong-|sylhet-|rajshahi-|mymensingh-|sher-e-bangla-|rangpur-|bangladesh-shishu|sheikh-hasina|bsmmu|nitor|birdem)/i.test(post?.slug || "");
  if (isGovtHospital) {
    return "প্রতিটি ক্লিনিক্যাল উইংয়ের বহির্বিভাগ সময়সূচি, সরকারি টিকিট ফি (৳১০), জরুরি সেবা কার্যক্রম ও ইনডোর ওয়ার্ডের বিস্তারিত তথ্য নিচে তুলে ধরা হলো।";
  }
  const topic = post?.titleBn ? `${post.titleBn} সংক্রান্ত ` : "";
  return `নির্ভরযোগ্য সেবা নিশ্চিত করতে প্রতিটি প্রতিষ্ঠানের উন্নত মেশিনের সক্ষমতা, অভিজ্ঞ চিকিৎসক ও টেকনোলজিস্ট প্যানেল, সঠিক অবস্থান এবং ${topic}হেলথ ক্লাব মেম্বারদের জন্য প্রযোজ্য ১০-৩০% ছাড়ের বিস্তারিত তথ্য নিচে তুলে ধরা হলো।`;
}

/**
 * Self-contained 1-2 sentence direct answer for Doctor Specialists
 */
export function getDoctorDirectAnswer(post?: BlogPost): string {
  const topic = post?.titleBn ? `${post.titleBn} সম্পর্কিত ` : "";
  return `ফেনী সদর হাসপাতাল রোড, এসএসকে রোড ও ট্রাঙ্ক রোডের প্রধান চেম্বারগুলোতে ${topic}বিএমডিসি নিবন্ধিত অভিজ্ঞ বিশেষজ্ঞ চিকিৎসকরা নিয়মিত রোগী দেখেন; সিরিয়াল নিশ্চিত করতে নির্ধারিত হটলাইনে সরাসরি যোগাযোগ করুন।`;
}

/**
 * Self-contained 1-2 sentence direct answer for Chamber Hubs
 */
export function getChamberHubDirectAnswer(post?: BlogPost): string {
  const topic = post?.titleBn ? `${post.titleBn} সেবার জন্য ` : "";
  return `ফেনী শহরের প্রধান বাণিজ্যিক স্বাস্থ্য করিডোরগুলোতে ${topic}পর্যাপ্ত পার্কিং, জরুরি ফার্মেসি ও একাধিক বিশেষজ্ঞের চেম্বার একই এলাকায় সহজলভ্য রয়েছে।`;
}

/**
 * Self-contained 1-2 sentence direct answer for Doctor Booking
 */
export function getBookingDirectAnswer(post?: BlogPost): string {
  const topic = post?.titleBn ? `${post.titleBn} সংক্রান্ত ` : "";
  return `চেম্বারে অযথা দীর্ঘ অপেক্ষা এড়াতে সকাল ৮টা থেকে ১০টার মধ্যে উল্লেখিত সিরিয়াল হটলাইনে সরাসরি কল দিয়ে ${topic}অ্যাপয়েন্টমেন্ট কনফার্ম করুন অথবা হেলথ ক্লাবের পেশেন্ট হেল্পডেস্কের সহায়তা নিন।`;
}

/**
 * Self-contained 1-2 sentence direct answer for Price Tables
 */
export function getPriceDirectAnswer(post?: BlogPost): string {
  const topic = post?.titleBn ? `${post.titleBn}-এর ` : "";
  return `ফেনী সদরের অনুমোদিত ডায়াগনস্টিক ল্যাব ও ক্লিনিকে ${topic}প্রমিত সাধারণ বাজার ফি প্রযোজ্য হলেও হেলথ ক্লাব মেম্বারশিপ কার্ড দেখালে নিশ্চিত ১০-৩০% বিশেষ ছাড় পাওয়া যায়।`;
}

/**
 * Self-contained 1-2 sentence direct answer for Selection Guide
 */
export function getSelectionDirectAnswer(post?: BlogPost): string {
  const topic = post?.titleBn ? `${post.titleBn}-এর ` : "";
  return `সঠিক ও নিরাপদ চিকিৎসাসেবা পেতে ${topic}আধুনিক মেশিনের মান, বিএমডিসি নিবন্ধিত চিকিৎসকের সার্বক্ষণিক উপস্থিতি, স্বাস্থ্যবিধি ও চিকিৎসা খরচের স্বচ্ছতা নিশ্চিত করে প্রতিষ্ঠান নির্বাচন করুন।`;
}

/**
 * Self-contained 1-2 sentence direct answer for Emergency Directory
 */
export function getEmergencyDirectAnswer(post?: BlogPost): string {
  const topic = post?.titleBn ? `(${post.titleBn}) ` : "";
  return `হঠাৎ তীব্র বুকে ব্যথা, শ্বাসকষ্ট, স্ট্রোকের লক্ষণ বা গুরুতর ট্রমার ক্ষেত্রে ${topic}ঘরে অপেক্ষা না করে অবিলম্বে ফেনী সদর হাসপাতাল জরুরি বিভাগ বা নিচের ২৪ ঘণ্টা ইমার্জেন্সি হটলাইনে যোগাযোগ করুন।`;
}

/**
 * Checks whether a blog post includes any specialized pricing or diagnostic table
 */
export function checkHasPricingGuide(post: BlogPost): boolean {
  return Boolean(
    post.diagnosticTestPricingBn ||
    post.dentalProcedurePricingBn ||
    post.physiotherapyTreatmentPricingBn ||
    post.maternityCarePricingBn ||
    post.cardiacCarePricingBn ||
    post.kidneyCarePricingBn ||
    post.pediatricCarePricingBn ||
    post.skinCarePricingBn ||
    post.eyeCarePricingBn ||
    post.orthopedicCarePricingBn ||
    post.entCarePricingBn ||
    post.surgicalCarePricingBn ||
    post.neurologyCarePricingBn ||
    post.diabetesCarePricingBn ||
    post.psychiatryCarePricingBn ||
    post.sadarHospitalPricingBn ||
    post.diabeticHospitalPricingBn ||
    post.criticalCarePricingBn ||
    post.strokeCardiacPricingBn ||
    post.homeCarePricingBn ||
    post.oxygenPricingBn ||
    post.dengueTyphoidPricingBn ||
    post.pharmacyCarePricingBn ||
    post.bloodCarePricingBn ||
    post.ambulanceCarePricingBn ||
    post.upazilaCarePricingBn
  );
}

export interface BlogSectionNumbers {
  matrixNum: number;
  reviewsNum: number;
  doctorNum: number;
  hubNum: number;
  bookingNum: number;
  pricingNum: number;
  overviewNum: number;
  selectionNum: number;
  emergencyNum: number;
  faqNum: number;
}

/**
 * Dynamically computes 1-indexed sequential section numbers across any blog post.
 * Guarantees zero gaps and consistent layout order (Core Data First -> In-depth Overview Later).
 */
export function getBlogSectionNumbers(post: BlogPost): BlogSectionNumbers {
  const isUpazila = Boolean(
    post.slug.includes("healthcare-guide") || post.slug.includes("patient-guide")
  );
  const hasDoctorGroups = Boolean(post.doctorGroups && post.doctorGroups.length > 0);
  const hasChamberHubs = Boolean(post.chamberHubsBn && post.chamberHubsBn.length > 0);
  const hasBookingGuide = Boolean(post.bookingGuideBn);
  const hasPricing = checkHasPricingGuide(post);
  const hasMatrix = Boolean(
    (post.comparisonTable && post.comparisonTable.length > 0) ||
    (post.diagnosticComparisonTable && post.diagnosticComparisonTable.length > 0) ||
    (post.dentalComparisonTable && post.dentalComparisonTable.length > 0) ||
    (post.physiotherapyComparisonTable && post.physiotherapyComparisonTable.length > 0) ||
    (post.pharmacyComparisonTable && post.pharmacyComparisonTable.length > 0) ||
    (post.bloodBankComparisonTable && post.bloodBankComparisonTable.length > 0) ||
    (post.ambulanceComparisonTable && post.ambulanceComparisonTable.length > 0)
  );
  const hasReviews = Boolean(
    (post.hospitals && post.hospitals.length > 0) ||
    (post.diagnosticCenters && post.diagnosticCenters.length > 0) ||
    (post.dentalClinics && post.dentalClinics.length > 0) ||
    (post.physiotherapyCenters && post.physiotherapyCenters.length > 0) ||
    (post.pharmacies && post.pharmacies.length > 0) ||
    (post.bloodBanks && post.bloodBanks.length > 0) ||
    (post.ambulances && post.ambulances.length > 0)
  );

  let currentNumber = 1;

  let matrixNum = 0;
  let reviewsNum = 0;
  let doctorNum = 0;
  let hubNum = 0;
  let bookingNum = 0;
  let pricingNum = 0;

  if (isUpazila) {
    if (hasDoctorGroups) doctorNum = currentNumber++;
    if (hasChamberHubs) hubNum = currentNumber++;
    if (hasBookingGuide) bookingNum = currentNumber++;
    if (hasMatrix) matrixNum = currentNumber++;
    if (hasReviews) reviewsNum = currentNumber++;
    if (hasPricing) pricingNum = currentNumber++;
  } else if (hasDoctorGroups) {
    doctorNum = currentNumber++;
    if (hasChamberHubs) hubNum = currentNumber++;
    if (hasBookingGuide) bookingNum = currentNumber++;
    if (hasPricing) pricingNum = currentNumber++;
  } else {
    // Hospital / Diagnostic / Dental / Physio / Pure price list / Emergency
    if (hasMatrix) matrixNum = currentNumber++;
    if (hasReviews) reviewsNum = currentNumber++;
    if (hasPricing) pricingNum = currentNumber++;
    if (hasBookingGuide) bookingNum = currentNumber++;
  }

  const overviewNum = currentNumber++;
  const selectionNum = post.selectionGuideBn ? currentNumber++ : 0;
  const emergencyNum = post.emergencyDirectoryBn ? currentNumber++ : 0;
  const faqNum = currentNumber++;

  return {
    matrixNum,
    reviewsNum,
    doctorNum,
    hubNum,
    bookingNum,
    pricingNum,
    overviewNum,
    selectionNum,
    emergencyNum,
    faqNum,
  };
}

/**
 * Strips existing numeric prefixes and prepends dynamic 1-indexed Bengali section numeral
 */
export function formatNumberedTitle(title: string, secNum?: number): string {
  const cleanTitle = title.replace(/^[০-৯১-৯\d]+[\.\:\-—\s]+/, "").trim();
  const numStr = secNum ? `${toBanglaNums(secNum)}. ` : "";
  return `${numStr}${cleanTitle}`;
}

