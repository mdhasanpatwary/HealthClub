export interface DiagnosticDoctorReferral {
  departmentId: string;
  departmentNameBn: string;
  departmentUrl: string;
  guideSlug: string;
  guideTitleBn: string;
  specialistTitleBn: string;
  badgeBn: string;
  headingBn: string;
  subheadingBn: string;
  keyIndicationsBn: string[];
  ctaPromptBn: string;
}

export const DEFAULT_DIAGNOSTIC_REFERRAL: DiagnosticDoctorReferral = {
  departmentId: "medicine",
  departmentNameBn: "মেডিসিন ও সাধারণ স্বাস্থ্য",
  departmentUrl: "/consultants/department/medicine",
  guideSlug: "best-medicine-doctor-in-feni",
  guideTitleBn: "ফেনীর সেরা মেডিসিন ডাক্তার তালিকা ও চেম্বার গাইড",
  specialistTitleBn: "ফেনীর সেরা মেডিসিন বিশেষজ্ঞ",
  badgeBn: "রিপোর্ট মূল্যায়ন ও বিশেষজ্ঞ পরামর্শ",
  headingBn: "রিপোর্ট দেখানোর জন্য ফেনীর বিশেষজ্ঞ ডাক্তার খুঁজছেন?",
  subheadingBn:
    "টেস্ট রিপোর্টে কোনো অস্বাভাবিকতা থাকলে সঠিক রোগ নির্ণয় ও দ্রুত চিকিৎসার জন্য ফেনী সদর হাসপাতালের অভিজ্ঞ মেডিসিন বিশেষজ্ঞের পরামর্শ নিন।",
  keyIndicationsBn: [
    "রিপোর্টে যেকোনো প্যারামিটার স্বাভাবিক মাত্রার বাইরে থাকলে",
    "দীর্ঘস্থায়ী জ্বর, শারীরিক দুর্বলতা বা হঠাৎ ওজন পরিবর্তন",
    "ওষুধের সঠিক মাত্রা ও প্রেসক্রিপশন সমন্বয়",
    "সার্বিক শারীরিক স্বাস্থ্য পর্যবেক্ষণ ও চেকআপ",
  ],
  ctaPromptBn:
    "টেস্ট রিপোর্ট হাতে পেলে সরাসরি অভিজ্ঞ চিকিৎসকের চেম্বারে সিরিয়াল নিশ্চিত করুন।",
};

