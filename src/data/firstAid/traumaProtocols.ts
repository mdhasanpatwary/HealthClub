import { FirstAidProtocolItem } from "./types";
import { traumaWoundProtocols } from "./traumaWoundProtocols";

export const traumaProtocols: FirstAidProtocolItem[] = [
  // 6. ইলেকট্রিক শক (Electric Shock Protocol)
  {
    id: "electric-shock",
    slug: "electric-shock-emergency-protocol",
    category: "environmental",
    titleBn: "ইলেকট্রিক শক ও বিদ্যুৎস্পৃষ্টতা জরুরি উদ্ধার প্রটোকল",
    titleEn: "Electric Shock Rescue & Emergency Management Protocol",
    badgeBn: "উদ্ধারকারী নিরাপত্তা ও জীবনরক্ষা",
    severityLevel: "critical",
    voiceSearchQueryBn: "কেউ বিদ্যুৎস্পৃষ্ট হলে তাৎক্ষণিক উদ্ধার কীভাবে করবেন?",
    searchAliases: [
      "ইলেকট্রিক শক দিলে কি করতে হবে",
      "বিদ্যুৎস্পৃষ্ট রোগীর প্রাথমিক চিকিৎসা",
      "electric shock first aid bangladesh",
      "বিদ্যুৎ লাগলে কি দিয়ে ছাড়াতে হয়",
      "ফেনী সদর হাসপাতাল জরুরি বিদ্যুৎ পোড়া চিকিৎসা",
    ],
    blufAnswerBn:
      "কেউ বিদ্যুৎস্পৃষ্ট হলে খালি হাতে রোগীকে স্পর্শ করবেন না। অবিলম্বে মেইন সুইচ বন্ধ করুন বা শুকনো কাঠ, বাঁশ অথবা প্লাস্টিক দিয়ে বিদ্যুৎ উৎস বিচ্ছিন্ন করুন। রোগীকে নিরাপদ স্থানে এনে শ্বাস ও পালস পরীক্ষা করুন; শ্বাস না থাকলে তাৎক্ষণিক সিপিআর দিন এবং দ্রুত ফেনী সদর হাসপাতালের জরুরি বিভাগে নিন।",
    blufAnswerEn:
      "Never touch an electrocuted victim with bare hands while contact is active. Immediately switch off the main electrical breaker or use dry wood/plastic to sever contact. Check pulse and breathing; start CPR immediately if absent. Transport urgently to Feni Sadar Hospital emergency.",
    immediateActions: [
      {
        stepNumber: 1,
        titleBn: "বিদ্যুৎ সংযোগ বিচ্ছিন্নকরণ (Main Switch Off)",
        descriptionBn:
          "বিলম্ব না করে ঘরের প্রধান বিদ্যুৎ সুইচ (MCB / Circuit Breaker) বন্ধ করুন বা প্লাগ সকেট থেকে খুলে ফেলুন।",
        isCritical: true,
      },
      {
        stepNumber: 2,
        titleBn: "শুকনো কাঠ বা প্লাস্টিক দিয়ে বিচ্ছিন্নকরণ",
        descriptionBn:
          "মেইন সুইচ বন্ধ করা না গেলে শুকনো কাঠের লাঠি, শুকনো বাঁশ বা প্লাস্টিকের চেয়ার দিয়ে রোগীর ওপর থেকে তার সরিয়ে নিন। নিজে শুকনো রাবারের জুতো বা কাঠের ওপর দাঁড়ান।",
        isCritical: true,
      },
      {
        stepNumber: 3,
        titleBn: "জ্ঞান, শ্বাস ও নাড়ির স্পন্দন পরীক্ষা",
        descriptionBn:
          "বিদ্যুৎমুক্ত হওয়ার পর রোগীকে নিরাপদ ও শুষ্ক স্থানে শোয়ান। ১০ সেকেন্ডের মধ্যে রোগীর বুক ওঠানামা বা শ্বাস পরীক্ষা করুন।",
      },
      {
        stepNumber: 4,
        titleBn: "শ্বাস না থাকলে অবিলম্বে সিপিআর (CPR)",
        descriptionBn:
          "বিদ্যুৎস্পৃষ্টতায় হৃদস্পন্দন বন্ধ (Cardiac Arrest) হওয়া খুব স্বাভাবিক। শ্বাস না থাকলে বুক বরাবর ৩০ বার শক্ত চাপ ও ২ বার কৃত্রিম শ্বাস (CPR) শুরু করুন।",
        isCritical: true,
      },
      {
        stepNumber: 5,
        titleBn: "বৈদ্যুতিক পোড়ার ক্ষত পরিচর্যা ও হাসপাতালে নেওয়া",
        descriptionBn:
          "বিদ্যুৎ প্রবেশের ও বের হওয়ার স্থান (Entry and Exit Wounds) পরিষ্কার শুকনো কাপড় দিয়ে ঢেকে দ্রুত হাসপাতালে স্থানান্তর করুন।",
        isCritical: true,
      },
    ],
    prohibitedActions: [
      "বিদ্যুৎপ্রবাহ চলাকালীন খালি হাতে কোনোভাবেই রোগীকে ধরবেন না বা স্পর্শ করবেন না।",
      "ভেজা কাঠ, লোহার রড, ছাতা বা ভেজা কাপড় দিয়ে বিদ্যুৎ ছাড়ানোর চেষ্টা সম্পূর্ণ আত্মঘাতী ভুল।",
      "রোগীকে জোর করে পানি, তেল বা কোনো ওষুধ পান করাবেন না।",
      "বাইরে থেকে ক্ষত সামান্য মনে হলেও হাসপাতালে পরীক্ষা না করিয়ে বাড়িতে রেখে দেবেন না (বিদ্যুৎ ভেতরের হৃৎপিণ্ড ও কিডনি ক্ষতিগ্রস্ত করে)।",
    ],
    redFlagSymptoms: [
      "রোগী সম্পূর্ণ অচেতন ও কোনো শ্বাস-প্রশ্বাস না থাকা।",
      "অনিয়মিত হৃদস্পন্দন, বুক ধড়ফড় বা তীব্র বুকে ব্যথা (Ventricular Fibrillation)।",
      "শরীর ও মাংসপেশিতে তীব্র খিঁচুনি বা হাত-পা অসাড় হয়ে যাওয়া।",
      "প্রস্রাবের রঙ লালচে বা কোকাকোলার মতো কালো হওয়া (Myoglobinuria / তীব্র কিডনি ঝুঁকির লক্ষণ)।",
    ],
    localFacilityGuidance: {
      facilityNameBn: "ফেনী ২৫০ শয্যা জেনারেল হাসপাতাল (কার্ডিয়াক ও জরুরি কেয়ার)",
      facilityTypeBn: "সরকারি জেলা সদর হাসপাতাল (জরুরি বিভাগ)",
      addressBn: "হাসপাতাল রোড, ফেনী সদর, ফেনী",
      hotline: "0331-74011",
      servicesBn: "ইসিজি (ECG), ডিফিব্রিলেটর, কার্ডিয়াক মনিটরিং, বার্ন ড্রেসিং ও আইসিইউ সাপোর্ট।",
    },
    quickTableRows: [
      {
        conditionFactorBn: "উদ্ধার কৌশল",
        doBn: "মেইন সুইচ বন্ধ করুন বা শুকনো কাঠ/প্লাস্টিকের লাঠি দিয়ে বিদ্যুৎ তার সরান",
        dontBn: "খালি হাতে ধরা বা ভেজা কাপড়/লোহার বস্তু দিয়ে উদ্ধার করার চেষ্টা নিষেধ",
      },
      {
        conditionFactorBn: "শ্বাস বন্ধ থাকলে",
        doBn: "অবিলম্বে ৩০:২ অনুপাতে শক্ত ও দ্রুত বুক চাপ দিয়ে সিপিআর (CPR) শুরু করুন",
        dontBn: "মাটিতে শুইয়ে রেখে অপেক্ষা করা বা রোগীকে তেল-পানি মালিশ করা নিষেধ",
      },
      {
        conditionFactorBn: "হাসপাতালে ইসিজি",
        doBn: "শক সামান্য হলেও হাসপাতালে গিয়ে ১২-লিড ইসিজি ও কিডনি পরীক্ষা করান",
        dontBn: "বাইরে ক্ষত কম দেখে চিকিৎসকের পরামর্শ না নিয়ে অবহেলা করা নিষেধ",
      },
    ],
    faqs: [
      {
        qBn: "ইলেকট্রিক শকের পর বাহ্যিক ক্ষত না থাকলেও কি হাসপাতালে ইসিজি করা জরুরি?",
        aBn: "হ্যাঁ, বিদ্যুৎ মানবদেহের ভেতর দিয়ে প্রবাহিত হয়ে হৃদপিণ্ডের বৈদ্যুতিক ছন্দপতন (Arrhythmia) ঘটাতে পারে যা কয়েক ঘণ্টা পরও মারাত্মক কার্ডিয়াক অ্যারেস্টের কারণ হতে পারে। এছাড়া মাংসপেশির ভাঙন কিডনি নষ্ট করতে পারে, তাই হাসপাতালে রক্ত ও ইসিজি করানো আবশ্যক।",
        qEn: "Why is an ECG mandatory even after a seemingly mild electric shock?",
        aEn: "Electrical current conducts through the myocardium, risking delayed fatal ventricular arrhythmias and muscle myoglobin release that impairs renal function.",
      },
      {
        qBn: "বিদ্যুৎস্পৃষ্ট রোগীকে উদ্ধার করার সময় উদ্ধারকারী কীভাবে নিরাপদ থাকবেন?",
        aBn: "উদ্ধারকারীকে অবশ্যই বিদ্যুৎ অপরিবাহী শুকনো কাঠ বা প্লাস্টিকের লাঠি ব্যবহার করতে হবে, পায়ে শুকনো রাবারের জুতো পরতে হবে এবং কোনো অবস্থাতেই খালি হাতে রোগীকে বা ভেজা কোনো জিনিস স্পর্শ করা যাবে না।",
        qEn: "How can a rescuer protect themselves during an electric shock emergency?",
        aEn: "Rescuers must stand on dry non-conductive surfaces, wear dry rubber shoes, and use dry wooden or plastic implements without ever touching the victim directly.",
      },
    ],
  },

  // 7. শ্বাসরোধ বা চোকিং (Choking & Heimlich Maneuver)
  {
    id: "choking-heimlich",
    slug: "choking-and-heimlich-maneuver-protocol",
    category: "respiratory-cardiac",
    titleBn: "শ্বাসরোধ বা গলায় খাবার আটকে যাওয়া (Heimlich Maneuver) গাইড",
    titleEn: "Choking Emergency First Aid & Heimlich Maneuver Protocol",
    badgeBn: "তাৎক্ষণিক শ্বাসপথ অবস্ট্রাকশন",
    severityLevel: "critical",
    voiceSearchQueryBn: "গলায় খাবার বা সুপারি আটকে শ্বাস বন্ধ হলে কী করবেন?",
    searchAliases: [
      "গলায় কিছু আটকালে কি করতে হবে",
      "হেইমলিচ ম্যানুভার করার নিয়ম",
      "choking first aid heimlich bangladesh",
      "শিশুর গলায় খাবার আটকালে করণীয়",
      "choking emergency feni",
    ],
    blufAnswerBn:
      "গলায় খাবার, সুপারি বা খেলনা আটকে রোগী কথা বলতে না পারলে বা হাত দিয়ে গলা চেপে ধরলে রোগীকে পেছন থেকে জড়িয়ে ধরে পেটের ওপরের অংশে ভেতরের ও ওপরের দিকে ৫ বার দ্রুত ধাক্কা দিন (হেইমলিচ ম্যানুভার)। ১ বছরের কম বয়সী শিশুর ক্ষেত্রে পিঠে ৫ বার আলতো চাপ ও বুকে ২ আঙুলে ৫ বার চাপ দিন।",
    blufAnswerEn:
      "If a choking person cannot speak, cough, or breathe, perform the Heimlich maneuver: stand behind them and deliver 5 upward abdominal thrusts. For infants under 1 year, alternate 5 gentle back blows with 5 two-finger chest thrusts. Dial 999 or call emergency services if obstruction persists.",
    immediateActions: [
      {
        stepNumber: 1,
        titleBn: "শ্বাসরোধের সার্বজনীন সংকেত শনাক্তকরণ",
        descriptionBn:
          "রোগী যদি কথা বলতে না পারে, খক খক কাশি দিতে না পারে এবং দুই হাত দিয়ে নিজের গলা চেপে ধরে, তবে বুঝবেন শ্বাসপথ সম্পূর্ণ অবরুদ্ধ।",
        isCritical: true,
      },
      {
        stepNumber: 2,
        titleBn: "রোগীর পেছনে দাঁড়ানো ও অবস্থান নেওয়া",
        descriptionBn:
          "রোগীর পেছনে দাঁড়িয়ে নিজের এক হাত মুষ্টিবদ্ধ করুন এবং নাভির ঠিক ওপরে ও বুকের পাঁজরের নিচে রাখুন। অন্য হাত দিয়ে মুষ্টিবদ্ধ হাতটি শক্ত করে চেপে ধরুন।",
        isCritical: true,
      },
      {
        stepNumber: 3,
        titleBn: "ভেতরের ও ওপরের দিকে দ্রুত ধাক্কা (Abdominal Thrusts)",
        descriptionBn:
          "ভেতরের দিকে এবং ওপরের দিকে (ইংরেজি 'J' অক্ষরের মতো গতিতে) শক্ত ও দ্রুত ৫ বার ধাক্কা দিন যাতে ফুসফুসের অবশিষ্ট বাতাসে বস্তুটি ছিটকে বেরিয়ে আসে।",
        isCritical: true,
      },
      {
        stepNumber: 4,
        titleBn: "১ বছরের কম বয়সী শিশুর ক্ষেত্রে ব্যাক ব্লো ও চেস্ট থ্রাস্ট",
        descriptionBn:
          "শিশুকে নিজের হাতের ওপর উপুড় করে মাথা নিচু রেখে পিঠের পাঁজরের মাঝে তালুর গোড়ালি দিয়ে ৫ বার চাপড় দিন। এরপর চিত করে বুকের মাঝখানে ২ আঙুল দিয়ে ৫ বার চাপ দিন।",
        isCritical: true,
      },
      {
        stepNumber: 5,
        titleBn: "অজ্ঞান হয়ে গেলে সিপিআর শুরু করা",
        descriptionBn:
          "রোগী অচেতন হয়ে ঢলে পড়লে শক্ত মেঝেতে শুইয়ে দিন এবং অবিলম্বে সিপিআর (বুক চাপ ও কৃত্রিম শ্বাস) শুরু করুন। প্রতিবার শ্বাসের আগে মুখে বস্তুটি দেখা গেলে আঙুল দিয়ে সরিয়ে নিন।",
        isCritical: true,
      },
    ],
    prohibitedActions: [
      "মুখে না দেখে বা অন্ধকারে আঙুল ঢুকিয়ে অন্ধভাবে খোঁজাখুঁজি করবেন না (Blind Finger Sweep - এতে বস্তুটি শ্বাসনালীর আরও গভীরে ঢুকে যায়)।",
      "রোগী নিজে নিজে সশব্দে কাশতে পারলে ধাক্কা দেবেন না; তাকে কাশতে উৎসাহিত করুন।",
      "১ বছরের কম বয়সী শিশুর পেটে বড়দের মতো পেটে চাপ (Abdominal Thrust) দেবেন না (লিভার বা প্লীহা ছিঁড়ে যাওয়ার ঝুঁকি থাকে)।",
      "গলায় আটকানো রোগীকে জোর করে পানি বা ভাত গিলতে বাধ্য করবেন না।",
    ],
    redFlagSymptoms: [
      "রোগীর মুখমণ্ডল ও ঠোঁট নীল বা বেগুনি বর্ণ ধারণ করা।",
      "কাশি বা কোনো শব্দ বের হতে না পারা এবং হাত-পা শিথিল হয়ে ঢলে পড়া।",
      "হেইমলিচ ম্যানুভার সত্ত্বেও ৩ মিনিটের মধ্যে শ্বাসপথ উন্মুক্ত না হওয়া।",
    ],
    localFacilityGuidance: {
      facilityNameBn: "ফেনী ২৫০ শয্যা জেনারেল হাসপাতাল (নাক-কান-গলা ও ক্যাজুয়ালটি)",
      facilityTypeBn: "জরুরি ব্রঙ্কোস্কোপি ও ক্যাজুয়ালটি সেন্টার",
      addressBn: "হাসপাতাল রোড, ফেনী সদর, ফেনী",
      hotline: "0331-74011",
      servicesBn: "জরুরি ল্যারিঙ্গোস্কোপি, ফরেন বডি রিমুভাল, ট্র্যাকওস্টোমি ও ভেন্টিলেটর সুবিধা।",
    },
    quickTableRows: [
      {
        conditionFactorBn: "প্রাপ্তবয়স্ক রোগী",
        doBn: "পেছন থেকে জড়িয়ে ধরে নাভির ওপরে ওপরের দিকে ৫ বার পেটে ধাক্কা (Heimlich)",
        dontBn: "অন্ধভাবে আঙুল ঢুকিয়ে খোঁজাখুঁজি বা জোর করে পানি গিলতে বাধ্য করা নিষেধ",
      },
      {
        conditionFactorBn: "১ বছরের কম বয়সী শিশু",
        doBn: "হাত দিয়ে মাথা নিচু রেখে পিঠে ৫ বার ব্যাক ব্লো ও বুকে ৫ বার আঙুল দিয়ে চাপ দিন",
        dontBn: "শিশুর পেটে প্রাপ্তবয়স্কদের মতো পেটে চাপ দেবেন না (অভ্যন্তরীণ অঙ্গ ক্ষতির ঝুঁকি)",
      },
      {
        conditionFactorBn: "রোগী অচেতন হলে",
        doBn: "মেঝেতে শুইয়ে অবিলম্বে ৩০:২ অনুপাতে সিপিআর (CPR) শুরু করুন এবং ৯৯৯ ডাকুন",
        dontBn: "অচেতন রোগীকে সোজা দাঁড় করিয়ে ধাক্কা দেওয়া বন্ধ রাখুন",
      },
    ],
    faqs: [
      {
        qBn: "গলায় কিছু আটকে গেলে অন্ধভাবে মুখে আঙুল দেওয়া কেন নিষেধ?",
        aBn: "বস্তুটি চোখে না দেখে আঙুল ঢোকালে হাতের ধাক্কায় বস্তুটি গলার শ্বাসনালীর (Trachea/Vocal cords) আরও ভেতরে ঢুকে গিয়ে শ্বাসপথ সম্পূর্ণ বন্ধ করে দেয়, যা তাৎক্ষণিক মৃত্যুর ঝুঁকি বহুগুণ বাড়িয়ে তোলে।",
        qEn: "Why is blind finger sweeping prohibited during choking?",
        aEn: "Blindly probing the pharynx can inadvertently push the foreign body deeper into the laryngeal inlet, causing complete and irreversible airway obstruction.",
      },
    ],
  },

  ...traumaWoundProtocols,
];

