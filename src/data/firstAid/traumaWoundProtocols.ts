import { FirstAidProtocolItem } from "./types";

export const traumaWoundProtocols: FirstAidProtocolItem[] = [
  // 8. তীব্র রক্তক্ষরণ ও ট্রমা ইনজুরি (Severe Bleeding & Wound Care)
  {
    id: "severe-bleeding",
    slug: "severe-bleeding-and-trauma-first-aid",
    category: "trauma-injury",
    titleBn: "তীব্র রক্তক্ষরণ বন্ধ ও ট্রমা ক্ষতের জরুরি প্রাথমিক চিকিৎসা",
    titleEn: "Severe Bleeding Control & Trauma Wound Care Protocol",
    badgeBn: "জরুরি রক্তক্ষরণ নিয়ন্ত্রণ",
    severityLevel: "critical",
    voiceSearchQueryBn: "মারাত্মক রক্তক্ষরণ হলে দ্রুত রক্ত বন্ধ করার নিয়ম কী?",
    searchAliases: [
      "রক্তক্ষরণ বন্ধ করার উপায়",
      "কাটা জায়গায় রক্ত বন্ধের প্রাথমিক চিকিৎসা",
      "severe bleeding first aid tourniquet",
      "টর্নিকেট বাঁধার সঠিক নিয়ম",
      "ফেনী জরুরি ট্রমা সার্জারি",
    ],
    blufAnswerBn:
      "মারাত্মক রক্তক্ষরণে অবিলম্বে পরিষ্কার জীবাণুমুক্ত কাপড় বা গজ দিয়ে ক্ষতস্থানে সরাসরি হাতের তালু দিয়ে একটানা ৫-১০ মিনিট শক্ত চাপ দিয়ে ধরে রাখুন (Direct Pressure)। ক্ষতস্থান সম্ভব হলে হৃদপিণ্ডের সমতলের ওপরে তুলুন। ফিনকি দিয়ে ধমনীর রক্ত ছুটলে কেবল প্রশিক্ষিত নিয়মে টর্নিকেট ব্যবহার করুন এবং দ্রুত হাসপাতালে নিন।",
    blufAnswerEn:
      "Apply firm, continuous direct pressure over the bleeding wound using sterile gauze or clean cloth for 5-10 minutes. Elevate the injured limb above heart level. For life-threatening arterial spurting, apply a commercial or improvised tourniquet 2-3 inches above the wound and record the time.",
    immediateActions: [
      {
        stepNumber: 1,
        titleBn: "সরাসরি একটানা চাপ প্রয়োগ (Direct Firm Pressure)",
        descriptionBn:
          "পরিষ্কার গজ বা পরিষ্কার সুতি কাপড় ক্ষতের ঠিক ওপরে রেখে হাতের তালু দিয়ে একটানা কমপক্ষে ৫ থেকে ১০ মিনিট শক্তভাবে চেপে ধরে রাখুন। মাঝপথে রক্ত বন্ধ হলো কিনা দেখতে কাপড় সরাবেন না।",
        isCritical: true,
      },
      {
        stepNumber: 2,
        titleBn: "রক্তে কাপড় ভিজে গেলে ওপরে আরেকটি স্তর যোগ করা",
        descriptionBn:
          "প্রথম কাপড়টি ভিজে গেলেও তা সরাবেন না; জমাট বাঁধা রক্ত নষ্ট না করে তার ওপর আরেকটি নতুন পরিষ্কার কাপড় রেখে আরও জোরে চাপ দিন।",
      },
      {
        stepNumber: 3,
        titleBn: "ক্ষতস্থান উঁচুতে রাখা (Elevation)",
        descriptionBn:
          "হাড় ভাঙার সন্দেহ না থাকলে আক্রান্ত হাত বা পা রোগীর হৃদপিণ্ডের সমতলের ওপরে তুলে রাখুন যাতে রক্তের চাপ ও ক্ষরণ কমে আসে।",
      },
      {
        stepNumber: 4,
        titleBn: "চাপযুক্ত ব্যান্ডেজ বাঁধা (Pressure Bandage)",
        descriptionBn:
          "রক্তক্ষরণ কিছুটা নিয়ন্ত্রণে এলে পরিষ্কার রোলার ব্যান্ডেজ দিয়ে ক্ষতের ওপর শক্তভাবে পেঁচিয়ে বাঁধুন।",
      },
      {
        stepNumber: 5,
        titleBn: "ধমনীর ফিনকি দেওয়া রক্তে টর্নিকেট (Tourniquet) প্রয়োগ",
        descriptionBn:
          "হাত বা পায়ের ধমনী কেটে রক্ত ফিনকি দিয়ে ছুটলে ক্ষতের ২-৩ ইঞ্চি ওপরে চওড়া কাপড় বা টর্নিকেট বাঁধুন এবং ঠিক কয়টার সময় বেঁধেছেন তা লিখে রাখুন। দ্রুত ট্রমা সেন্টারে নিন।",
        isCritical: true,
      },
    ],
    prohibitedActions: [
      "ক্ষতের ওপর জমাট বাঁধা রক্ত দেখতে বারবার কাপড় সরিয়ে দেখবেন না (জমাট বাঁধা ক্লোট সরে গিয়ে রক্তক্ষরণ আবার শুরু হয়)।",
      "চিকন সুতা বা তার দিয়ে টর্নিকেট বাঁধবেন না (চামড়া ও মাংস কেটে নার্ভ অকেজো হয়ে যায়)।",
      "টর্নিকেট বেঁধে ২ ঘণ্টার বেশি সময় ফেলে রাখবেন না (প্রতি ৩০-৪৫ মিনিট পর আলতো ঢিলে করে রক্ত চলাচল সচল করতে হয়)।",
      "কাটা ক্ষতে মাটি, কাদা, চুন, পানের চুন বা তুলা সরাসরি দেবেন না।",
    ],
    redFlagSymptoms: [
      "ফিনকি দিয়ে উজ্জ্বল লাল রঙের রক্ত ছিটকে বের হওয়া (ধমনীর গুরুতর রক্তক্ষরণ)।",
      "রোগীর রক্তচাপ কমে যাওয়া, শরীর বরফের মতো ঠান্ডা হওয়া এবং অতিরিক্ত ঘাম (Hemorrhagic Shock)।",
      "চোখ উল্টে যাওয়া বা কথা জড়িয়ে অজ্ঞান হয়ে যাওয়া।",
      "ক্ষতের সাথে কোনো বড় ধারালো বস্তু গেঁথে থাকা (বস্তুটি টেনে বের করবেন না)।",
    ],
    localFacilityGuidance: {
      facilityNameBn: "ফেনী ২৫০ শয্যা জেনারেল হাসপাতাল ও রেড ক্রিসেন্ট ব্লাড ব্যাংক",
      facilityTypeBn: "জরুরি রক্ত সঞ্চালন ও ট্রমা সার্জারি সেন্টার",
      addressBn: "হাসপাতাল রোড, ফেনী সদর, ফেনী",
      hotline: "01819-887766",
      servicesBn: "জরুরি রক্ত পরিসঞ্চালন (Cross-matching), ট্রমা সার্জারি ও রক্তক্ষরণ নিয়ন্ত্রণ।",
    },
    quickTableRows: [
      {
        conditionFactorBn: "চাপ প্রয়োগ",
        doBn: "পরিষ্কার কাপড় দিয়ে বিরতিহীন ৫-১০ মিনিট ক্ষতের ওপর হাতের তালু দিয়ে চাপুন",
        dontBn: "রক্ত জমাট বেঁধেছে কিনা দেখতে বারবার কাপড় তুলে দেখা সম্পূর্ণ নিষেধ",
      },
      {
        conditionFactorBn: "গেঁথে থাকা বস্তু",
        doBn: "ছুরির অংশ বা রড গেঁথে থাকলে তা নড়াচড়া না করে চারপাশ কাপড় দিয়ে প্যাড করে আটকান",
        dontBn: "গেঁথে থাকা বস্তু জোর করে টেনে বের করা নিষেধ (মারাত্মক রক্তক্ষরণ হতে পারে)",
      },
      {
        conditionFactorBn: "টর্নিকেট নিয়ম",
        doBn: "ক্ষতের ২-৩ ইঞ্চি ওপরে চওড়া ব্যান্ডেজ বাঁধুন এবং সময় লিখে দ্রুত হাসপাতালে নিন",
        dontBn: "চিকন তার বা রশি ব্যবহার করা নিষেধ এবং সময় না লিখে দীর্ঘক্ষণ রাখা যাবে না",
      },
    ],
    faqs: [
      {
        qBn: "ক্ষতে কোনো ধারালো বস্তু বা কাচ গেঁথে থাকলে তা কি টেনে বের করা যাবে?",
        aBn: "না, কোনো অবস্থাতেই গেঁথে থাকা বস্তু নিজে টেনে বের করবেন না। বস্তুটি রক্তনালীর মুখ চেপে প্লাগের মতো কাজ করে। এটি টেনে বের করলে অভ্যন্তরীণ তীব্র রক্তক্ষরণে রোগী মারা যেতে পারে। বস্তুটির চারপাশে কাপড় দিয়ে আটকে দ্রুত হাসপাতালে নিন।",
        qEn: "Should an impaled object or knife be removed from a bleeding wound?",
        aEn: "Never remove an impaled object in the field. It acts as a tamponade sealing damaged blood vessels. Removing it triggers catastrophic hemorrhage. Stabilize it with bulky dressings and transport immediately.",
      },
    ],
  },

  // 9. হিটস্ট্রোক ও তীব্র পানিশূন্যতা (Heat Stroke Protocol)
  {
    id: "heat-stroke",
    slug: "heat-stroke-and-hyperthermia-protocol",
    category: "environmental",
    titleBn: "হিটস্ট্রোক ও অতিরিক্ত গরমে জীবনঘাতী তাপমাত্রা নিয়ন্ত্রণ গাইড",
    titleEn: "Heat Stroke & Hyperthermia Emergency Protocol",
    badgeBn: "গ্রীষ্মকালীন জরুরি সতর্কতা",
    severityLevel: "high",
    voiceSearchQueryBn: "হিটস্ট্রোক হলে দ্রুত শরীরের তাপমাত্রা নামানোর উপায় কী?",
    searchAliases: [
      "হিটস্ট্রোক হলে কি করতে হবে",
      "হিট স্ট্রোকের লক্ষণ ও প্রাথমিক চিকিৎসা",
      "heat stroke first aid bangladesh",
      "অতিরিক্ত গরমে অজ্ঞান হলে করণীয়",
      "হিটস্ট্রোক ফেনী জরুরি চিকিৎসা",
    ],
    blufAnswerBn:
      "অতিরিক্ত গরমে অজ্ঞান হয়ে যাওয়া, শরীরের তাপমাত্রা ১০৪° ফারেনহাইট ছাড়িয়ে যাওয়া এবং ত্বক লালচে ও শুষ্ক হয়ে যাওয়ার লক্ষণ হলো হিটস্ট্রোক। তাৎক্ষণিকভাবে রোগীকে শীতল ছায়াযুক্ত স্থানে নিন, ভেজা তোয়ালে বা বরফের প্যাক ঘাড়, বগল ও কুঁচকিতে দিন এবং দ্রুত তাপমাত্রা ১০১°-এ নামাতে ফ্যানের বাতাস দিন।",
    blufAnswerEn:
      "Heat stroke is a medical emergency characterized by hyperthermia (body temp >104°F/40°C), confusion or unconsciousness, and dry/hot skin. Move the patient to cool shade immediately. Apply ice packs or wet towels to the neck, armpits, and groin, and fan vigorously. Rapid transport to hospital is required.",
    immediateActions: [
      {
        stepNumber: 1,
        titleBn: "ছায়াযুক্ত ও শীতল স্থানে দ্রুত স্থানান্তর",
        descriptionBn:
          "রোগীকে রোদ বা তীব্র গরম পরিবেশ থেকে সরিয়ে অবিলম্বে শীতল ছায়াযুক্ত ঘরে বা শীতাতপ নিয়ন্ত্রিত স্থানে সমতল করে শুইয়ে দিন।",
        isCritical: true,
      },
      {
        stepNumber: 2,
        titleBn: "অপ্রয়োজনীয় পোশাক খুলে ফেলা",
        descriptionBn:
          "শরীরের তাপ সহজে বের হওয়ার জন্য রোগীর গায়ের ভারী পোশাক, জুতো-মোজা আলতো করে খুলে দিন।",
      },
      {
        stepNumber: 3,
        titleBn: "দ্রুত তাপমাত্রা হ্রাস (Rapid Evaporative Cooling)",
        descriptionBn:
          "সাধারণ তাপমাত্রার পানিতে তোয়ালে ভিজিয়ে পুরো শরীর মুছে দিন এবং টেবিল ফ্যান বা হাতপাখা দিয়ে তীব্র বাতাস করুন যাতে বাষ্পীভবনের মাধ্যমে তাপমাত্রা দ্রুত নামে।",
        isCritical: true,
      },
      {
        stepNumber: 4,
        titleBn: "বরফের প্যাক ঘাড়, বগল ও কুঁচকিতে রাখা",
        descriptionBn:
          "কাপড়ে মোড়ানো বরফের প্যাক রোগীর ঘাড়ের দুই পাশে, দুই বগলে এবং কুঁচকিতে (যেখানে বড় রক্তনালী রয়েছে) রাখুন যাতে রক্ত দ্রুত শীতল হয়ে মস্তিষ্কে যায়।",
        isCritical: true,
      },
      {
        stepNumber: 5,
        titleBn: "জরুরি আইভি ফ্লুইড ও হাসপাতালে স্থানান্তর",
        descriptionBn:
          "রোগী অচেতন থাকলে কোনো তরল পান করাবেন না। দ্রুত অ্যাম্বুলেন্স ডেকে হাসপাতালে নিয়ে আইভি ফ্লুইড রিসাসিটেশন নিশ্চিত করুন।",
        isCritical: true,
      },
    ],
    prohibitedActions: [
      "অর্ধসচেতন বা অচেতন রোগীকে জোর করে পানি বা স্যালাইন পান করাবেন না (ফুসফুসে ঢুকে মারাত্মক নিউমোনিয়া হতে পারে)।",
      "জ্বরের সাধারণ ওষুধ যেমন প্যারাসিটামল বা অ্যাসপিরিন খাওয়াবেন না (হিটস্ট্রোকের তাপমাত্রা মস্তিষ্কের নিয়ন্ত্রণ হারানোর কারণে হয়, প্যারাসিটামলে কাজ করে না বরং লিভারের ক্ষতি করে)।",
      "পুরো শরীর বরফ পানিতে ডুবিয়ে রাখবেন না (এতে কাঁপুনি উঠে তাপমাত্রা উল্টো বেড়ে যেতে পারে)।",
    ],
    redFlagSymptoms: [
      "শরীরের তাপমাত্রা ১০৪° ফারেনহাইট (৪০° সে.) বা তার বেশি হওয়া।",
      "প্রচণ্ড ঘাম হওয়া বন্ধ হয়ে ত্বক অস্বাভাবিক গরম, লালচে ও খসখসে শুষ্ক হয়ে যাওয়া।",
      "প্রলাপ বকা, অস্বাভাবিক আচরণ, খিঁচুনি বা গভীর কোমা।",
      "প্রস্রাব সম্পূর্ণ বন্ধ হয়ে যাওয়া বা ঘন কালচে হওয়া।",
    ],
    localFacilityGuidance: {
      facilityNameBn: "ফেনী ২৫০ শয্যা জেনারেল হাসপাতাল (জরুরি মেডিসিন কেয়ার)",
      facilityTypeBn: "জরুরি হিটস্ট্রোক কর্নার ও সেন্ট্রাল আইসিইউ",
      addressBn: "হাসপাতাল রোড, ফেনী সদর, ফেনী",
      hotline: "0331-74011",
      servicesBn: "শীতল আইভি স্যালাইন ইনফিউশন, সেন্ট্রাল অক্সিজেন ও তাপমাত্রা পর্যবেক্ষণ ব্যবস্থা।",
    },
    quickTableRows: [
      {
        conditionFactorBn: "তাপমাত্রা কমানো",
        doBn: "ভেজা তোয়ালে দিয়ে শরীর মুছুন, ফ্যান চালান ও বগল-কুঁচকিতে বরফের প্যাক দিন",
        dontBn: "প্যারাসিটামল খাওয়াবেন না বা সম্পূর্ণ বরফ পানিতে শরীর ডুবিয়ে রাখবেন না",
      },
      {
        conditionFactorBn: "তরল গ্রহণ",
        doBn: "রোগী সম্পূর্ণ সচেতন থাকলে অল্প অল্প করে খাবার স্যালাইন বা ডাবের পানি দিন",
        dontBn: "অচেতন রোগীকে মুখে কোনো প্রকার পানি বা ওষুধ জোর করে ঢালা নিষিদ্ধ",
      },
      {
        conditionFactorBn: "স্থানান্তর প্রস্তুতি",
        doBn: "শীতল পরিবেশে তাপমাত্রা ১০১°-এ নেমে আসার পর এসি বা ফ্যানযুক্ত গাড়িতে নিন",
        dontBn: "গরম রিকশা বা রোদের মধ্যে রোগীকে দীর্ঘক্ষণ ফেলে রাখা যাবে না",
      },
    ],
    faqs: [
      {
        qBn: "হিটস্ট্রোকে প্যারাসিটামল খাওয়ালে কেন কাজ করে না?",
        aBn: "সাধারণ জ্বরে শরীরে সংক্রমণ বা প্রদাহের কারণে মস্তিষ্কের হাইপোথ্যালামাস তাপমাত্রা বাড়ায়। কিন্তু হিটস্ট্রোকে অতিরিক্ত বাহ্যিক উত্তাপে শরীরের প্রাকৃতিক কুলিং সিস্টেম ভেঙে পড়ে। তাই প্যারাসিটামল এই তাপমাত্রা কমাতে পারে না বরং লিভার ও কিডনির ক্ষতির ঝুঁকি বাড়ায়।",
        qEn: "Why is Paracetamol ineffective in heat stroke?",
        aEn: "Heat stroke involves failure of thermoregulatory mechanisms rather than pyrogen-induced hypothalamic set-point elevation. Antipyretics like paracetamol do not lower body temperature and may worsen liver injury.",
      },
    ],
  },

  // 10. হাড় ভাঙা ও জয়েন্ট মচকানো (Bone Fracture & Dislocation)
  {
    id: "fracture-sprain",
    slug: "bone-fracture-and-dislocation-first-aid",
    category: "trauma-injury",
    titleBn: "হাড় ভাঙা, জয়েন্ট স্থানচ্যুতি ও মচকানোর প্রাথমিক চিকিৎসা",
    titleEn: "Bone Fracture, Sprain & Dislocation First Aid Protocol",
    badgeBn: "অর্থোপেডিক ট্রমা ফার্স্ট এইড",
    severityLevel: "high",
    voiceSearchQueryBn: "হাড় ভাঙলে বা মচকালে তাৎক্ষণিক স্প্লিন্ট কীভাবে বাঁধতে হয়?",
    searchAliases: [
      "হাড় ভাঙলে কি করতে হবে",
      "পা মচকে গেলে প্রাথমিক চিকিৎসা",
      "bone fracture first aid splint bangladesh",
      "হাড় ভাঙলে তেল মালিশ করা যাবে কি",
      "ফেনী অর্থোপেডিক ট্রমা সেন্টার",
    ],
    blufAnswerBn:
      "দুর্ঘটনার পর হাড় ভাঙলে বা স্থানচ্যুত হলে আক্রান্ত অঙ্গটি একেবারেই সোজা করার চেষ্টা বা নাড়াচাড়া করবেন না। কাঠ, স্কেল বা কার্ডবোর্ড দিয়ে স্প্লিন্ট তৈরি করে কাপড়ে আলতো বেঁধে অঙ্গটি স্থির রাখুন, বরফের সেক দিন এবং দ্রুত নিকটস্থ অর্থোপেডিক ট্রমা সেন্টারে নিন। ভুলেও ভাঙা স্থানে মালিশ করবেন না।",
    blufAnswerEn:
      "Never attempt to straighten a deformed fractured limb. Immobilize the bone above and below the fracture site using a rigid splint (wood, cardboard, or rolled newspaper) secured with cloth wraps. Apply cold packs to control swelling and rush to an orthopedic trauma facility for X-ray.",
    immediateActions: [
      {
        stepNumber: 1,
        titleBn: "অঙ্গ সম্পূর্ণ স্থির রাখা (Do Not Move)",
        descriptionBn:
          "আক্রান্ত হাত বা পা কোনোভাবেই নাড়াচাড়া করবেন না। যেভাবে আছে সেভাবেই স্থির রাখুন যাতে ভাঙা হাড়ের ধারালো অংশ ভেতরের রক্তনালী বা নার্ভ না কাটে।",
        isCritical: true,
      },
      {
        stepNumber: 2,
        titleBn: "স্প্লিন্ট (Splint) তৈরি ও স্থাপন",
        descriptionBn:
          "কাঠের তক্তা, শক্ত স্কেল, পিচবোর্ড বা মোটা পত্রিকার রোল দিয়ে ভাঙা অংশের দুই পাশের জয়েন্টসহ আলতো করে সুতি কাপড় দিয়ে বেঁধে অনড় রাখুন।",
        isCritical: true,
      },
      {
        stepNumber: 3,
        titleBn: "ঠান্ডা বরফের সেক (Ice Application)",
        descriptionBn:
          "কাপড়ে মোড়ানো বরফের প্যাক ক্ষতের চারপাশে প্রতি ঘণ্টায় ১০-১৫ মিনিট রাখুন যাতে ফোলা ও তীব্র ব্যথা দ্রুত নিয়ন্ত্রণে থাকে।",
      },
      {
        stepNumber: 4,
        titleBn: "হাড় চামড়া ভেদ করে বের হলে (Open Fracture) পরিষ্কার গজ",
        descriptionBn:
          "হাড় চামড়া ফুটো করে বাইরে বেরিয়ে এলে হাড় ভেতরে ঠেলার চেষ্টা করবেন না; পরিষ্কার জীবাণুমুক্ত গজ দিয়ে আলতো ঢেকে রাখুন যাতে ইনফেকশন না হয়।",
        isCritical: true,
      },
      {
        stepNumber: 5,
        titleBn: "অর্থোপেডিক সেন্টারে দ্রুত স্থানান্তর",
        descriptionBn:
          "রোগীকে সাবধানে অ্যাম্বুলেন্সে শুইয়ে ফেনী সদর হাসপাতাল বা ট্রমা সেন্টারে ডিজিটাল এক্স-রে ও প্লাস্টারের জন্য নিয়ে যান।",
        isCritical: true,
      },
    ],
    prohibitedActions: [
      "বাঁকা হয়ে যাওয়া হাড় গায়ের জোরে টেনে সোজা করার চেষ্টা করবেন না (রক্তনালী ছিঁড়ে অভ্যন্তরীণ রক্তক্ষরণ হতে পারে)।",
      "ভাঙা স্থানে কোনো প্রকার গরম সেক, তেল, বাম বা মলম মালিশ করবেন না।",
      "হাতুড়ে কবিরাজ বা হাড়ভাঙা মালিশকারীর কাছে যাবেন না (হাড় ভুল জোড়া লেগে আজীবন পঙ্গুত্ব বরণ করতে হতে পারে)।",
      "রোগীকে ভাঙা পায়ে ভর দিয়ে দাঁড়াতে বা হাঁটতে দেবেন না।",
    ],
    redFlagSymptoms: [
      "ভাঙা অংশের নিচের অংশে পালস না পাওয়া বা হাত-পা নীলচে ও বরফের মতো ঠান্ডা হওয়া (রক্তনালী বন্ধের লক্ষণ)।",
      "ভাঙা অংশের চামড়া ফুটো হয়ে হাড় বাইরে দৃশ্যমান হওয়া (Open / Compound Fracture)।",
      "আঙুল বা পায়ের পাতা অবশ ও অসাড় হয়ে যাওয়া।",
    ],
    localFacilityGuidance: {
      facilityNameBn: "ফেনী ২৫০ শয্যা জেনারেল হাসপাতাল (অর্থোপেডিক ও ট্রমা ইউনিট)",
      facilityTypeBn: "জরুরি অর্থোপেডিক ট্রমা ও প্লাস্টার বিভাগ",
      addressBn: "হাসপাতাল রোড, ফেনী সদর, ফেনী",
      hotline: "0331-74011",
      servicesBn: "জরুরি ডিজিটাল এক্স-রে, ক্লোজড রিডাকশন, প্লাস্টার অফ প্যারিস (POP) ও ট্রমা সার্জারি।",
    },
    quickTableRows: [
      {
        conditionFactorBn: "অঙ্গ অনড় রাখা",
        doBn: "কাঠের তক্তা বা কার্ডবোর্ডের স্প্লিন্ট দিয়ে আলতো বেঁধে স্থির রাখুন",
        dontBn: "বাঁকা হাড় নিজে টেনে সোজা করার চেষ্টা বা ভাঙা অংশে তেল মালিশ নিষিদ্ধ",
      },
      {
        conditionFactorBn: "ব্যথা ও ফোলা",
        doBn: "কাপড়ে বরফ মুড়িয়ে ফোলা কমাতে ২০ মিনিট ঠান্ডা সেক দিন",
        dontBn: "গরম সেক বা গরম তেল মালিশ করবেন না (ফোলা ও রক্তক্ষরণ বহুগুণ বাড়ে)",
      },
      {
        conditionFactorBn: "ওপেন ফ্র্যাকচার",
        doBn: "বাইরে বের হওয়া হাড় পরিষ্কার গজ দিয়ে আলতো ঢেকে জরুরি হাসপাতালে নিন",
        dontBn: "বের হয়ে থাকা হাড় চামড়ার ভেতরে জোর করে গুঁজে দেওয়ার চেষ্টা করবেন না",
      },
    ],
    faqs: [
      {
        qBn: "হাড় ভাঙলে তেল বা গরম মালিশ করলে কেন মারাত্মক ক্ষতি হয়?",
        aBn: "হাড় ভাঙার পর অভ্যন্তরীণ রক্তনালী ক্ষতিগ্রস্ত থাকে। তেল মালিশ বা গরম সেক দিলে রক্ত চলাচল ও অভ্যন্তরীণ রক্তক্ষরণ তীব্র আকার ধারণ করে এবং টিস্যুতে মারাত্মক ফোলা তৈরি হয়ে কমপার্টমেন্ট সিন্ড্রোম (Compartment syndrome) হতে পারে।",
        qEn: "Why is hot massage harmful after a bone fracture?",
        aEn: "Heat and vigorous massage worsen internal bleeding, exacerbate soft tissue swelling, and risk irreversible neuromuscular ischemia known as compartment syndrome.",
      },
    ],
  },
];