export const DEPARTMENT_REFERRAL_MAP: Record<string, DiagnosticDoctorReferral> = {
  nephrology: {
    departmentId: "nephrology",
    departmentNameBn: "কিডনি ও ইউরোলজি",
    departmentUrl: "/consultants/department/nephrology",
    guideSlug: "best-kidney-doctors-in-feni",
    guideTitleBn: "ফেনীর সেরা কিডনি রোগ বিশেষজ্ঞ ও ডায়ালাইসিস গাইড",
    specialistTitleBn: "কিডনি ও ইউরোলজি বিশেষজ্ঞ",
    badgeBn: "কিডনি ও ইউরোলজি রেফারেল",
    headingBn: "রিপোর্ট দেখানোর জন্য ফেনীর বিশেষজ্ঞ ডাক্তার খুঁজছেন?",
    subheadingBn:
      "প্রস্রাবে ইনফেকশন (UTI), প্রোটিন নির্গমন, ইউরিক এসিড বা সিরাম ক্রিয়েটিনিন অস্বাভাবিক এলে জটিলতা এড়াতে দ্রুত কিডনি ও ইউরোলজি বিশেষজ্ঞের পরামর্শ নেওয়া জরুরি।",
    keyIndicationsBn: [
      "প্রস্রাবে তীব্র জ্বালাপোড়া ও দুর্গন্ধ",
      "সিরাম ক্রিয়েটিনিন ১.২ মিলিগ্রামের বেশি",
      "পা, মুখমণ্ডল ও চোখের পাতা ফোলা",
      "প্রস্রাবে প্রোটিন বা রক্তের উপস্থিতি",
    ],
    ctaPromptBn:
      "ফেনী সদর ও প্রাইভেট সেন্টারের অভিজ্ঞ কিডনি চিকিৎসকদের চেম্বারে সরাসরি সিরিয়াল নিন।",
  },
  diabetes: {
    departmentId: "diabetes",
    departmentNameBn: "ডায়াবেটিস ও হরমোন",
    departmentUrl: "/consultants/department/diabetes",
    guideSlug: "best-diabetes-doctors-in-feni",
    guideTitleBn: "ফেনীর সেরা ডায়াবেটিস ও হরমোন বিশেষজ্ঞ গাইড",
    specialistTitleBn: "ডায়াবেটিস ও এন্ডোক্রাইনোলজি বিশেষজ্ঞ",
    badgeBn: "এন্ডোক্রাইন ও ডায়াবেটিস রেফারেল",
    headingBn: "রিপোর্ট দেখানোর জন্য ফেনীর বিশেষজ্ঞ ডাক্তার খুঁজছেন?",
    subheadingBn:
      "রক্তে সুগারের মাত্রা (HbA1c ≥ ৬.৫%) বৃদ্ধি পেলে বা থাইরয়েড হরমোন (TSH) ওঠানামা করলে সঠিক ওষুধ ও ডায়েটের জন্য এন্ডোক্রাইন বিশেষজ্ঞ দেখান।",
    keyIndicationsBn: [
      "HbA1c মাত্রা ৬.৫% বা তার বেশি",
      "TSH হরমোন অস্বাভাবিক (হাইপো বা হাইপারথাইরয়েডিজম)",
      "অতিরিক্ত তৃষ্ণা, ক্ষুধা ও দ্রুত ওজন পরিবর্তন",
      "হাত-পায়ে অবশ অনুভূতি ও দীর্ঘমেয়াদী ক্লান্তি",
    ],
    ctaPromptBn:
      "ডায়াবেটিক হাসপাতাল ও ফেনীর শীর্ষ হরমোন কনসালট্যান্টদের চেম্বারে সহজে সিরিয়াল সংগ্রহ করুন।",
  },
  eye: {
    departmentId: "eye",
    departmentNameBn: "চক্ষুরোগ ও ফ্যাকো সার্জারি",
    departmentUrl: "/consultants/department/eye",
    guideSlug: "best-eye-specialists-in-feni",
    guideTitleBn: "ফেনীর সেরা চক্ষু বিশেষজ্ঞ ও চক্ষু হাসপাতাল গাইড",
    specialistTitleBn: "চক্ষু বিশেষজ্ঞ ও ফ্যাকো সার্জন",
    badgeBn: "চক্ষু সার্জারি ও ভিশন রেফারেল",
    headingBn: "রিপোর্ট দেখানোর জন্য ফেনীর বিশেষজ্ঞ ডাক্তার খুঁজছেন?",
    subheadingBn:
      "চোখে ঝাপসা দেখা, ছানি (Cataract) পড়া, কর্নিয়া বা গ্লুকোমার সমস্যায় অভিজ্ঞ চক্ষু বিশেষজ্ঞের কাছে আধুনিক ফ্যাকো সার্জারি ও লেন্সের পরামর্শ নিন।",
    keyIndicationsBn: [
      "চোখে কুয়াশাচ্ছন্ন বা ঝাপসা দৃষ্টি",
      "আলোর চারপাশে রঙিন বলয় বা গ্লেয়ার দেখা",
      "চোখে দীর্ঘস্থায়ী লালচে ভাব, চুলকানি বা ব্যথা",
      "ডায়াবেটিসজনিত রেটিনোপ্যাথির ঝুঁকি",
    ],
    ctaPromptBn:
      "ফেনী অন্ধ কল্যাণ সমিতি বা চক্ষু সার্জনের চেম্বারে দ্রুত সিরিয়াল ও ফ্যাকো বুকিং নিশ্চিত করুন।",
  },
  medicine: {
    departmentId: "medicine",
    departmentNameBn: "মেডিসিন ও পরিপাকতন্ত্র",
    departmentUrl: "/consultants/department/medicine",
    guideSlug: "best-medicine-doctor-in-feni",
    guideTitleBn: "ফেনীর সেরা মেডিসিন ও গ্যাস্ট্রো বিশেষজ্ঞ গাইড",
    specialistTitleBn: "মেডিসিন ও গ্যাস্ট্রোএন্টারোলজিস্ট",
    badgeBn: "গ্যাস্ট্রো ও মেডিসিন রেফারেল",
    headingBn: "রিপোর্ট দেখানোর জন্য ফেনীর বিশেষজ্ঞ ডাক্তার খুঁজছেন?",
    subheadingBn:
      "তীব্র বুকজ্বালা, পেপটিক আলসার, দীর্ঘমেয়াদী পেটে ব্যথা বা এন্ডোস্কোপি/কোলনস্কোপি রিপোর্টের নির্ভুল মূল্যায়নে মেডিসিন ও গ্যাস্ট্রো বিশেষজ্ঞ দেখান।",
    keyIndicationsBn: [
      "তীব্র গ্যাস্ট্রিক আলসার, বুকজ্বালা ও হজমে সমস্যা",
      "কালো পায়খানা, রক্তবমি বা খাবার গিলতে কষ্ট",
      "লিভার ফাংশন টেস্টে SGPT/SGOT বৃদ্ধি",
      "দীর্ঘমেয়াদী পেটব্যথা ও পেটে ফোলাভাব",
    ],
    ctaPromptBn:
      "ফেনীর শীর্ষ মেডিসিন ও গ্যাস্ট্রো চিকিৎসকদের চেম্বারে সরাসরি কথা বলে সিরিয়াল বুক করুন।",
  },
  cardiology: {
    departmentId: "cardiology",
    departmentNameBn: "হৃদরোগ ও কার্ডিওলজি",
    departmentUrl: "/consultants/department/cardiology",
    guideSlug: "best-cardiologists-in-feni",
    guideTitleBn: "ফেনীর সেরা কার্ডিওলজিস্ট ও হৃদরোগ বিশেষজ্ঞ গাইড",
    specialistTitleBn: "কার্ডিওলজিস্ট ও হৃদরোগ বিশেষজ্ঞ",
    badgeBn: "কার্ডিওলজি ও হার্ট রেফারেল",
    headingBn: "রিপোর্ট দেখানোর জন্য ফেনীর বিশেষজ্ঞ ডাক্তার খুঁজছেন?",
    subheadingBn:
      "বুকে ব্যথা, চাপ বা অস্বস্তি, অতিরিক্ত বুক ধড়ফড় বা ইসিজি/ইকো/ইটিটি রিপোর্টে অস্বাভাবিকতা দেখা দিলে অবহেলা না করে অবিলম্বে কার্ডিওলজিস্টের পরামর্শ নিন।",
    keyIndicationsBn: [
      "বুকে চাপ, ভারী অনুভূতি বা বাম বাহুতে ছড়িয়ে পড়া ব্যথা",
      "সামান্য পরিশ্রমে বা সিঁড়ি ভাঙতে তীব্র শ্বাসকষ্ট",
      "অনিয়মিত বা অতিরিক্ত দ্রুত হৃদস্পন্দন (Palpitation)",
      "উচ্চ রক্তচাপ ও লিপিড প্রোফাইলে উচ্চ কোলেস্টেরল",
    ],
    ctaPromptBn:
      "ন্যাশনাল হার্ট ফাউন্ডেশন বা ফেনীর নামকরা কার্ডিওলজিস্টদের চেম্বারে সরাসরি সিরিয়াল নিশ্চিত করুন।",
  },
  orthopedics: {
    departmentId: "orthopedics",
    departmentNameBn: "অর্থোপেডিক ও ট্রমা",
    departmentUrl: "/consultants/department/orthopedics",
    guideSlug: "best-orthopedic-doctors-in-feni",
    guideTitleBn: "ফেনীর সেরা অর্থোপেডিক ও হাড়-জোড়া বিশেষজ্ঞ গাইড",
    specialistTitleBn: "অর্থোপেডিক ও স্পাইন সার্জন",
    badgeBn: "অর্থোপেডিক ও হাড় রেফারেল",
    headingBn: "রিপোর্ট দেখানোর জন্য ফেনীর বিশেষজ্ঞ ডাক্তার খুঁজছেন?",
    subheadingBn:
      "হাড়ভাঙা, পিএলআইডি (PLID), সায়াটিকা, ঘাড়-কোমর ব্যথা বা ডিজিটাল এক্স-রে/এমআরআই রিপোর্টে সমস্যা থাকলে অর্থোপেডিক সার্জনের পরামর্শ নিন।",
    keyIndicationsBn: [
      "কোমর থেকে পায়ে নেমে যাওয়া তীব্র সায়াটিকা ব্যথা",
      "হাঁটু ও জয়েন্টে অতিরিক্ত ফোলা বা অস্টিওআর্থ্রাইটিস",
      "রক্তে ইউরিক এসিডের মাত্রা বৃদ্ধি ও গেঁটেবাত (Gout)",
      "হাড়ভাঙা, মচকে যাওয়া বা লিগামেন্ট ইনজুরি",
    ],
    ctaPromptBn:
      "ফেনীর শীর্ষ অর্থোপেডিক ও ট্রমা বিশেষজ্ঞদের চেম্বারে দ্রুত অ্যাপয়েন্টমেন্ট নিন।",
  },
  gynecology: {
    departmentId: "gynecology",
    departmentNameBn: "গাইনি ও প্রসূতিরোগ",
    departmentUrl: "/consultants/department/gynecology",
    guideSlug: "best-gynecologists-in-feni",
    guideTitleBn: "ফেনীর সেরা গাইনি ও প্রসূতিরোগ বিশেষজ্ঞ গাইড",
    specialistTitleBn: "গাইনি ও প্রসূতি বিশেষজ্ঞ",
    badgeBn: "গাইনি ও মাতৃস্বাস্থ্য রেফারেল",
    headingBn: "রিপোর্ট দেখানোর জন্য ফেনীর বিশেষজ্ঞ ডাক্তার খুঁজছেন?",
    subheadingBn:
      "গর্ভকালীন আল্ট্রাসাউন্ড, অ্যানোমালি স্ক্যান, অনিয়মিত পিরিয়ড, পিসিওএস (PCOS) বা হরমোন টেস্টের রিপোর্ট মূল্যায়নে অভিজ্ঞ গাইনি বিশেষজ্ঞ দেখান।",
    keyIndicationsBn: [
      "প্রেগন্যান্সি ইউএসজি ও ৪ডি অ্যানোমালি স্ক্যান মূল্যায়ন",
      "অনিয়মিত মাসিক, ওভারিয়ান সিস্ট ও তলপেটে তীব্র ব্যথা",
      "বন্ধ্যত্ব ও প্রজনন হরমোনজনিত জটিলতা",
      "জরায়ুর টিউমার, ইনফেকশন বা অস্বাভাবিক রক্তক্ষরণ",
    ],
    ctaPromptBn:
      "ফেনীর শীর্ষ নারী ও প্রসূতিরোগ বিশেষজ্ঞদের চেম্বারে সহজে সিরিয়াল নিশ্চিত করুন।",
  },
  neurology: {
    departmentId: "neurology",
    departmentNameBn: "নিউরোমেডিসিন ও নার্ভ",
    departmentUrl: "/consultants/department/neurology",
    guideSlug: "best-neurologists-in-feni",
    guideTitleBn: "ফেনীর সেরা নিউরোলজিস্ট ও স্ট্রোক বিশেষজ্ঞ গাইড",
    specialistTitleBn: "নিউরোমেডিসিন ও ব্রেন বিশেষজ্ঞ",
    badgeBn: "নিউরো ও ব্রেন রেফারেল",
    headingBn: "রিপোর্ট দেখানোর জন্য ফেনীর বিশেষজ্ঞ ডাক্তার খুঁজছেন?",
    subheadingBn:
      "তীব্র মাইগ্রেন, স্ট্রোকের ঝুঁকি, হাত-পা কাঁপুনি বা ব্রেন সিটি স্ক্যান/এমআরআই/ইইজি রিপোর্টে অসঙ্গতি থাকলে অভিজ্ঞ নিউরোলজিস্টের পরামর্শ নিন।",
    keyIndicationsBn: [
      "মাথাব্যথা, বমি ভাব বা দৃষ্টি বিভ্রম (মাইগ্রেন)",
      "শরীরের একপাশ অবশ বা ভারসাম্যহীনতা (স্ট্রোক লক্ষণ)",
      "খিঁচুনি বা মৃগীরোগ ও অস্বাভাবিক EEG রিপোর্ট",
      "হাতে-পায়ে ঝিনঝিন, অবশ ভাব বা স্নায়ুর প্রদাহ",
    ],
    ctaPromptBn:
      "ফেনীর অভিজ্ঞ নিউরো চিকিৎসকদের চেম্বারে সরাসরি কথা বলে সিরিয়াল বুক করুন।",
  },
  ent: {
    departmentId: "ent",
    departmentNameBn: "নাক, কান ও গলা (ENT)",
    departmentUrl: "/consultants/department/ent",
    guideSlug: "best-ent-doctors-in-feni",
    guideTitleBn: "ফেনীর সেরা নাক, কান ও গলা (ENT) বিশেষজ্ঞ গাইড",
    specialistTitleBn: "ইএনটি হেড-নেক সার্জন",
    badgeBn: "ইএনটি কেয়ার রেফারেল",
    headingBn: "রিপোর্ট দেখানোর জন্য ফেনীর বিশেষজ্ঞ ডাক্তার খুঁজছেন?",
    subheadingBn:
      "কানের পর্দা ফুটো, কানে কম শোনা (অডিওমেট্রি রিপোর্ট), টনসিল সংক্রমণ বা সাইনোসাইটিসের স্থায়ী নিরাময়ে ইএনটি বিশেষজ্ঞ সার্জনের পরামর্শ নিন।",
    keyIndicationsBn: [
      "কানে পুঁজ বা তরল পড়া এবং তীব্র ব্যথা",
      "শ্রবণশক্তি হ্রাস বা অডিওমেট্রি টেস্টে ত্রুটি",
      "দীর্ঘস্থায়ী টনসিল প্রদাহ ও খাবার গিলতে কষ্ট",
      "ভার্টিগো, মাথা ঘোরা বা শরীরের ভারসাম্য হারানো",
    ],
    ctaPromptBn:
      "ফেনীর অভিজ্ঞ নাক-কান-গলা চিকিৎসকদের চেম্বারে সরাসরি সিরিয়াল নিন।",
  },
  dental: {
    departmentId: "dental",
    departmentNameBn: "ডেন্টাল ও দন্তরোগ",
    departmentUrl: "/consultants/department/dental",
    guideSlug: "best-dental-clinics-in-feni",
    guideTitleBn: "ফেনীর সেরা ডেন্টাল ক্লিনিক ও অভিজ্ঞ দন্ত বিশেষজ্ঞ গাইড",
    specialistTitleBn: "দন্ত বিশেষজ্ঞ সার্জন",
    badgeBn: "ডেন্টাল কেয়ার রেফারেল",
    headingBn: "রিপোর্ট দেখানোর জন্য ফেনীর বিশেষজ্ঞ ডাক্তার খুঁজছেন?",
    subheadingBn:
      "দাঁতের এক্স-রে রিপোর্টে রুট ক্যানেল, ইনফেকশন, মাড়ির রোগ বা ইমপ্ল্যান্টের প্রয়োজন থাকলে ফেনীর অভিজ্ঞ দন্ত চিকিৎসকের শরণাপন্ন হোন।",
    keyIndicationsBn: [
      "দাঁতে তীব্র শিরশিরানি ও অসহ্য ব্যথা",
      "দাঁতের ক্ষয়রোগ (ক্যাভিটি) ও রুট ক্যানেলের পরামর্শ",
      "মাড়ি দিয়ে রক্ত পড়া বা মুখে তীব্র দুর্গন্ধ",
      "দাঁতের ক্রাউন, ক্যাপ, স্কেলিং বা ইমপ্ল্যান্ট প্রসিডিউর",
    ],
    ctaPromptBn:
      "ফেনী শহরের মানসম্মত ডেন্টাল ক্লিনিকে সরাসরি অ্যাপয়েন্টমেন্ট বুক করুন।",
  },
  dermatology: {
    departmentId: "dermatology",
    departmentNameBn: "চর্ম, এলার্জি ও যৌনরোগ",
    departmentUrl: "/consultants/department/dermatology",
    guideSlug: "best-skin-specialists-in-feni",
    guideTitleBn: "ফেনীর সেরা চর্ম, এলার্জি ও যৌনরোগ বিশেষজ্ঞ গাইড",
    specialistTitleBn: "চর্ম ও যৌনরোগ বিশেষজ্ঞ",
    badgeBn: "স্কিন ও এলার্জি রেফারেল",
    headingBn: "রিপোর্ট দেখানোর জন্য ফেনীর বিশেষজ্ঞ ডাক্তার খুঁজছেন?",
    subheadingBn:
      "দীর্ঘস্থায়ী চুলকানি, এলার্জি টেস্টের রিপোর্ট, একজিমা, সোরিয়াসিস বা স্কিন লেজার ট্রিটমেন্টের জন্য অভিজ্ঞ চর্মরোগ বিশেষজ্ঞের পরামর্শ নিন।",
    keyIndicationsBn: [
      "ত্বকে লালচে চাকা, তীব্র চুলকানি ও অ্যালার্জি",
      "অতিরিক্ত চুল পড়া ও পিআরপি (PRP) ট্রিটমেন্ট",
      "একজিমা, দাউদ, সোরিয়াসিস বা ত্বকের দীর্ঘমেয়াদী ঘা",
      "আঁচিল বা তিল অপসারণ ও স্কিন লেজার প্রসিডিউর",
    ],
    ctaPromptBn:
      "ফেনীর শীর্ষ স্কিন কনসালট্যান্টদের চেম্বারে সরাসরি সিরিয়াল সংগ্রহ করুন।",
  },
  pediatrics: {
    departmentId: "pediatrics",
    departmentNameBn: "শিশু ও নবজাতক রোগ",
    departmentUrl: "/consultants/department/pediatrics",
    guideSlug: "best-child-specialists-in-feni",
    guideTitleBn: "ফেনীর সেরা শিশু ও নবজাতক রোগ বিশেষজ্ঞ গাইড",
    specialistTitleBn: "শিশু ও নবজাতক বিশেষজ্ঞ",
    badgeBn: "শিশু স্বাস্থ্য রেফারেল",
    headingBn: "রিপোর্ট দেখানোর জন্য ফেনীর বিশেষজ্ঞ ডাক্তার খুঁজছেন?",
    subheadingBn:
      "শিশুর জ্বর, নিউমোনিয়ার লক্ষণ, রক্ত পরীক্ষার রিপোর্ট বা পুষ্টিজনিত ঘাটতির সঠিক চিকিৎসায় অভিজ্ঞ শিশু বিশেষজ্ঞ চিকিৎসকের পরামর্শ নিন।",
    keyIndicationsBn: [
      "শিশুর তীব্র জ্বর, কাশি বা দ্রুত শ্বাসপ্রশ্বাস (নিউমোনিয়া)",
      "ঘন ঘন বমি, ডায়রিয়া বা পানিশূন্যতা",
      "শিশুর সঠিক শারীরিক বৃদ্ধি ও পুষ্টি সংকট",
      "নবজাতকের জন্ডিস বা জন্মকালীন জটিলতা",
    ],
    ctaPromptBn:
      "ফেনীর অভিজ্ঞ শিশু বিশেষজ্ঞদের চেম্বারে দ্রুত অ্যাপয়েন্টমেন্ট নিশ্চিত করুন।",
  },
  surgery: {
    departmentId: "surgery",
    departmentNameBn: "জেনারেল ও ল্যাপারোস্কপিক সার্জারি",
    departmentUrl: "/consultants/department/surgery",
    guideSlug: "best-surgeons-in-feni",
    guideTitleBn: "ফেনীর সেরা জেনারেল ও ল্যাপারোস্কপিক সার্জন গাইড",
    specialistTitleBn: "জেনারেল ও ল্যাপারোস্কপিক সার্জন",
    badgeBn: "সার্জারি ও অপারেশন রেফারেল",
    headingBn: "রিপোর্ট দেখানোর জন্য ফেনীর বিশেষজ্ঞ ডাক্তার খুঁজছেন?",
    subheadingBn:
      "পিত্তথলির পাথর, হার্নিয়া, অ্যাপেন্ডিক্স, পাইলস বা বায়োপসি/এফএনএসি রিপোর্টে অপারেশনের নির্দেশনা থাকলে অভিজ্ঞ সার্জনের পরামর্শ নিন।",
    keyIndicationsBn: [
      "ইউএসজি রিপোর্টে পিত্তথলিতে পাথর (Gallstone)",
      "তলপেটে ফোলাভাব ও হার্নিয়া (Hernia) লক্ষণ",
      "মলদ্বারে রক্তপাত, পাইলস বা ফিস্টুলা সমস্যা",
      "টিউমার বা লাম্পের বায়োপসি/এফএনএসি রিপোর্ট মূল্যায়ন",
    ],
    ctaPromptBn:
      "ফেনীর অভিজ্ঞ জেনারেল ও ল্যাপারোস্কপিক সার্জনদের চেম্বারে সরাসরি সিরিয়াল বুক করুন।",
  },
  psychiatry: {
    departmentId: "psychiatry",
    departmentNameBn: "মানসিক রোগ ও সাইকিয়াট্রি",
    departmentUrl: "/consultants/department/psychiatry",
    guideSlug: "best-psychiatrists-in-feni",
    guideTitleBn: "ফেনীর সেরা মানসিক রোগ ও সাইকিয়াট্রি বিশেষজ্ঞ গাইড",
    specialistTitleBn: "মানসিক রোগ ও সাইকিয়াট্রিস্ট",
    badgeBn: "মানসিক স্বাস্থ্য রেফারেল",
    headingBn: "রিপোর্ট দেখানোর জন্য ফেনীর বিশেষজ্ঞ ডাক্তার খুঁজছেন?",
    subheadingBn:
      "অতিরিক্ত উদ্বেগ, বিষণ্নতা, দীর্ঘস্থায়ী অনিদ্রা বা প্যানিক অ্যাটাকের স্থায়ী নিরাময়ে অভিজ্ঞ সাইকিয়াট্রিস্ট ও কাউন্সিলরের শরণাপন্ন হোন।",
    keyIndicationsBn: [
      "দীর্ঘস্থায়ী বিষণ্নতা ও কাজে তীব্র অনীহা",
      "অতিরিক্ত উদ্বেগ, বুক ধড়ফড় ও প্যানিক অ্যাটাক",
      "ঘুমের সমস্যা, দুঃস্বপ্ন বা দীর্ঘমেয়াদী ইনসমনিয়া",
      "স্মৃতিভ্রম, মানসিক অস্থিরতা ও আচরণগত পরিবর্তন",
    ],
    ctaPromptBn:
      "ফেনীর অভিজ্ঞ মানসিক রোগ চিকিৎসকদের চেম্বারে গোপনীয়তা বজায় রেখে সিরিয়াল নিন।",
  },
};

