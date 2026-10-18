import { FirstAidProtocolItem } from "./types";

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
