import { BlogPost, DoctorSpecialtyGroup } from "@/types/blog";

const BACK_PAIN_DOCTOR_GROUPS: DoctorSpecialtyGroup[] = [
  {
    department: "orthopedic-spine-specialists",
    departmentNameBn: "অর্থোপেডিক ও স্পাইন সার্জন (হাড়, জয়েন্ট ও মেরুদণ্ড)",
    departmentNameEn: "Orthopedic & Spine Specialists",
    iconName: "Bone",
    descriptionBn:
      "হাড়ের ক্ষয় (অস্টিওআর্থ্রাইটিস), মেরুদণ্ডের হাড় সরে যাওয়া (স্পন্ডাইলোলিস্থেসিস), পেশির টান ও জয়েন্টের ব্যথায় ফেনীর শীর্ষ অর্থোপেডিক বিশেষজ্ঞবৃন্দ।",
    doctors: [
      {
        id: "doc_fenir_ortho_01",
        nameBn: "সহকারী অধ্যাপক ডাঃ জাবেদ জাহাঙ্গীরি",
        nameEn: "Asst. Prof. Dr. Zabed Zahangiri",
        specialtyBn: "অর্থোপেডিক, ট্রমা ও স্পাইন সার্জন",
        specialtyEn: "Orthopedic, Trauma & Spine Surgeon",
        department: "orthopedic-spine-specialists",
        degreesBn: "এমবিবিএস, বিসিএস (স্বাস্থ্য), এমএস (অর্থোপেডিক সার্জারি - বিএসএমএমইউ), BMDC Reg: A-52443",
        designationBn: "সহকারী অধ্যাপক (অর্থোপেডিক), আবদুল মালেক উকিল মেডিকেল কলেজ ও হাসপাতাল",
        chamberNameBn: "লাইফ কেয়ার ডায়াগনস্টিক সেন্টার",
        chamberAddressBn: "বড় জামে মসজিদের পূর্ব পাশে, ট্রাঙ্ক রোড, ফেনী",
        visitingDaysBn: "প্রতিদিন (বিকাল চেম্বার)",
        visitingHoursBn: "বিকাল ৫:০০ - রাত ৮:০০",
        serialPhone: "01882462650, 01752431244",
        consultationFeeBn: "৳৭০০ - ৳৮০০",
        consultantProfileUrl: "/consultants/asst-prof-dr-jabed-jahanggiri",
        featuredBadgeBn: "মেম্বার পার্টনার চেম্বার ও স্পাইন সার্জন",
        partnerStatus: true,
      },
      {
        id: "doc_fenir_ortho_02",
        nameBn: "ডাঃ মোঃ মমিনুল ইসলাম (সোহাগ)",
        nameEn: "Dr. Md. Mominul Islam Sohag",
        specialtyBn: "অর্থোপেডিক বিশেষজ্ঞ ও ট্রমা সার্জন",
        specialtyEn: "Orthopedic Specialist & Trauma Surgeon",
        department: "orthopedic-spine-specialists",
        degreesBn: "এমবিবিএস, বিসিএস (স্বাস্থ্য), ডি-অর্থো (বিএসএমএমইউ), BMDC Reg: A-71807",
        designationBn: "অর্থোপেডিক কনসালটেন্ট, ২৫০ শয্যা আধুনিক জেলা সদর হাসপাতাল, ফেনী",
        chamberNameBn: "ডিডি ল্যাব কনসালটেশন সেন্টার",
        chamberAddressBn: "মা প্লাজা (জিয়া মহিলা কলেজের বিপরীতে), শহীদ শহীদুল্লাহ কায়সার রোড, ফেনী",
        visitingDaysBn: "শুক্রবার, মঙ্গলবার, বুধবার ও রবিবার",
        visitingHoursBn: "বিকাল ৫:০০ - রাত ৮:০০",
        serialPhone: "01898221111, 01898445555",
        consultationFeeBn: "৳৬০০ - ৳৮০০",
        consultantProfileUrl: "/consultants/dr-md-mominul-islam-sohag",
        featuredBadgeBn: "মেম্বার পার্টনার চেম্বার ও সদর হাসপাতাল সার্জন",
        partnerStatus: true,
      },
    ],
  },
  {
    department: "neuro-spine-specialists",
    departmentNameBn: "নিউরোসার্জন ও নিউরোলজিস্ট (স্নায়ু ও স্পাইনাল কর্ড)",
    departmentNameEn: "Neurosurgeons & Spine Nerve Specialists",
    iconName: "Activity",
    descriptionBn:
      "ডিস্ক প্রোল্যাপ্স (PLID), সায়াটিকা স্নায়ুর চাপ, পা অবশ হওয়া, প্রস্রাবের নিয়ন্ত্রণ হারানো ও স্নায়বিক জটিলতায় অভিজ্ঞ বিশেষজ্ঞবৃন্দ।",
    doctors: [
      {
        id: "doc_fenir_neuro_01",
        nameBn: "সহকারী অধ্যাপক ডা. বেলাল হোসেন",
        nameEn: "Asst. Prof. Dr. Belal Hossain",
        specialtyBn: "নিউরোমেডিসিন, স্নায়ুরোগ ও স্পাইন বিশেষজ্ঞ",
        specialtyEn: "Neurology & Spine Specialist",
        department: "neuro-spine-specialists",
        degreesBn: "এমবিবিএস, বিসিএস (স্বাস্থ্য), এমডি (নিউরোলজি), মেম্বার আমেরিকান একাডেমি অফ নিউরোলজি, BMDC Reg: A-38491",
        designationBn: "সহকারী অধ্যাপক (নিউরোলজি বিভাগ), চট্টগ্রাম মেডিকেল কলেজ হাসপাতাল",
        chamberNameBn: "ফেনী মেডিকেল সেন্টার / ডিডি ল্যাব",
        chamberAddressBn: "জহিরিয়া মসজিদের পশ্চিম পাশে, এস.এস.কে রোড, ফেনী",
        visitingDaysBn: "প্রতি মঙ্গলবার, বৃহস্পতিবার ও রবিবার",
        visitingHoursBn: "বিকাল ৪:০০ - রাত ৮:০০",
        serialPhone: "01841925695, 01898221111",
        consultationFeeBn: "৳৭০০ - ৳৮০০",
        consultantProfileUrl: "/consultants/asst-prof-dr-belal-hossain",
        featuredBadgeBn: "মেম্বার পার্টনার চেম্বার ও চমেক সহকারী অধ্যাপক",
        partnerStatus: true,
      },
      {
        id: "doc_fenir_neuro_02",
        nameBn: "সহকারী অধ্যাপক ডাঃ দেওয়ান মুশফিকুর রহমান",
        nameEn: "Asst. Prof. Dr. Dewan Mushfiqur Rahman",
        specialtyBn: "মেডিসিন, স্নায়ু ও স্ট্রোক বিশেষজ্ঞ",
        specialtyEn: "Medicine & Neurology Specialist",
        department: "neuro-spine-specialists",
        degreesBn: "এমবিবিএস, বিসিএস (স্বাস্থ্য), এমডি (নিউরোলজি), এমএসিপি (আমেরিকা), BMDC Reg: A-38691",
        designationBn: "সহকারী অধ্যাপক (নিউরোলজি বিভাগ), ময়মনসিংহ মেডিকেল কলেজ ও হাসপাতাল",
        chamberNameBn: "নিরাময় মেডিকেল সেন্টার",
        chamberAddressBn: "ট্রাঙ্ক রোড (জিরো পয়েন্ট সংলগ্ন), ফেনী",
        visitingDaysBn: "প্রতি শুক্রবার (সকাল চেম্বার)",
        visitingHoursBn: "সকাল ৯:০০ - দুপুর ১:০০",
        serialPhone: "01824908173",
        consultationFeeBn: "৳৮০০ - ৳১,০০০",
        consultantProfileUrl: "/consultants/asst-prof-dr-deoyan-mushfikur-rahman",
        featuredBadgeBn: "মেম্বার পার্টনার চেম্বার ও আমেরিকান কলেজ মেম্বার",
        partnerStatus: true,
      },
    ],
  },
];