/**
 * Diagnostic test guides to specific specialist referral mappings.
 * Fulfills TODO-349:
 * 1. Urine R/E & Creatinine -> Feni Kidney & Urology Specialists
 * 2. Thyroid TSH & HbA1c -> Feni Diabetes & Hormone Specialists
 * 3. Cataract Phaco Surgery -> Feni Eye Specialists
 * 4. Endoscopy/Colonoscopy -> Feni Medicine & Gastro Specialists
 * 5. ECG/Echo/ETT -> Feni Cardiologists
 */
export const SPECIFIC_TEST_REFERRAL_MAP: Record<string, DiagnosticDoctorReferral> = {
  // 1. Urine R/E & Creatinine guides -> Kidney & Urology
  "feni-urine-re-culture-test-guide": DEPARTMENT_REFERRAL_MAP.nephrology,
  "urine-rme-culture-sensitivity-test-cost-guide": DEPARTMENT_REFERRAL_MAP.nephrology,
  "feni-kidney-creatinine-urea-test-guide": DEPARTMENT_REFERRAL_MAP.nephrology,
  "feni-kidney-stone-urology-guide": DEPARTMENT_REFERRAL_MAP.nephrology,
  "feni-dialysis-kidney-hemodialysis-guide": DEPARTMENT_REFERRAL_MAP.nephrology,
  "feni-semen-analysis-infertility-test-guide": DEPARTMENT_REFERRAL_MAP.nephrology,
  "semen-analysis-test-cost-bangladesh-guide": DEPARTMENT_REFERRAL_MAP.nephrology,

  // 2. Thyroid TSH & HbA1c guides -> Diabetes & Hormone
  "feni-thyroid-tsh-test-cost-guide": DEPARTMENT_REFERRAL_MAP.diabetes,
  "feni-hba1c-diabetes-test-guide": DEPARTMENT_REFERRAL_MAP.diabetes,
  "feni-thyroid-swelling-goiter-treatment-guide": DEPARTMENT_REFERRAL_MAP.diabetes,
  "feni-diabetic-hospital-guide": DEPARTMENT_REFERRAL_MAP.diabetes,

  // 3. Cataract Phaco Surgery -> Eye Specialists
  "feni-cataract-phaco-eye-surgery-cost-guide": DEPARTMENT_REFERRAL_MAP.eye,
  "feni-andho-kalyan-samity-eye-hospital-guide": DEPARTMENT_REFERRAL_MAP.eye,

  // 4. Endoscopy/Colonoscopy -> Medicine & Gastro Specialists
  "feni-endoscopy-colonoscopy-test-cost-guide": DEPARTMENT_REFERRAL_MAP.medicine,
  "endoscopy-vs-colonoscopy-painless-sedation-guide": DEPARTMENT_REFERRAL_MAP.medicine,
  "feni-gamca-wafid-medical-center-abroad-test-guide": DEPARTMENT_REFERRAL_MAP.medicine,

  // 5. ECG/Echo/ETT -> Cardiologists
  "feni-cardiac-ecg-echo-ett-test-guide": DEPARTMENT_REFERRAL_MAP.cardiology,
  "feni-echocardiogram-color-doppler-heart-test-guide": DEPARTMENT_REFERRAL_MAP.cardiology,
  "echocardiogram-echo-ecg-heart-test-cost-guide": DEPARTMENT_REFERRAL_MAP.cardiology,
  "echocardiography-echo-vs-ett-heart-test-guide": DEPARTMENT_REFERRAL_MAP.cardiology,
  "feni-heart-foundation-hospital-guide": DEPARTMENT_REFERRAL_MAP.cardiology,
  "feni-lipid-profile-cholesterol-test-guide": DEPARTMENT_REFERRAL_MAP.cardiology,
  "feni-hypertension-high-blood-pressure-control-guide": DEPARTMENT_REFERRAL_MAP.cardiology,
  "feni-stroke-cardiac-guide": DEPARTMENT_REFERRAL_MAP.cardiology,

  // Other Common Imaging, Pathology & Clinical Investigations
  "feni-x-ray-digital-dr-cost-guide": DEPARTMENT_REFERRAL_MAP.orthopedics,
  "feni-bone-mineral-density-bmd-test-guide": DEPARTMENT_REFERRAL_MAP.orthopedics,
  "feni-back-pain-spine-slip-disc-treatment-guide": DEPARTMENT_REFERRAL_MAP.orthopedics,
  "feni-knee-pain-osteoarthritis-treatment-guide": DEPARTMENT_REFERRAL_MAP.orthopedics,
  "feni-uric-acid-gout-joint-pain-treatment-guide": DEPARTMENT_REFERRAL_MAP.orthopedics,
  "feni-plid-sciatica-cervical-disc-physiotherapy-guide": DEPARTMENT_REFERRAL_MAP.orthopedics,
  "feni-orthopedic-fracture-bone-surgery-cost-guide": DEPARTMENT_REFERRAL_MAP.orthopedics,
  "digital-xray-vs-opg-dental-xray-guide": DEPARTMENT_REFERRAL_MAP.orthopedics,
  "dexa-scan-bone-mineral-density-osteoporosis-guide": DEPARTMENT_REFERRAL_MAP.orthopedics,

  "feni-ct-scan-and-mri-test-price-guide": DEPARTMENT_REFERRAL_MAP.neurology,
  "ct-scan-vs-mri-scan-differences-safety-guide": DEPARTMENT_REFERRAL_MAP.neurology,
  "brain-mri-mra-scan-headache-stroke-guide": DEPARTMENT_REFERRAL_MAP.neurology,
  "feni-eeg-brain-test-cost-guide": DEPARTMENT_REFERRAL_MAP.neurology,
  "eeg-electroencephalogram-test-cost-bangladesh-guide": DEPARTMENT_REFERRAL_MAP.neurology,
  "feni-headache-migraine-treatment-guide": DEPARTMENT_REFERRAL_MAP.neurology,

  "feni-pregnancy-ultrasonography-guide": DEPARTMENT_REFERRAL_MAP.gynecology,
  "feni-4d-anomaly-scan-pregnancy-ultrasound-guide": DEPARTMENT_REFERRAL_MAP.gynecology,
  "feni-normal-delivery-and-cesarean-cost-guide": DEPARTMENT_REFERRAL_MAP.gynecology,
  "feni-pcos-ovarian-cyst-irregular-period-guide": DEPARTMENT_REFERRAL_MAP.gynecology,
  "feni-pap-smear-cervical-cancer-screening-guide": DEPARTMENT_REFERRAL_MAP.gynecology,
  "feni-mammography-breast-cancer-screening-guide": DEPARTMENT_REFERRAL_MAP.gynecology,
  "feni-hormone-test-fertility-guide": DEPARTMENT_REFERRAL_MAP.gynecology,
  "feni-hysterectomy-uterus-removal-surgery-guide": DEPARTMENT_REFERRAL_MAP.gynecology,
  "feni-infertility-treatment-ivf-iui-guide": DEPARTMENT_REFERRAL_MAP.gynecology,
  "first-month-pregnancy-symptoms-precautions-guide": DEPARTMENT_REFERRAL_MAP.gynecology,
  "gestational-diabetes-gdm-meal-plan-control-guide": DEPARTMENT_REFERRAL_MAP.gynecology,
  "pregnancy-high-blood-pressure-preeclampsia-warning-guide": DEPARTMENT_REFERRAL_MAP.gynecology,
  "severe-morning-sickness-hyperemesis-remedies-guide": DEPARTMENT_REFERRAL_MAP.gynecology,
  "low-amniotic-fluid-oligohydramnios-treatment-guide": DEPARTMENT_REFERRAL_MAP.gynecology,
  "normal-delivery-exercises-perineal-massage-guide": DEPARTMENT_REFERRAL_MAP.gynecology,
  "irregular-periods-unmarried-girls-hormonal-guide": DEPARTMENT_REFERRAL_MAP.gynecology,
  "white-discharge-leukorrhea-vs-infection-guide": DEPARTMENT_REFERRAL_MAP.gynecology,
  "menopause-symptoms-hot-flashes-bone-health-guide": DEPARTMENT_REFERRAL_MAP.gynecology,
  "hpv-vaccine-cervical-cancer-schedule-cost-bangladesh-guide": DEPARTMENT_REFERRAL_MAP.gynecology,
  "iron-deficiency-anemia-women-hemoglobin-boost-guide": DEPARTMENT_REFERRAL_MAP.gynecology,
  "postpartum-depression-baby-blues-recovery-guide": DEPARTMENT_REFERRAL_MAP.psychiatry,

  "feni-tonsil-adenoid-surgery-cost-guide": DEPARTMENT_REFERRAL_MAP.ent,
  "feni-hearing-aid-audiometry-hearing-test-guide": DEPARTMENT_REFERRAL_MAP.ent,
  "feni-vertigo-dizziness-imbalance-treatment-guide": DEPARTMENT_REFERRAL_MAP.ent,

  "feni-root-canal-cap-dental-braces-cost-guide": DEPARTMENT_REFERRAL_MAP.dental,
  "feni-dental-root-canal-scaling-implant-cost-guide": DEPARTMENT_REFERRAL_MAP.dental,

  "feni-skin-laser-wart-mole-removal-cost-guide": DEPARTMENT_REFERRAL_MAP.dermatology,
  "feni-hair-fall-prp-treatment-guide": DEPARTMENT_REFERRAL_MAP.dermatology,
  "feni-allergy-skin-rash-eczema-treatment-guide": DEPARTMENT_REFERRAL_MAP.dermatology,

  "feni-blood-test-cbc-cost-guide": DEPARTMENT_REFERRAL_MAP.medicine,
  "feni-liver-function-sgpt-test-guide": DEPARTMENT_REFERRAL_MAP.medicine,
  "liver-function-lft-sgpt-jaundice-test-cost-guide": DEPARTMENT_REFERRAL_MAP.medicine,
  "feni-hepatitis-b-c-virus-jaundice-liver-test-guide": DEPARTMENT_REFERRAL_MAP.medicine,
  "feni-dengue-typhoid-guide": DEPARTMENT_REFERRAL_MAP.medicine,
  "feni-gastric-ulcer-acidity-treatment-guide": DEPARTMENT_REFERRAL_MAP.medicine,
  "feni-allergy-asthma-test-guide": DEPARTMENT_REFERRAL_MAP.medicine,
  "chest-hrct-scan-lung-infection-guide": DEPARTMENT_REFERRAL_MAP.medicine,
  "feni-medical-test-price-list": DEPARTMENT_REFERRAL_MAP.medicine,

  "feni-laser-piles-fistula-guide": DEPARTMENT_REFERRAL_MAP.surgery,
  "feni-laparoscopic-gallstone-hernia-guide": DEPARTMENT_REFERRAL_MAP.surgery,
  "feni-appendix-appendectomy-surgery-cost-guide": DEPARTMENT_REFERRAL_MAP.surgery,
  "feni-biopsy-fnac-tumor-test-guide": DEPARTMENT_REFERRAL_MAP.surgery,
  "feni-burn-injury-emergency-first-aid-hospital-guide": DEPARTMENT_REFERRAL_MAP.surgery,
  "feni-hydrocele-varicocele-surgery-cost-guide": DEPARTMENT_REFERRAL_MAP.surgery,
  "whole-abdomen-ultrasound-usg-fasting-preparation-guide": DEPARTMENT_REFERRAL_MAP.surgery,
  "color-doppler-ultrasound-dvt-varicose-veins-guide": DEPARTMENT_REFERRAL_MAP.surgery,
  "mammography-breast-ultrasound-lump-screening-guide": DEPARTMENT_REFERRAL_MAP.surgery,

  "feni-pediatric-child-fever-convulsion-emergency-guide": DEPARTMENT_REFERRAL_MAP.pediatrics,
  "feni-circumcision-khatna-cost-guide": DEPARTMENT_REFERRAL_MAP.pediatrics,
  "feni-epi-child-vaccination-schedule-centers-guide": DEPARTMENT_REFERRAL_MAP.pediatrics,
  "breastfeeding-latch-low-milk-supply-solution-guide": DEPARTMENT_REFERRAL_MAP.pediatrics,
  "neonatal-jaundice-phototherapy-home-care-guide": DEPARTMENT_REFERRAL_MAP.pediatrics,
  "infant-colic-gas-crying-relief-tips-guide": DEPARTMENT_REFERRAL_MAP.pediatrics,
  "newborn-baby-care-first-28-days-danger-signs-guide": DEPARTMENT_REFERRAL_MAP.pediatrics,
  "baby-fever-management-febrile-seizure-safety-guide": DEPARTMENT_REFERRAL_MAP.pediatrics,
  "child-diarrhea-dehydration-ors-hydration-guide": DEPARTMENT_REFERRAL_MAP.pediatrics,
  "baby-weight-gain-food-chart-6-to-24-months-guide": DEPARTMENT_REFERRAL_MAP.pediatrics,
  "child-pneumonia-respiratory-distress-warning-guide": DEPARTMENT_REFERRAL_MAP.pediatrics,
  "bangladesh-child-epi-vaccine-schedule-guide": DEPARTMENT_REFERRAL_MAP.pediatrics,
  "child-constipation-hard-stool-relief-guide": DEPARTMENT_REFERRAL_MAP.pediatrics,
  "picky-eater-toddler-nutrition-appetite-boost-guide": DEPARTMENT_REFERRAL_MAP.pediatrics,
  "worm-infection-deworming-medicines-children-guide": DEPARTMENT_REFERRAL_MAP.pediatrics,
  "child-ear-infection-pain-discharge-prevention-guide": DEPARTMENT_REFERRAL_MAP.ent,
  "weight-loss-diet-chart-bangladeshi-food-guide": DEPARTMENT_REFERRAL_MAP.medicine,
  "intermittent-fasting-bangladeshi-diet-weight-loss-guide": DEPARTMENT_REFERRAL_MAP.diabetes,
  "keto-diet-chart-bangladesh-food-benefits-risks-guide": DEPARTMENT_REFERRAL_MAP.medicine,
  "hypothyroidism-diet-chart-foods-to-eat-avoid-guide": DEPARTMENT_REFERRAL_MAP.diabetes,
  "dialysis-patient-nutrition-fluid-management-guide": DEPARTMENT_REFERRAL_MAP.nephrology,
  "calcium-vitamin-d-deficiency-bone-joint-health-guide": DEPARTMENT_REFERRAL_MAP.orthopedics,
  "cardiac-diet-chart-heart-block-stent-patients-guide": DEPARTMENT_REFERRAL_MAP.cardiology,
  "dengue-patient-nutrition-platelet-boost-diet-guide": DEPARTMENT_REFERRAL_MAP.medicine,
  "high-protein-diet-elderly-muscle-weakness-guide": DEPARTMENT_REFERRAL_MAP.medicine,
  "gastric-ulcer-acid-reflux-healing-diet-guide": DEPARTMENT_REFERRAL_MAP.medicine,
  "pcos-low-gi-diet-hormone-balance-meal-guide": DEPARTMENT_REFERRAL_MAP.gynecology,
  "gallbladder-stone-laparoscopic-vs-open-surgery-guide": DEPARTMENT_REFERRAL_MAP.surgery,
  "kidney-stone-laser-treatment-rirs-pcnl-eswl-guide": DEPARTMENT_REFERRAL_MAP.nephrology,
  "appendix-laparoscopic-appendectomy-recovery-guide": DEPARTMENT_REFERRAL_MAP.surgery,
  "hernia-surgery-mesh-repair-laparoscopy-guide": DEPARTMENT_REFERRAL_MAP.surgery,
  "piles-fissure-fistula-laser-vs-open-surgery-guide": DEPARTMENT_REFERRAL_MAP.surgery,
  "cataract-eye-surgery-phaco-iol-lens-types-guide": DEPARTMENT_REFERRAL_MAP.eye,
  "knee-replacement-surgery-tkr-indications-recovery-guide": DEPARTMENT_REFERRAL_MAP.orthopedics,
  "tonsil-surgery-tonsillectomy-adult-child-guide": DEPARTMENT_REFERRAL_MAP.ent,
  "cesarean-section-c-section-wound-care-recovery-guide": DEPARTMENT_REFERRAL_MAP.gynecology,
  "coronary-angiogram-angioplasty-heart-stent-guide": DEPARTMENT_REFERRAL_MAP.cardiology,
};

/**
 * Resolves the contextual specialist referral configuration for a blog post.
 */
export function getDiagnosticDoctorReferral(
  slug: string,
  fallbackDept?: string
): DiagnosticDoctorReferral {
  if (SPECIFIC_TEST_REFERRAL_MAP[slug]) {
    return SPECIFIC_TEST_REFERRAL_MAP[slug];
  }
  if (fallbackDept && DEPARTMENT_REFERRAL_MAP[fallbackDept]) {
    return DEPARTMENT_REFERRAL_MAP[fallbackDept];
  }
  return DEFAULT_DIAGNOSTIC_REFERRAL;
}
