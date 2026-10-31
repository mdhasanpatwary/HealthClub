import { SymptomItem } from "./types";

export const skinSymptoms: SymptomItem[] = [
  {
    id: "hair-fall-alopecia",
    slug: "hair-fall-alopecia",
    guideSlug: "hair-fall-dandruff-skin-dermatologist-guide",
    titleBn: "অতিরিক্ত চুল পড়া ও সিঁথি ফাঁকা হওয়া (Excessive Hair Fall & Alopecia)",
    titleEn: "Hair Fall & Alopecia",
    popularQueryBn: "অতিরিক্ত চুল পড়া",
    queryAliases: ["চুল পড়া", "চুল পাতলা হওয়া", "টাক পড়া", "hair fall", "alopecia"],
    bodyPartBn: "চুল ও মাথার স্ক্যাল্প",
    bodyPartCategory: "skin",
    blufAnswerBn:
      "প্রতিদিন ১০০টির বেশি চুল পড়া, সিঁথি চওড়া হওয়া বা মাথার নির্দিষ্ট স্থান গোল হয়ে খালি হয়ে যাওয়া (Alopecia) হরমোন ভারসাম্যহীনতা, রক্তে ফেরিটিন বা ভিটামিন ডি ঘাটতির লক্ষণ। বাণিজ্যিক তেল বাদ দিয়ে ডার্মাটোলজিস্টের পরামর্শে চিকিৎসা নেওয়া দরকার।",
    specialtySlug: "dermatology",
    specialtyNameBn: "চর্ম ও হেয়ার বিশেষজ্ঞ (ডার্মাটোলজিস্ট)",
    specialtyNameEn: "Dermatologist & Trichologist",
    possibleCausesBn: [
      "টেলোজেন এফ্লুভিয়াম (জ্বর, ডেঙ্গু বা প্রসব পরবর্তী চুল পড়া)",
      "অ্যান্ড্রোজেনেটিক অ্যালোপেসিয়া (বংশগত পুরুষ/মহিলা প্যাটার্ন টাক)",
      "রক্তে আয়রন ও ফেরিটিনের মারাত্মক ঘাটতি",
    ],
    initialActionsBn: [
      "চুলে অতিরিক্ত কেমিক্যাল বা হিট দেওয়া বন্ধ করুন",
      "রক্তে হিমোগ্লোবিন, ফেরিটিন ও থাইরয়েড টেস্ট করান",
      "চটকদার হেয়ার অয়েল ছেড়ে বিএমডিসি চর্ম বিশেষজ্ঞের পরামর্শ নিন",
    ],
    redFlagsBn: [
      "মাথার চামড়ায় কয়েনের মতো সম্পূর্ণ মসৃণ গোল টাক হয়ে যাওয়া (Alopecia Areata)",
      "চুল পড়ার সাথে মাথার ত্বকে তীব্র ঘা, পুঁজ বা ক্ষত হওয়া",
    ],
    emergencyActionTextBn:
      "স্ক্যাল্পে তীব্র ইনফেকশন হলে ফলিকল নষ্ট হওয়া রোধে দ্রুত চর্মরোগ বিশেষজ্ঞ দেখান।",
    relatedTests: [
      {
        testNameBn: "সিরাম ফেরিটিন ও সিবিসি (Serum Ferritin & CBC)",
        testNameEn: "Serum Ferritin & Hemoglobin",
        purposeBn: "শরীরে জমা আয়রনের ঘাটতি নিখুঁতভাবে দেখা",
        regularPriceRangeBn: "৳১,০০০ - ৳১,৫০০",
        memberDiscountBn: "১০-৩০% মেম্বার ছাড়",
      },
      {
        testNameBn: "সিরাম টিএসএইচ (Serum TSH)",
        testNameEn: "Serum TSH",
        purposeBn: "থাইরয়েড হরমোনজনিত চুল পড়া নিশ্চিতকরণ",
        regularPriceRangeBn: "৳৫০০ - ৳৮০০",
        memberDiscountBn: "১০-৩০% মেম্বার ছাড়",
      },
    ],
    faqs: [
      {
        qBn: "তেল মাখলে কি চুল পড়া বন্ধ হয়?",
        aBn: "না, তেল শুধু চুলের কন্ডিশনিং করে। চুলের গোড়ায় পুষ্টি পৌঁছায় রক্ত সংবহনের মাধ্যমে, তাই রক্তে আয়রন ও পুষ্টির ঘাটতি পূরণ করাই মূল চিকিৎসা।",
        qEn: "Does hair oil stop hair fall?",
        aEn: "No. Hair oils only lubricate hair shafts. Hair follicles are nourished via microcirculation; correcting internal ferritin and hormonal deficiencies is required.",
      },
    ],
  },
  {
    id: "severe-dandruff-seborrheic",
    slug: "severe-dandruff-seborrheic",
    guideSlug: "hair-fall-dandruff-skin-dermatologist-guide",
    titleBn: "মাথার তীব্র খুশকি ও তেলতেলে আঁশ (Severe Dandruff & Seborrheic Dermatitis)",
    titleEn: "Severe Dandruff & Seborrhea",
    popularQueryBn: "মাথার তীব্র খুশকি",
    queryAliases: ["খুশকি", "মাথার চামড়া ওঠা", "খুশকির চুলকানি", "dandruff", "seborrheic dermatitis"],
    bodyPartBn: "মাথার ত্বক ও ভ্রু",
    bodyPartCategory: "skin",
    blufAnswerBn:
      "মাথার চামড়ায় হলুদ তেলতেলে আঁশ জমা, তীব্র চুলকানি এবং চুলকানোর পর লালচে হয়ে যাওয়া সেবোরিক ডার্মাটাইটিসের লক্ষণ। ম্যালাসেসিয়া ছত্রাকের অতিরিক্ত বৃদ্ধির কারণে এটি হয়। অ্যান্টিফাঙ্গাল কিটোকোনাজল শ্যাম্পু ব্যবহারে এটি দ্রুত নিরাময় হয়।",
    specialtySlug: "dermatology",
    specialtyNameBn: "চর্ম ও স্কিন বিশেষজ্ঞ",
    specialtyNameEn: "Dermatologist",
    possibleCausesBn: [
      "ম্যালাসেসিয়া ছত্রাকের বিস্তার (Malassezia Overgrowth)",
      "মাথার ত্বকে অতিরিক্ত তেলের নিঃসরণ (Seborrhea)",
      "অতিরিক্ত মানসিক চাপ ও অপর্যাপ্ত স্ক্যাল্প পরিষ্কার রাখা",
    ],
    initialActionsBn: [
      "মাথায় তেল বা নারকেল তেল মাখা সম্পূর্ণ বন্ধ রাখুন (তেল ছত্রাকের খাদ্য)",
      "সপ্তাহে ২-৩ দিন ২% কিটোকোনাজল শ্যাম্পু দিয়ে ৫ মিনিট রেখে ধুয়ে ফেলুন",
      "অন্যের চিরুনি বা তোয়ালে ব্যবহার করবেন না",
    ],
    redFlagsBn: [
      "খুশকির পুরু স্তর কান, ভ্রু ও বুকের মাঝখানে ছড়িয়ে পড়া",
      "মাথার চামড়া ফেটে রক্ত ও পুঁজ বের হওয়া",
    ],
    emergencyActionTextBn:
      "খুশকি সারা শরীরে ছড়িয়ে পড়লে সেকেন্ডারি ইনফেকশন রোধে চর্ম বিশেষজ্ঞ দেখান।",
    relatedTests: [
      {
        testNameBn: "স্ক্যাল্প ডার্মাটোস্কপি পরীক্ষা (Scalp Dermoscopy)",
        testNameEn: "Dermoscopy of Scalp",
        purposeBn: "খুশকি নাকি স্ক্যাল্প সোরিয়াসিস তা সুনির্দিষ্ট পার্থক্যকরণ",
        regularPriceRangeBn: "৳৮০০ - ৳১,২০০",
        memberDiscountBn: "১০-৩০% মেম্বার ছাড়",
      },
    ],
    faqs: [
      {
        qBn: "খুশকি হলে মাথায় তেল দেওয়া কি ভালো?",
        aBn: "কখনোই না! তেল দিলে খুশকির ছত্রাক আরও দ্রুত বংশবৃদ্ধি করে এবং খুশকি দ্বিগুণ বেড়ে যায়। খুশকি থাকলে মাথায় তেল দেওয়া সম্পূর্ণ নিষেধ।",
        qEn: "Should I apply oil if I have dandruff?",
        aEn: "Never. Malassezia yeast feeds on lipophilic fatty acids in oils. Applying hair oil exacerbates seborrheic dermatitis.",
      },
    ],
  },
  {
    id: "skin-rash-allergy",
    slug: "skin-rash-allergy",
    titleBn: "চামড়ায় লাল চাকা ও তীব্র চুলকানি (Urticaria & Skin Rash / Hives)",
    titleEn: "Urticaria & Skin Allergy",
    popularQueryBn: "ত্বকের অ্যালার্জি ও লাল চাকা",
    queryAliases: ["ত্বকে চুলকানি", "আমবাত", "লাল চাকা হওয়া", "urticaria", "skin allergy rash"],
    bodyPartBn: "ত্বক ও পুরো শরীর",
    bodyPartCategory: "skin",
    blufAnswerBn:
      "চামড়ায় হঠাৎ মশার কামড়ের মতো চাকা চাকা লাল ফোলা ওঠা এবং অসহ্য চুলকানি আর্টিকারিয়া বা আমবাতের লক্ষণ। চিংড়ি, গরুর মাংস, বেগুন বা ধুলোবালির হিস্টামিন রিঅ্যাকশনে এটি ঘটে। অ্যান্টিহিস্টামিন ও অ্যালার্জি বিশেষজ্ঞের পরামর্শ প্রয়োজন।",
    specialtySlug: "dermatology",
    specialtyNameBn: "চর্ম ও অ্যালার্জি বিশেষজ্ঞ",
    specialtyNameEn: "Allergist & Dermatologist",
    possibleCausesBn: [
      "অ্যাকিউট বা ক্রনিক আর্টিকারিয়া (Urticaria)",
      "খাবার বা ওষুধের অ্যালার্জি প্রতিক্রিয়া",
      "পোকার কামড় বা কোল্ড অ্যালার্জি",
    ],
    initialActionsBn: [
      "আক্রান্ত স্থানে ঠান্ডা পানির সেঁক বা ক্যালামাইন লোশন লাগান",
      "চুলকাবেন না, নখ দিয়ে চুলকালে ইনফেকশন ছড়াতে পারে",
      "চিকিৎসকের পরামর্শে উপযুক্ত অ্যান্টিহিস্টামিন ট্যাবলেট গ্রহণ করুন",
    ],
    redFlagsBn: [
      "ত্বকের চুলকানির সাথে ঠোঁট, জিহ্বা ও চোখের পাতা ফুলে যাওয়া (Angioedema)",
      "শ্বাস নিতে কষ্ট হওয়া বা গলা আটকে আসা (Anaphylaxis)",
    ],
    emergencyActionTextBn:
      "ঠোঁট ফুলে শ্বাসকষ্ট শুরু হলে তাৎক্ষণিক জীবনরক্ষাকারী ইনজেকশনের জন্য হাসপাতালে যান।",
    relatedTests: [
      {
        testNameBn: "সিরাম টোটাল আইজিই টেস্ট (Serum Total IgE)",
        testNameEn: "Serum Total IgE Allergy Screen",
        purposeBn: "রক্তে সামগ্রিক অ্যালার্জির মাত্রা নিরূপণ",
        regularPriceRangeBn: "৳৮০০ - ৳১,৪০০",
        memberDiscountBn: "১০-৩০% মেম্বার ছাড়",
      },
    ],
    faqs: [
      {
        qBn: "অ্যালার্জি কি সারাজীবনের জন্য পুরোপুরি ভালো হয়?",
        aBn: "কোন খাবারে অ্যালার্জি তা শনাক্ত করে তা এড়িয়ে চললে এবং চিকিৎসকের নির্দেশিত ওষুধ খেলে ব্যক্তি সম্পূর্ণ সুস্থ ও লক্ষণমুক্ত থাকতে পারেন।",
        qEn: "Can allergies be cured permanently?",
        aEn: "While genetic atopy persists, identifying triggers, environmental control, and modern antihistamines keep patients symptom-free.",
      },
    ],
  },
  {
    id: "ringworm-fungal-infection",
    slug: "ringworm-fungal-infection",
    guideSlug: "hair-fall-dandruff-skin-dermatologist-guide",
    titleBn: "দাদ ও শরীরের খাঁজে গোল চাকা চুলকানি (Tinea / Ringworm Infection)",
    titleEn: "Ringworm & Fungal Tinea",
    popularQueryBn: "দাদ ও চুলকানি",
    queryAliases: ["দাদ", "রিংওয়ার্ম", "কুঁচকিতে চুলকানি", "tinea corporis", "fungal infection"],
    bodyPartBn: "ত্বক, কুঁচকি ও বগল",
    bodyPartCategory: "skin",
    blufAnswerBn:
      "ত্বকে গোল কয়েনের মতো লাল চাকা, যার চারপাশের বর্ডার উঁচু ও দানাদার এবং মাঝখানটা পরিষ্কার হয়ে তীব্র চুলকায়, তাকে দাদ (Tinea) বলে। স্টেরয়েড ক্রিম সম্পূর্ণ বর্জন করে পূর্ণ মেয়াদে অ্যান্টিফাঙ্গাল ট্যাবলেট ও লোশন ব্যবহার করা আবশ্যক।",
    specialtySlug: "dermatology",
    specialtyNameBn: "চর্মরোগ বিশেষজ্ঞ",
    specialtyNameEn: "Dermatologist",
    possibleCausesBn: [
      "ডার্মাটোফাইট ছত্রাক সংক্রমণ (Tinea Corporis / Cruris)",
      "আর্দ্র ভেজা আবহাওয়া ও অতিরিক্ত ঘাম হওয়া",
      "আক্রান্ত ব্যক্তির গামছা, বিছানা বা কাপড় ব্যবহার করা",
    ],
    initialActionsBn: [
      "ফার্মেসি থেকে স্টেরয়েড মিশ্রিত কোনো ক্রিম (যেমন ডার্মোমিক্স) ভুলেও লাগাবেন না",
      "ব্যবহৃত কাপড় গরম পানিতে সাবান দিয়ে ধুয়ে রোদে উল্টো করে শুকান",
      "আক্রান্ত স্থান সবসময় শুকনো রাখুন এবং সুতি ঢিলেঢালা পোশাক পরুন",
    ],
    redFlagsBn: [
      "স্টেরয়েড ব্যবহারের ফলে দাদ সারা শরীরে অস্বাভাবিক ছড়িয়ে পড়া (Tinea Incognito)",
      "চামড়া ফেটে পুঁজ ও তীব্র ব্যাক্টেরিয়াল ইনফেকশন তৈরি হওয়া",
    ],
    emergencyActionTextBn:
      "দাদ সারা শরীরে ছড়িয়ে পড়লে ও পুঁজ হলে দ্রুত চর্ম বিশেষজ্ঞ দেখান।",
    relatedTests: [
      {
        testNameBn: "স্কিন স্ক্র্যাপিং ফাঙ্গাল কেওএইচ টেস্ট (Skin Scraping KOH Mount)",
        testNameEn: "KOH Mount for Fungus",
        purposeBn: "মাইক্রোস্কোপে ছত্রাকের হাইফা সরাসরি শনাক্তকরণ",
        regularPriceRangeBn: "৳৩০০ - ৳৫০০",
        memberDiscountBn: "১০-৩০% মেম্বার ছাড়",
      },
    ],
    faqs: [
      {
        qBn: "দাদে স্টেরয়েড ক্রিম লাগালে কী ক্ষতি হয়?",
        aBn: "স্টেরয়েড ক্রিম সাময়িক চুলকানি কমালেও ছত্রাককে ধ্বংস করে না, বরং ছত্রাকের খাবার হিসেবে কাজ করে রোগকে বহুগুণ ছড়িয়ে দেয় এবং চামড়া স্থায়ীভাবে নষ্ট করে।",
        qEn: "What happens if steroid creams are used on ringworm?",
        aEn: "Topical steroids suppress local immunity, converting the infection into intractable Tinea Incognito while causing irreversible skin atrophy.",
      },
    ],
  },
  {
    id: "scabies-night-itching",
    slug: "scabies-night-itching",
    titleBn: "আঙুলের ফাঁকে রাতে তীব্র চুলকানি ও পাঁচড়া (Scabies / Night Itching)",
    titleEn: "Scabies & Nocturnal Itch",
    popularQueryBn: "পাঁচড়া ও রাতে তীব্র চুলকানি",
    queryAliases: ["পাঁচড়া", "স্ক্যাবিস", "আঙুলের ফাঁকে চুলকানি", "scabies", "রাতে বেশি চুলকানো"],
    bodyPartBn: "আঙুলের ফাঁক, কবজি ও ত্বক",
    bodyPartCategory: "skin",
    blufAnswerBn:
      "হাতের আঙুলের ফাঁকে, কবজিতে বা নাভির চারপাশে ছোট ছোট দানাদার ফুসকুড়ি এবং রাতে বিছানায় গেলে অসহ্য চুলকানি স্ক্যাবিসের ক্লাসিক্যাল লক্ষণ। এটি অতি সংক্রামক মাইট কীটের কারণে হয়। পরিবারের সকল সদস্যকে একসাথে চিকিৎসা নিতে হবে।",
    specialtySlug: "dermatology",
    specialtyNameBn: "চর্ম ও জনস্বাস্থ্য বিশেষজ্ঞ",
    specialtyNameEn: "Dermatologist",
    possibleCausesBn: [
      "সারকপটিস স্ক্যাবিয়াই মাইট পরজীবী সংক্রমণ",
      "একই বিছানা, তোয়ালে বা কাপড় শেয়ার করার মাধ্যমে দ্রুত ছড়ানো",
      "মেস, হোস্টেল বা ঘনবসতিপূর্ণ স্থানে বসবাস",
    ],
    initialActionsBn: [
      "পরিবারের সকল সদস্যের শরীরে কোনো চুলকানি না থাকলেও একই সাথে পারমেথ্রিন ৫% লোশন লাগাতে হবে",
      "গলা থেকে পায়ের পাতা পর্যন্ত মেখে ৮-১২ ঘণ্টা রেখে সাবান দিয়ে ধুয়ে ফেলতে হবে",
      "সকল কাপড়, চাদর ও বালিশের কভার গরম পানিতে ফুটিয়ে ধুতে হবে",
    ],
    redFlagsBn: [
      "চুলকাতে চুলকাতে পুরো শরীরে ব্যাকটেরিয়ার সংক্রমণ ও বড় বড় ফোড়া হওয়া",
      "শিশুদের ক্ষেত্রে হাত ও পায়ের তালুতে পুঁজযুক্ত ফুসকুড়ি ছড়িয়ে পড়া",
    ],
    emergencyActionTextBn:
      "পাঁচড়ায় পুঁজ হয়ে রক্তে ইনফেকশনের ঝুঁকি থাকলে চর্ম বিশেষজ্ঞ দেখান।",
    relatedTests: [
      {
        testNameBn: "ক্লিনিক্যাল ডার্মাটোস্কপি ও ডার্মাল স্ক্র্যাপ",
        testNameEn: "Clinical Dermoscopy for Scabies Burrows",
        purposeBn: "ত্বকের নিচের মাইটের সুড়ঙ্গ ও ডিম্ব শনাক্ত",
        regularPriceRangeBn: "৳৩০০ - ৳৫০০",
        memberDiscountBn: "১০-৩০% মেম্বার ছাড়",
      },
    ],
    faqs: [
      {
        qBn: "পরিবারের একজনের স্ক্যাবিস হলে কি সবার চিকিৎসা নিতে হবে?",
        aBn: "হ্যাঁ, কারণ মাইটের লক্ষণ প্রকাশ পেতে ৪-৬ সপ্তাহ সময় লাগে। পরিবারের সবাই একসাথে ওষুধ না লাগালে একজনের থেকে আবার অন্যদের শরীরে ছড়াবে।",
        qEn: "Must the entire household be treated for scabies?",
        aEn: "Yes. Scabies has an incubation period of up to 6 weeks. Simultaneous treatment of all household contacts is strictly mandatory to prevent ping-pong reinfection.",
      },
    ],
  },
  {
    id: "cystic-acne-pimples",
    slug: "cystic-acne-pimples",
    titleBn: "মুখে তীব্র পুঁজযুক্ত ব্রণ ও কালচে গর্ত (Cystic Acne & Pimples)",
    titleEn: "Cystic Acne & Facial Pimples",
    popularQueryBn: "মুখে তীব্র ব্রণ",
    queryAliases: ["ব্রণ", "মুখে ফুসকুড়ি", "সিস্টিক একনে", "acne vulgaris", "পিম্পল"],
    bodyPartBn: "মুখমণ্ডল, বুক ও পিঠ",
    bodyPartCategory: "skin",
    blufAnswerBn:
      "মুখে লাল ব্যথাময় বড় বড় পুঁজযুক্ত দানা হওয়া এবং ফেটে গিয়ে মুখে স্থায়ী কালচে দাগ ও গর্ত তৈরি হওয়া সিস্টিক ব্রণের লক্ষণ। হরমোনের পরিবর্তন, অতিরিক্ত তেল ও ব্যাকটেরিয়া এর কারণ। নখ দিয়ে না খুঁটে ডার্মাটোলজিস্টের পরামর্শে চিকিৎসা নেওয়া দরকার।",
    specialtySlug: "dermatology",
    specialtyNameBn: "চর্ম ও কসমেটোলজি বিশেষজ্ঞ",
    specialtyNameEn: "Dermatologist & Cosmetologist",
    possibleCausesBn: [
      "অ্যান্ড্রোজেন হরমোনের প্রভাবে তৈলগ্রন্থির অতিসক্রিয়তা",
      "কিউটিব্যাকটেরিয়াম একনেস ব্যাকটেরিয়ার সংক্রমণ ও প্রদাহ",
      "তেলতেলে প্রসাধন সামগ্রী ও চুলের খুশকি মুখে পড়া",
    ],
    initialActionsBn: [
      "ব্রণ কখনোই হাত বা নখ দিয়ে খোঁটা বা চাপ দিয়ে ফাটাবেন না (এতে স্থায়ী গর্ত হয়)",
      "দিনে দুইবার অয়েল-ফ্রি স্যালিসিলিক অ্যাসিড ফেসওয়াশ দিয়ে মুখ ধোন",
      "তৈলাক্ত ময়েশ্চারাইজার বা হেয়ার অয়েল মুখে লাগানো বন্ধ করুন",
    ],
    redFlagsBn: [
      "নাকের চারপাশে বা চোখের কোণে ব্রণে তীব্র ফোলা ও জ্বর (Danger Triangle of Face)",
      "মুখে গভীর স্কার ও ফাইব্রোসিস স্থায়ী দাগ তৈরি হওয়া",
    ],
    emergencyActionTextBn:
      "মুখের ডেঞ্জার ট্রায়াঙ্গলে ইনফেকশন হলে ব্রেনে ছড়ানোর আশঙ্কায় দ্রুত ডাক্তার দেখান।",
    relatedTests: [
      {
        testNameBn: "হরমোন প্রোফাইল প্যানেল (Total Testosterone & DHEAS)",
        testNameEn: "Androgen Hormone Panel",
        purposeBn: "হরমোনের আধিক্য বা পিসিওএস স্ক্রিনিং",
        regularPriceRangeBn: "৳১,৫০০ - ৳২,৫০০",
        memberDiscountBn: "১০-৩০% মেম্বার ছাড়",
      },
    ],
    faqs: [
      {
        qBn: "ব্রণ খোঁটার মারাত্মক ক্ষতি কী?",
        aBn: "ব্রণ খুঁটলে পুঁজ চামড়ার গভীরে ঢুকে যায় এবং কোলাজেন টিস্যু নষ্ট হয়ে মুখে স্থায়ী আইসপিক গর্ত তৈরি হয় যা পরবর্তীতে সহজে দূর করা যায় না।",
        qEn: "What is the danger of popping pimples?",
        aEn: "Squeezing forces bacterial exudate deeper into the dermis, causing severe rupture, hyperpigmentation, and permanent atrophic scarring.",
      },
    ],
  },
  {
    id: "psoriasis-silvery-scales",
    slug: "psoriasis-silvery-scales",
    titleBn: "কনুই-হাঁটুতে রূপালি আঁশযুক্ত পুরু ত্বক (Psoriasis & Silvery Plaques)",
    titleEn: "Psoriasis & Plaque Dermatitis",
    popularQueryBn: "সোরিয়াসিসের লক্ষণ",
    queryAliases: ["সোরিয়াসিস", "রূপালি আঁশ", "চামড়া পুরু হওয়া", "psoriasis", "কনুইয়ে খসখসে চামড়া"],
    bodyPartBn: "কনুই, হাঁটু, স্ক্যাল্প ও পিঠ",
    bodyPartCategory: "skin",
    blufAnswerBn:
      "ত্বকে লালচে উঁচু চাকা যার ওপর মাছের আঁশের মতো চকচকে রূপালি সাদা স্তর জমে এবং চামড়া টানলে মোমের মতো খসে বিন্দু বিন্দু রক্তপাত হয়, তা সোরিয়াসিসের ক্লাসিক্যাল লক্ষণ। এটি কোনো সংক্রামক রোগ নয়; এটি একটি অটোইমিউন রোগ যা ডার্মাটোলজিস্টের চিকিৎসায় নিয়ন্ত্রণে থাকে।",
    specialtySlug: "dermatology",
    specialtyNameBn: "চর্ম ও অটোইমিউন স্কিন বিশেষজ্ঞ",
    specialtyNameEn: "Dermatologist",
    possibleCausesBn: [
      "অটোইমিউন রোগ ও দ্রুত ত্বকের কোষ বৃদ্ধির হার",
      "বংশগত প্রবণতা ও মানসিক স্ট্রেস",
      "ত্বকে আঘাত বা নির্দিষ্ট ওষুধের পার্শ্বপ্রতিক্রিয়া",
    ],
    initialActionsBn: [
      "ত্বক কখনোই অতিরিক্ত শুষ্ক হতে দেবেন না, দিনে বারবার ভেসলিন বা ময়েশ্চারাইজার লাগান",
      "আঁশযুক্ত স্তর নখ দিয়ে টেনে তুলবেন না (Auspitz Sign রক্তপাত হতে পারে)",
      "নিয়মিত ভোরের মৃদু রোদে বসুন (আল্ট্রাভায়োলেট রশ্মি প্রদাহ কমায়)",
    ],
    redFlagsBn: [
      "ত্বকের সাথে সাথে হাতের ও পায়ের আঙুলের জয়েন্টে তীব্র ব্যথা ও বিকৃতি (Psoriatic Arthritis)",
      "শরীরের ৯০% ত্বক লাল হয়ে চামড়া খসে পড়া (Erythrodermic Psoriasis)",
    ],
    emergencyActionTextBn:
      "পুরো শরীর লাল হয়ে চামড়া খসতে থাকলে হাসপাতালে জরুরি ভর্তি প্রয়োজন।",
    relatedTests: [
      {
        testNameBn: "স্কিন বায়োপসি ও হিস্টোপ্যাথলজি (Skin Biopsy & Histopathology)",
        testNameEn: "Skin Punch Biopsy",
        purposeBn: "সোরিয়াসিস নিখুঁতভাবে নিশ্চিতকরণ",
        regularPriceRangeBn: "৳১,২০০ - ৳২,০০০",
        memberDiscountBn: "১০-৩০% মেম্বার ছাড়",
      },
    ],
    faqs: [
      {
        qBn: "সোরিয়াসিস কি ছোঁয়াচে রোগ?",
        aBn: "না, সোরিয়াসিস একেবারেই কোনো ছোঁয়াচে রোগ নয়। স্পর্শ, মেলামেশা বা কাপড় ব্যবহারের মাধ্যমে এটি কখনোই অন্যের শরীরে ছড়ায় না।",
        qEn: "Is psoriasis contagious?",
        aEn: "No. Psoriasis is an autoimmune, non-communicable disorder. It cannot be transmitted by contact, sharing towels, or cohabitation.",
      },
    ],
  },
  {
    id: "eczema-dry-cracked-skin",
    slug: "eczema-dry-cracked-skin",
    titleBn: "চামড়া ফেটে রস ঝরা ও চুলকানি (Eczema / Atopic Dermatitis)",
    titleEn: "Eczema & Atopic Dermatitis",
    popularQueryBn: "একজিমা ও শুকনো চামড়া",
    queryAliases: ["একজিমা", "চামড়া ফাটা", "চুলকিয়ে রস পড়া", "eczema", "অ্যাটোপিক ডার্মাটাইটিস"],
    bodyPartBn: "হাত, পা, কনুইয়ের খাঁজ ও ত্বক",
    bodyPartCategory: "skin",
    blufAnswerBn:
      "ত্বক অতিরিক্ত শুষ্ক হয়ে চামড়া ফেটে যাওয়া, লালচে ছোট ফুসকুড়ি দিয়ে আঠালো রস ঝরা এবং মারাত্মক চুলকানি একজিমার প্রধান লক্ষণ। ডিটারজেন্ট, সাবান বা ধুলাবালির সংস্পর্শে এটি বাড়ে। চর্মরোগ বিশেষজ্ঞের পরামর্শে নন-স্টেরয়েড ইমোলিয়েন্ট থেরাপিতে এটি নিরাময় হয়।",
    specialtySlug: "dermatology",
    specialtyNameBn: "চর্ম ও স্কিন বিশেষজ্ঞ",
    specialtyNameEn: "Dermatologist",
    possibleCausesBn: [
      "অ্যাটোপিক ডার্মাটাইটিস ও স্কিন ব্যারিয়ারের দুর্বলতা",
      "ডিটারজেন্ট, সাবান বা রাসায়নিকের অ্যালার্জি (Contact Dermatitis)",
      "শুষ্ক শীতকালীন আবহাওয়া",
    ],
    initialActionsBn: [
      "গোসলের সাথে সাথে ভেজা চামড়ায় ভালো মানের ময়েশ্চারাইজার লাগান",
      "ক্ষারযুক্ত সাবান বা কাপড় কাচার ডিটারজেন্ট খালি হাতে স্পর্শ করবেন না (গ্লাভস পরুন)",
      "উলের বা সিন্থেটিক কাপড়ের বদলে নরম সুতি কাপড় ব্যবহার করুন",
    ],
    redFlagsBn: [
      "একজিমার স্থানে ব্যাকটেরিয়া ঢুকে হলুদ পুঁজ পড়া ও তীব্র জ্বর (Secondary Impetigo)",
      "মুখের একজিমা দ্রুত চোখে ছড়িয়ে পড়া",
    ],
    emergencyActionTextBn:
      "একজিমায় পুঁজ ও তীব্র সংক্রমণ হলে অ্যান্টিবায়োটিকের জন্য ডাক্তারের কাছে যান।",
    relatedTests: [
      {
        testNameBn: "স্কিন অ্যালার্জি প্যাচ টেস্ট (Skin Patch Test)",
        testNameEn: "Contact Dermatitis Patch Test",
        purposeBn: "কোন রাসায়নিক বা পদার্থে একজিমা বাড়ছে তা চিহ্নিত করা",
        regularPriceRangeBn: "৳১,৫০০ - ৳২,৫০০",
        memberDiscountBn: "১০-৩০% মেম্বার ছাড়",
      },
    ],
    faqs: [
      {
        qBn: "একজিমায় সবচেয়ে জরুরি ঘরোয়া যত্ন কী?",
        aBn: "ত্বক কখনো শুষ্ক হতে না দেওয়া। দিনে অন্তত ৩-৪ বার ভালো ময়েশ্চারাইজার বা পেট্রোলিয়াম জেলি মাখলে চুলকানি ও ত্বক ফাটা ৮০% কমে যায়।",
        qEn: "What is the most crucial home care for eczema?",
        aEn: "Frequent liberal application of barrier emollient ointments to maintain epidermal hydration and prevent allergen ingress.",
      },
    ],
  },
  {
    id: "white-patches-vitiligo",
    slug: "white-patches-vitiligo",
    titleBn: "ত্বকে দুধের মতো সাদা ছোপ ও শ্বেতী রোগ (Vitiligo / White Patches)",
    titleEn: "Vitiligo & Hypopigmented Patches",
    popularQueryBn: "শ্বেতী রোগ ও সাদা দাগ",
    queryAliases: ["শ্বেতী", "সাদা দাগ", "ভিটিলিগো", "vitiligo", "ত্বক সাদা হওয়া"],
    bodyPartBn: "ত্বক, মুখ, হাত ও ঠোঁট",
    bodyPartCategory: "skin",
    blufAnswerBn:
      "শরীরের যেকোনো অংশে হঠাৎ দুধের মতো সাদা মসৃণ ছোপ দাগ দেখা দেওয়া এবং কোনো চুলকানি বা ব্যথা না থাকাকে শ্বেতী রোগ (Vitiligo) বলে। মেলানোসাইট কোষ ধ্বংস হওয়ার কারণে ত্বকের স্বাভাবিক রঙ হারিয়ে যায়। আধুনিক ফটোথেরাপি ও চর্ম বিশেষজ্ঞের চিকিৎসায় পিগমেন্টেশন ফেরানো সম্ভব।",
    specialtySlug: "dermatology",
    specialtyNameBn: "চর্ম ও কসমেটোলজি বিশেষজ্ঞ",
    specialtyNameEn: "Dermatologist",
    possibleCausesBn: [
      "অটোইমিউন ডিসঅর্ডার (নিজের ইমিউন সিস্টেম মেলানিন কোষ ধ্বংস করা)",
      "থাইরয়েড বা ডায়াবেটিসজনিত অটোইমিউন সংযোগ",
      "বংশগত জেনেটিক কারণ",
    ],
    initialActionsBn: [
      "সাদা দাগে সরাসরি কড়া রোদ লাগানো এড়িয়ে চলুন (রোদে পোড়ার ঝুঁকি থাকে)",
      "কোনো কবিরাজি ক্ষতিকারক পেস্ট বা রাসায়নিক অ্যাসিড লাগাবেন না",
      "প্রাথমিক অবস্থাতেই ডার্মাটোলজিস্টের পরামর্শে ওষুধ বা ফটোথেরাপি শুরু করুন",
    ],
    redFlagsBn: [
      "সাদা দাগ হঠাৎ খুব দ্রুত পুরো শরীরে ও চোখের পাতায় ছড়িয়ে পড়া",
      "সাদা দাগের স্থানে তীব্র ফোস্কা পড়া ও ব্যথা হওয়া",
    ],
    emergencyActionTextBn:
      "শ্বেতী দ্রুত ছড়িয়ে পড়তে থাকলে রোগ নিয়ন্ত্রণে আনতে বিশেষজ্ঞ দেখান।",
    relatedTests: [
      {
        testNameBn: "উডস ল্যাম্প পরীক্ষা (Wood's Lamp Examination)",
        testNameEn: "Wood's Lamp Exam",
        purposeBn: "শ্বেতী নাকি সাধারণ ছত্রাকজনিত ছুলি (Pityriasis) তা পার্থক্যকরণ",
        regularPriceRangeBn: "৳৩০০ - ৳৫০০",
        memberDiscountBn: "১০-৩০% মেম্বার ছাড়",
      },
    ],
    faqs: [
      {
        qBn: "দুধ আর মাছ একসাথে খেলে কি শ্বেতী রোগ হয়?",
        aBn: "এটি একটি সম্পূর্ণ অমূলক কুসংস্কার। খাবারের কোনো সংমিশ্রণের সাথে শ্বেতী রোগের কোনো বৈজ্ঞানিক সম্পর্ক নেই। এটি একটি অটোইমিউন পিগমেন্টারি সমস্যা।",
        qEn: "Does eating fish and milk together cause vitiligo?",
        aEn: "No, this is an unfounded myth. Vitiligo is an autoimmune melanocytopenic disorder entirely unrelated to dietary combinations.",
      },
    ],
  },
  {
    id: "nail-fungal-infection",
    slug: "nail-fungal-infection",
    titleBn: "নখ হলুদ, খসখসে ও ভেঙে যাওয়া (Onychomycosis / Nail Fungus)",
    titleEn: "Nail Fungus & Onychomycosis",
    popularQueryBn: "নখের কোণে ফাঙ্গাস",
    queryAliases: ["নখে ফাঙ্গাস", "নখ ভেঙে যাওয়া", "নখ হলুদ হওয়া", "onychomycosis", "নককুনি"],
    bodyPartBn: "হাত ও পায়ের নখ",
    bodyPartCategory: "skin",
    blufAnswerBn:
      "হাতের বা পায়ের নখ হলুদ-বাদামী হয়ে যাওয়া, নখ পুরু ও খসখসে হয়ে গোড়া থেকে ভেঙে যাওয়া অনাইকোমাইকোসিস বা নখের ফাঙ্গাসের লক্ষণ। সাধারণ মলমে নখ নিরাময় হয় না; বিশেষজ্ঞের পরামর্শে ৩-৬ মাসের পূর্ণ মেয়াদে ওরাল অ্যান্টিফাঙ্গাল চিকিৎসা নিতে হয়।",
    specialtySlug: "dermatology",
    specialtyNameBn: "চর্মরোগ বিশেষজ্ঞ",
    specialtyNameEn: "Dermatologist",
    possibleCausesBn: [
      "নখের ডার্মাটোফাইট ছত্রাক সংক্রমণ",
      "দীর্ঘক্ষণ ভেজা জুতো-মোজা পরে থাকা",
      "ডায়াবেটিস রোগীদের রক্ত সঞ্চালনের দুর্বলতা",
    ],
    initialActionsBn: [
      "পা ও নখ সবসময় পরিষ্কার ও শুকনো রাখুন",
      "সুতি মোজা ব্যবহার করুন এবং প্রতিদিন মোজা ধুয়ে রোদে শুকান",
      "সংক্রমিত নখ নিয়মিত ছোট করে কেটে ট্রিম রাখুন",
    ],
    redFlagsBn: [
      "নখের চারপাশের আঙুল ফুলে লাল হয়ে তীব্র পুঁজ পড়া (Paronychia)",
      "ডায়াবেটিস রোগীর নখ কালো হয়ে পচে যাওয়া (গ্যাংগ্রিন ঝুঁকি)",
    ],
    emergencyActionTextBn:
      "ডায়াবেটিস রোগীর নখে ইনফেকশন বা কালো দাগ হলে তাৎক্ষণিক ফুট কেয়ারে যান।",
    relatedTests: [
      {
        testNameBn: "নেল ক্লিপিং ফাঙ্গাল কালচার (Nail Clipping PAS / KOH)",
        testNameEn: "Nail Clipping for Fungus",
        purposeBn: "ছত্রাকের প্রজাতি শনাক্ত ও সঠিক ওষুধ নির্ধারণ",
        regularPriceRangeBn: "৳৫০০ - ৳৮০০",
        memberDiscountBn: "১০-৩০% মেম্বার ছাড়",
      },
    ],
    faqs: [
      {
        qBn: "নখের ফাঙ্গাস ভালো হতে এত সময় লাগে কেন?",
        aBn: "একটি নতুন সম্পূর্ণ সুস্থ নখ গোড়া থেকে গজিয়ে উঠতে ৬ থেকে ৯ মাস সময় লাগে, তাই ওষুধও দীর্ঘমেয়াদে চিকিৎসকের নির্দেশমতো খেতে হয়।",
        qEn: "Why does nail fungus take so long to heal?",
        aEn: "Nail plates grow very slowly (6-9 months for fingernails, 12-18 months for toenails), requiring prolonged systemic antifungal courses.",
      },
    ],
  },
];