export const BACK_PAIN_ORTHOPEDIC_OR_NEUROSURGEON_GUIDE: BlogPost = {
  slug: "back-pain-sciatica-orthopedic-or-neurosurgeon-guide",
  titleBn:
    "কোমর ব্যথা ও পায়ে ঝিমঝিম: অর্থোপেডিক নাকি নিউরোসার্জন? ডিস্ক প্রোল্যাপ্স ও সায়াটিকা গাইড ২০২৬ | হেলথ ক্লাব",
  titleEn:
    "Back Pain & Sciatica in Feni: Orthopedic or Neurosurgeon? Disc Prolapse & Spine Care Guide 2026",
  excerptBn:
    "কোমর ব্যথা, পায়ের দিকে নামা তীব্র টনটন ব্যথা ও পায়ে ঝিমঝিম বা অবশভাব হলে অর্থোপেডিক নাকি নিউরোসার্জন দেখাবেন? পিএলআইডি ও সায়াটিকা লক্ষণ, ফেনী সদরের বিশেষজ্ঞ ডাক্তার, এমআরআই ও এক্স-রে টেস্টে ১০-৩০% মেম্বার ছাড়: 01886-763849।",
  excerptEn:
    "Clinical guide to lumbar spine pain, PLID disc prolapse and sciatica nerve compression: choosing between orthopedic and neurosurgeon, MRI evaluation in Feni Sadar, and 10-30% Health Club member discounts.",
  category: "orthopedic-guide",
  categoryNameBn: "অর্থোপেডিক ও ট্রমা কেয়ার গাইড",
  categoryNameEn: "Orthopedics & Trauma Care",
  publishedDate: "2026-10-31",
  modifiedDate: "2026-10-31",
  readTimeBn: "১২ মিনিট পাঠ",
  readTimeEn: "12 min read",
  author: {
    nameBn: "হেলথ ক্লাব মেডিকেল এডিটোরিয়াল টিম",
    nameEn: "Health Club Medical Editorial Team",
    roleBn: "স্পাইন ও মাসকুলোস্কেলিটাল রিসার্চ ডেস্ক",
    roleEn: "Spine & Musculoskeletal Research Desk",
    avatarUrl: "/images/member-card-logo.webp",
  },
  reviewedBy: {
    doctorNameBn: "হেলথ ক্লাব এডিটোরিয়াল টিম",
    doctorNameEn: "Health Club Editorial Team",
    degreesBn: "মেডিকেল কনটেন্ট, ডায়াগনস্টিক তথ্য ও স্বাস্থ্যসেবা যাচাইকরণ টিম",
    specialtyBn: "স্বাস্থ্যসেবা তথ্য সংকলন ও এডিটোরিয়াল রিভিউ",
    reviewDateBn: "৩১ অক্টোবর, ২০২৬",
  },
  coverImage: "/images/blog/best-orthopedic-doctors-in-feni.webp",
  coverImageAlt:
    "Back Pain and Sciatica Orthopedic or Neurosurgeon Guide Feni 2026",
  tags: [
    "কোমর ব্যথা কোন ডাক্তার দেখাবো",
    "পায়ে ঝিমঝিম ও সায়াটিকা ব্যথা",
    "ডিস্ক প্রোল্যাপ্স চিকিৎসা ফেনী",
    "অর্থোপেডিক নাকি নিউরোসার্জন",
    "ফেনী অর্থোপেডিক ডাক্তার",
    "back pain doctor feni",
    "sciatica disc prolapse plid",
    "mri spine cost in feni",
  ],
  metaKeywords: [
    "কোমর ব্যথা কোন ডাক্তার দেখাবো",
    "পায়ে ঝিমঝিম করলে কোন ডাক্তার দেখাবেন",
    "ডিস্ক প্রোল্যাপ্স পিএলআইডি চিকিৎসা",
    "সায়াটিকা ব্যথার লক্ষণ ও প্রতিকার",
    "ফেনী অর্থোপেডিক বিশেষজ্ঞ ডাক্তার",
    "ফেনী নিউরোমেডিসিন ও স্পাইন ডাক্তার",
    "back pain orthopedic or neurosurgeon",
    "sciatica nerve pain specialist feni",
    "mri lumbar spine price feni",
    "health club feni member discount",
  ],
  keyHighlightsBn: [
    "সাধারণ কোমর ব্যথা বনাম নার্ভ কম্প্রেশন: দীর্ঘক্ষণ বসে থাকা বা ভারী জিনিস তোলায় মাংসপেশির টানের ব্যথা সাধারণত কোমরেই সীমাবদ্ধ থাকে। কিন্তু কোমরের ব্যথা যদি নিতম্ব হয়ে পায়ের দিকে কারেন্টের শকের মতো নামে (Sciatica), তবে তা ডিস্ক প্রোল্যাপ্সজনিত স্নায়ুচাপের লক্ষণ।",
    "অর্থোপেডিক ডাক্তার কখন দেখাবেন: হাড়ের ক্ষয়জনিত স্পন্ডিলাইটিস, ফ্র্যাকচার, জয়েন্টে ব্যথা বা হাড় সরে যাওয়ার কারণে কোমর ব্যথা হলে অর্থোপেডিক কনসালটেন্ট দেখা উপযুক্ত।",
    "নিউরোসার্জন / নিউরোলজিস্ট কখন দেখাবেন: পায়ে ঝিমঝিম, অসাড়তা, আঙুল নাড়াতে না পারা (Foot Drop), এবং প্রস্রাব-পায়খানার নিয়ন্ত্রণ হারিয়ে ফেলা (Cauda Equina Syndrome) জরুরি স্নায়ুরোগ।",
    "অপারেশন ছাড়া সুস্থতা: প্রায় ৯০% পিএলআইডি ও সায়াটিকা রোগী সঠিক ফিজিওথেরাপি, বিশ্রাম ও স্বল্পমেয়াদী ওষুধের মাধ্যমে অপারেশন ছাড়াই পুরোপুরি সুস্থ হয়ে ওঠেন।",
    "ফেনী সদর পার্টনার ডায়াগনস্টিক সুবিধা: হেলথ ক্লাব মেম্বার কার্ড থাকলে ডিজিটাল স্পাইন এক্স-রে ও লাম্বার এমআরআই (MRI) পরীক্ষায় পার্টনার ল্যাবে ১০-৩০% সরাসরি ছাড়।",
  ],
  geoAnswerCapsule: {
    directAnswerBn:
      "কোমরের ব্যথা যদি কেবল কোমরেই সীমাবদ্ধ থাকে এবং ওঠাবসা বা হাঁটাচলায় হাড় ও পেশিতে ব্যথা লাগে, তবে অর্থোপেডিক ডাক্তার দেখাবেন। তবে কোমর থেকে ব্যথা যদি বিদ্যুৎ চমকানোর মতো এক বা উভয় পায়ে নেমে আসে, পায়ে ঝিমঝিম বা অবশভাব হয় এবং পায়ের জোর কমে যায় (Sciatica / PLID), তবে স্নায়ু ও স্পাইন বিশেষজ্ঞ (নিউরোসার্জন বা নিউরোলজিস্ট) দেখানো জরুরি। ফেনী সদরে অনুমোদিত পার্টনার ডায়াগনস্টিক সেন্টারে হেলথ ক্লাব কার্ডে স্পাইন এমআরআই ও এক্স-রে টেস্টে ১০% থেকে ৩০% নিশ্চিত মেম্বার ছাড় প্রযোজ্য (হটলাইন: 01886-763849)।",
    directAnswerEn:
      "Localized mechanical back pain due to bone degeneration or muscular strain is best managed by an Orthopedic specialist. However, radiating electric pain down the legs with numbness and tingling (Sciatica / PLID disc prolapse) requires a Neurosurgeon or Spine Neurologist. In Feni Sadar, Health Club verified members receive 10-30% direct discounts on Lumbar MRI and Digital X-Rays.",
    quickTakeawaysBn: [
      "অর্থোপেডিক সার্জন: হাড়ের ক্ষয়, ফ্র্যাকচার, পেশির টান ও জয়েন্টজনিত কোমর ব্যথা।",
      "নিউরোসার্জন/নিউরোলজিস্ট: সায়াটিকা, ডিস্ক প্রোল্যাপ্স, পায়ে অবশভাব ও নার্ভ কম্প্রেশন।",
      "জরুরি রেড-ফ্ল্যাগ: হঠাৎ প্রস্রাব-পায়খানার নিয়ন্ত্রণ হারালে ২৪ ঘণ্টার মধ্যে ইমার্জেন্সি স্পাইন সার্জারি প্রয়োজন।",
      "ফেনী সদর পার্টনার ল্যাবে মেম্বারদের জন্য ১০-৩০% সরাসরি ছাড় প্রযোজ্য (হটলাইন: 01886-763849)।",
    ],
    referenceFees: [
      {
        serviceNameBn: "ডিজিটাল এক্স-রে লাম্বো-স্যাক্রাল স্পাইন (Digital X-Ray LS Spine)",
        regularPriceRangeBn: "৳৫০০ - ৳৮০০",
        discountBadgeBn: "১০-৩০% মেম্বার ছাড়",
      },
      {
        serviceNameBn: "এমআরআই লাম্বার স্পাইন (MRI Lumbar Spine 1.5T)",
        regularPriceRangeBn: "৳৪,৫০০ - ৳৭,০০০",
        discountBadgeBn: "১০-৩০% মেম্বার ছাড়",
      },
      {
        serviceNameBn: "বিশেষায়িত ফিজিওথেরাপি সেশন (Specialized Physiotherapy)",
        regularPriceRangeBn: "৳৩০০ - ৳৬০০",
        discountBadgeBn: "১০-৩০% মেম্বার ছাড়",
      },
      {
        serviceNameBn: "বোন মিনারেল ডেনসিটি টেস্ট (BMD / DEXA Scan)",
        regularPriceRangeBn: "৳২,০০০ - ৳৩,০০০",
        discountBadgeBn: "১০-৩০% মেম্বার ছাড়",
      },
    ],
    verifiedNoteBn:
      "ফেনী সদরের অনুমোদিত পার্টনার ডায়াগনস্টিক সেন্টারে মেম্বারদের জন্য উল্লেখিত ছাড় প্রযোজ্য।",
  },
  introParagraphsBn: [
    "বর্তমান সময়ে দীর্ঘক্ষণ ডেস্কে বসে কাজ করা, নিয়মিত শরীরচর্চার অভাব এবং ভুল ভঙ্গিমায় ভারী জিনিস তোলার কারণে কোমর ব্যথা একটি মহামারী আকার ধারণ করেছে। কিন্তু রোগীরা সবচেয়ে বেশি বিভ্রান্ত হন একজন অর্থোপেডিক ডাক্তার নাকি নিউরোসার্জনের কাছে যাবেন তা নিয়ে। সঠিক সময়ে সঠিক রোগ নির্ণয় না হলে সামান্য ডিস্কের সমস্যা দীর্ঘস্থায়ী স্নায়ুর ক্ষতিতে রূপ নিতে পারে।",
    "## কোমর ব্যথা ও পায়ে ঝিমঝিম করলে কোন বিশেষজ্ঞ ডাক্তার দেখাবেন?\n\nআপনার ব্যথার উপসর্গ বিশ্লেষণ করে চিকিৎসকের ধরন নির্বাচন করুন:\n\n| ক্লিনিক্যাল উপসর্গ | অর্থোপেডিক বিশেষজ্ঞ | নিউরোসার্জন বা স্পাইন বিশেষজ্ঞ |\n| :--- | :--- | :--- |\n| **ব্যথার প্রধান উৎস** | মেরুদণ্ডের হাড়ের ক্ষয়, অস্টিওপোরোসিস বা মাংসপেশির টান | ইন্টারভার্টিব্রাল ডিস্ক বের হয়ে স্নায়ুর ওপর চাপ (PLID) |\n| **ব্যথা ছড়িয়ে পড়া** | ব্যথা সাধারণত কোমর বা পিঠেই সীমাবদ্ধ থাকে | কোমর থেকে নিতম্ব হয়ে পায়ের পাতা ও আঙুলে নামে (সায়াটিকা) |\n| **অনুভূতির পরিবর্তন** | কোনো অসাড়তা বা অবশভাব থাকে না | পায়ে ঝিমঝিম, অবশ বা সুচ ফোটার মতো অনুভূতি হয় |\n| **পায়ের শক্তি** | পায়ের পেশির স্বাভাবিক শক্তি বজায় থাকে | পা দুর্বল হয়ে পড়ে, জুতা বা স্যান্ডেল পা থেকে খুলে যায় (Foot Drop) |\n| **পরীক্ষার প্রয়োজন** | ডিজিটাল এক্স-রে ও বোন ডেনসিটোমেট্রি (BMD) | ১.৫ টেসলা হাই-রেজোলিউশন লাম্বার এমআরআই (MRI) |",
    "## ডিস্ক প্রোল্যাপ্স (PLID) ও সায়াটিকা ব্যথার আধুনিক চিকিৎসা\n\nইন্টারভার্টিব্রাল ডিস্ক হলো মেরুদণ্ডের কশেরুকাগুলোর মাঝখানে থাকা নরম জেলির মতো কুশন। যখন এই কুশন ফেটে গিয়ে ভেতর থেকে জেলি বের হয়ে স্নায়ুমূলে চাপ দেয়, তখন তাকে **পিএলআইডি (Prolapsed Lumbar Intervertebral Disc)** বলা হয়। এই স্নায়ুটিই পা পর্যন্ত বিস্তৃত, যার কারণে পায়ে তীব্র ব্যথা হয় যাকে **সায়াটিকা** বলে।\n\nমনে রাখবেন, পিএলআইডি মানেই সার্জারি নয়। ৯০% এর বেশি রোগী আধুনিক ফিজিওথেরাপি (ট্র্যাকশন, শর্টওয়েভ ডায়াথার্মি, কোর স্ট্যাবিলিটি এক্সারসাইজ) এবং মেরুদণ্ডের সঠিক ভঙ্গিমা বজায় রাখার মাধ্যমে পুরোপুরি আরোগ্য লাভ করেন। তবে তীব্র স্নায়ু অবশ হয়ে গেলে এন্ডোস্কপিক বা মাইক্রোসার্জারির মাধ্যমে বের হয়ে আসা ডিস্কের অংশটুকু অপসারণ করা হয়।",
    "## ফেনী সদর হাসপাতালে অর্থোপেডিক ও ফিজিওথেরাপি সেবা\n\nফেনী ২৫০ শয্যা জেলা সদর হাসপাতালে দক্ষ অর্থোপেডিক কনসালটেন্ট এবং ট্রমা সার্জারি টিম সার্বক্ষণিক দায়িত্ব পালন করেন। মাত্র ৳১০ সরকারি ফি-তে বহির্বিভাগে স্পাইন পরীক্ষা ও পরামর্শ পাওয়া যায়। বিস্তারিত চেম্বার তালিকা ও টেস্ট খরচের তথ্যের জন্য [ফেনী অর্থোপেডিক ডাক্তার তালিকা](/blog/best-orthopedic-doctors-in-feni) এবং [ফিজিওথেরাপি গাইড](/blog/best-physiotherapy-centers-in-feni) পরিদর্শন করুন।",
  ],
  doctorGroups: BACK_PAIN_DOCTOR_GROUPS,
  selectionGuideBn: {
    titleBn: "৪টি ধাপে কোমর ব্যথা ও সায়াটিকার সঠিক চিকিৎসা ব্যবস্থাপনা",
    pointsBn: [
      {
        title: "১ম ধাপ: রেড-ফ্ল্যাগ লক্ষণ পরীক্ষা",
        desc: "প্রস্রাব-পায়খানার অনুভূতি হারানো বা পা হঠাৎ অসাড় হয়ে গেলে কালবিলম্ব না করে সরাসরি জরুরি হাসপাতালে যান।",
      },
      {
        title: "২য় ধাপ: ডিজিটাল এক্স-রে ও এমআরআই",
        desc: "হাড়ের ক্ষয় বুঝতে এক্স-রে এবং স্নায়ুর সুনির্দিষ্ট চাপ দেখতে লাম্বার স্পাইনের এমআরআই পরীক্ষা অত্যন্ত নির্ভরযোগ্য।",
      },
      {
        title: "৩য় ধাপ: স্পাইন বিশেষজ্ঞ ও ফিজিওথেরাপি কনসালটেশন",
        desc: "রিপোর্টের ভিত্তিতে অর্থোপেডিক বা নিউরোসার্জনের পরামর্শ নিন এবং চিকিৎসকের নির্দেশ অনুযায়ী ফিজিওথেরাপি শুরু করুন।",
      },
      {
        title: "৪র্থ ধাপ: হেলথ ক্লাব মেম্বারশিপে সাশ্রয়",
        desc: "ফেনী সদরের পার্টনার ডায়াগনস্টিক ল্যাব ও ফিজিওথেরাপি সেন্টারে মেম্বার কার্ডে ১০-৩০% নিশ্চিত ছাড় উপভোগ করুন।",
      },
    ],
  },
  faqs: [
    {
      questionBn: "কোমর ব্যথা ও পায়ে ঝিমঝিম করলে কোন বিশেষজ্ঞ ডাক্তার দেখাবেন?",
      questionEn: "Which doctor to consult for back pain and radiating leg numbness?",
      answerBn:
        "কোমর থেকে ব্যথা যদি পায়ের দিকে নেমে আসে এবং পায়ে ঝিমঝিম বা অবশভাব থাকে (সায়াটিকা), তবে নিউরোসার্জন বা নিউরোলজিস্ট দেখাবেন। ব্যথা কেবল কোমরে সীমাবদ্ধ থাকলে ও হাড়ের ক্ষয় হলে অর্থোপেডিক বিশেষজ্ঞ দেখানো উপযুক্ত।",
      answerEn:
        "If back pain radiates down the leg with tingling and numbness (sciatica), consult a neurosurgeon or spine neurologist. If pain is localized to the lower back without nerve involvement, see an orthopedic surgeon.",
    },
    {
      questionBn: "ডিস্ক প্রোল্যাপ্স (PLID) হলে কি সবসময় অপারেশন করতে হয়?",
      questionEn: "Does disc prolapse (PLID) always require surgery?",
      answerBn:
        "না, প্রায় ৯০% ক্ষেত্রে অপারেশনের কোনো প্রয়োজন হয় না। পরিপূর্ণ বিশ্রাম, ওজন নিয়ন্ত্রণ, মেরুদণ্ডের ফিজিওথেরাপি এবং স্বল্পমেয়াদী প্রদাহনাশক ওষুধের মাধ্যমে রোগী সম্পূর্ণ স্বাভাবিক জীবনে ফিরে আসতে পারেন।",
      answerEn:
        "No, approximately 90% of PLID patients recover without surgery through specialized physiotherapy, structured rest, posture correction, and medical management.",
    },
    {
      questionBn: "কোমর ব্যথায় কখন তাৎক্ষণিক জরুরি হাসপাতালে যেতে হবে?",
      questionEn: "When is lower back pain a medical emergency?",
      answerBn:
        "কোমর ব্যথার সাথে যদি প্রস্রাব বা পায়খানার স্বাভাবিক নিয়ন্ত্রণ হারিয়ে যায়, পায়ের পাতা অবশ হয়ে ঝুলে পড়ে (Foot Drop) বা তীব্র জ্বর থাকে, তবে ২৪ ঘণ্টার মধ্যে জরুরি হাসপাতালে যেতে হবে। এটি কউডা ইকুইনা সিন্ড্রোমের জরুরি লক্ষণ।",
      answerEn:
        "Loss of bowel or bladder control, progressive foot drop, or numbness in the genital/saddle area indicates Cauda Equina Syndrome requiring emergency spine decompression within 24 hours.",
    },
    {
      questionBn: "ফেনী সদর হাসপাতালে কি কোমর ব্যথা ও ফিজিওথেরাপি চিকিৎসা পাওয়া যায়?",
      questionEn: "Are back pain and physiotherapy care available at Feni Sadar Hospital?",
      answerBn:
        "হ্যাঁ, ফেনী ২৫০ শয্যা জেনারেল হাসপাতালের বহির্বিভাগে মাত্র ১০ টাকার সরকারি টিকেটে অর্থোপেডিক বিশেষজ্ঞ কনসালটেশন এবং ফিজিওথেরাপি ইউনিটের সেবা পাওয়া যায়।",
      answerEn:
        "Yes, Feni 250-Bed General Hospital provides orthopedic specialist consultations and physiotherapy rehabilitation at a nominal ৳10 government ticket.",
    },
  ],
  relatedSlugs: [
    "best-orthopedic-doctors-in-feni",
    "best-neurologists-in-feni",
    "best-physiotherapy-in-feni",
    "feni-ct-scan-and-mri-test-price-guide",
  ],
};

