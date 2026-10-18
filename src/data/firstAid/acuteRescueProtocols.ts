import { FirstAidProtocolItem } from "./types";

export const acuteRescueProtocols: FirstAidProtocolItem[] = [
  // 3. পানিতে ডোবা ও সিপিআর (Drowning CPR Protocol)
  {
    id: "drowning-cpr",
    slug: "drowning-and-cpr-life-saving-protocol",
    category: "respiratory-cardiac",
    titleBn: "পানিতে ডোবা ও জরুরি কার্ডিওপালমোনারি রিসাসিটেশন (CPR) গাইড",
    titleEn: "Drowning Rescue & Emergency CPR Life-Safety Protocol",
    badgeBn: "সর্বোচ্চ জরুরি — কার্ডিয়াক এরেস্ট",
    severityLevel: "critical",
    voiceSearchQueryBn: "পানিতে ডোবা রোগীকে উদ্ধারের পর সিপিআর কীভাবে দিতে হয়?",
    searchAliases: [
      "পানিতে ডোবা রোগীর প্রাথমিক চিকিৎসা",
      "সিপিআর দেওয়ার নিয়ম",
      "cpr step by step bangladesh",
      "পানিতে ডোবা রোগীর পেট চাপলে কি হয়",
      "drowning first aid feni",
    ],
    blufAnswerBn:
      "পানিতে ডোবা ব্যক্তিকে দ্রুত পানি থেকে উদ্ধার করে শ্বাস ও নাড়ির স্পন্দন পরীক্ষা করুন। শ্বাস না থাকলে কালক্ষেপণ না করে তাৎক্ষণিক ৩০ বার বুক চাপ (Chest Compression) ও ২ বার মুখে মুখ লাগিয়ে কৃত্রিম শ্বাস (Rescue Breath) দিন। পেটে চাপ দিয়ে পানি বের করার চেষ্টা করবেন না এবং অবিলম্বে ৯৯৯ বা জরুরি অ্যাম্বুলেন্স ডাকুন।",
    blufAnswerEn:
      "Immediately rescue the drowning victim to a flat, hard surface. Check responsiveness and breathing. If not breathing, start CPR immediately with 30 chest compressions followed by 2 rescue breaths. Never waste time pressing the stomach to expel water. Dial 999 or call an ICU ambulance instantly.",
    immediateActions: [
      {
        stepNumber: 1,
        titleBn: "উদ্ধার ও সমতল শক্ত স্থানে শোয়ানো",
        descriptionBn:
          "উদ্ধারকারী নিজের নিরাপত্তা বজায় রেখে রোগীকে দ্রুত পানি থেকে তুলে শক্ত, সমতল জায়গায় চিত করে শুইয়ে দিন।",
        isCritical: true,
      },
      {
        stepNumber: 2,
        titleBn: "সাড়াশব্দ ও শ্বাস পরীক্ষা (১০ সেকেন্ডের মধ্যে)",
        descriptionBn:
          "কাঁধে আলতো ঝাঁকুনি দিয়ে জোরে ডাকুন এবং বুকের ওঠানামা বা মুখের কাছে নিঃশ্বাস পর্যবেক্ষণ করুন।",
        isCritical: true,
      },
      {
        stepNumber: 3,
        titleBn: "৩০ বার শক্ত ও দ্রুত বুক চাপ (Chest Compressions)",
        descriptionBn:
          "দুই হাতের তালু বুকের ঠিক মাঝখানে (স্টার্নামে) রেখে সোজা কনুই দিয়ে প্রতি মিনিটে ১০০-১২০ গতিতে অন্তত ২ থেকে ২.৪ ইঞ্চি গভীরে ৩০ বার চাপ দিন।",
        isCritical: true,
      },
      {
        stepNumber: 4,
        titleBn: "শ্বাসপথ খোলা ও ২ বার কৃত্রিম শ্বাস (Rescue Breaths)",
        descriptionBn:
          "মাথা সামান্য পেছনে হেলিয়ে থুতনি উঁচিয়ে নাক আঙুল দিয়ে চেপে ধরুন। মুখে মুখ লাগিয়ে ১ সেকেন্ড করে ২ বার শ্বাস দিন যাতে বুক ফুলে ওঠে।",
        isCritical: true,
      },
      {
        stepNumber: 5,
        titleBn: "৩০:২ অনুপাতে সিপিআর চক্র অব্যাহত রাখা",
        descriptionBn:
          "অ্যাম্বুলেন্স বা দক্ষ ডাক্তার না আসা পর্যন্ত কিংবা রোগীর জ্ঞান ও স্বাভাবিক শ্বাস ফিরে না আসা পর্যন্ত ৩০টি চাপ ও ২টি কৃত্রিম শ্বাসের চক্র বিরতিহীন চালিয়ে যান।",
        isCritical: true,
      },
    ],
    prohibitedActions: [
      "রোগীকে উল্টো ঝুলিয়ে বা পেটে চাপ দিয়ে পানি বের করার অবৈজ্ঞানিক চেষ্টা করবেন না (এতে পাকস্থলীর খাদ্য গলায় উঠে শ্বাসনালী আটকে তাৎক্ষণিক মৃত্যু ঘটে)।",
      "শ্বাস ও নাড়ি না থাকলে সিপিআর শুরু করতে কোনো দ্বিধা বা কালক্ষেপণ করবেন না।",
      "নরম বিছানা বা অসমতল স্থানে রোগীকে রেখে সিপিআর দেবেন না (সিপিআর অবশ্যই শক্ত সমতল মেঝে বা মাটিতে দিতে হবে)।",
      "জ্ঞান ফেরার পরও রোগীকে হাসপাতালে না পাঠিয়ে বাড়িতে রাখবেন না (পানিতে ডোবার পর ফুসফুসে জমে থাকা পানির কারণে কয়েক ঘণ্টার মধ্যে সেকেন্ডারি ড্রাউনিং বা এআরডিএস হতে পারে)।",
    ],
    redFlagSymptoms: [
      "রোগীর শরীর ঠান্ডা, ফ্যাকাশে বা ঠোঁট ও জিহ্বা নীলচে বর্ণ (Cyanosis)।",
      "চোখের মণি স্থির ও প্রসারিত (Dilated Pupils) এবং কোনো নড়াচড়া নেই।",
      "মুখ ও নাক দিয়ে সাদা বা লালচে রক্তমিশ্রিত ফেনা বের হওয়া।",
      "সিপিআর চলাকালীন কোনো প্রকার শ্বাস বা নাড়ির স্পন্দন ফিরে না আসা।",
    ],
    localFacilityGuidance: {
      facilityNameBn: "ফেনী সেন্ট্রাল অ্যাম্বুলেন্স ও সদর হাসপাতাল জরুরি আইসিইউ সাপোর্ট",
      facilityTypeBn: "২৪/৭ জরুরি লাইফ-সাপোর্ট ও রেসকিউ",
      addressBn: "মহিপাল ও হাসপাতাল মোড়, ফেনী সদর",
      hotline: "01876-077777",
      servicesBn: "অক্সিজেন ও ভেন্টিলেটর সমৃদ্ধ জরুরি ICU অ্যাম্বুলেন্স এবং সদর হাসপাতালের ইমার্জেন্সি লাইফ সাপোর্ট।",
    },
    quickTableRows: [
      {
        conditionFactorBn: "শ্বাস ও স্পন্দনহীনতা",
        doBn: "অবিলম্বে শক্ত সমতলে ৩০ বার বুক চাপ ও ২ বার কৃত্রিম শ্বাস (CPR) শুরু করুন",
        dontBn: "পেটে চাপ দিয়ে বা রোগীকে উল্টো ঝুলিয়ে ফুসফুসের পানি বের করার ভুল চেষ্টা করবেন না",
      },
      {
        conditionFactorBn: "সিপিআর-এর ছন্দ",
        doBn: "প্রতি মিনিটে ১০০-১২০ গতিতে শক্ত ও দ্রুত চাপুন (৩০:২ চক্র)",
        dontBn: "মাঝপথে সিপিআর থামিয়ে রাখা বা নরম তোশক/বিছানায় সিপিআর দেওয়া নিষেধ",
      },
      {
        conditionFactorBn: "জ্ঞান ফেরার পর",
        doBn: "অবিলম্বে জরুরি হাসপাতালে নিয়ে ফুসফুসের অক্সিজেন মাত্রা ও এক্স-রে পরীক্ষা করান",
        dontBn: "জ্ঞান ফিরেছে ভেবে বাড়িতে রেখে দেওয়া যাবে না (সেকেন্ডারি ড্রাউনিংয়ের ঝুঁকি)",
      },
    ],
    faqs: [
      {
        qBn: "পানিতে ডোবা রোগীর পেটে চাপ দিয়ে ফুসফুস থেকে পানি বের করা কেন বিপজ্জনক?",
        aBn: "ফুসফুসে সাধারণত খুব সামান্য পানিই ঢোকে যা রক্তে শোষিত হয়। পেটে চাপ দিলে পাকস্থলীর খাবার ও অ্যাসিড খাদ্যনালী বেয়ে উল্টো শ্বাসনালীতে ঢুকে পড়ে (Aspiration), যা ফুসফুস পুরোপুরি অচল করে তাৎক্ষণিক মৃত্যুর কারণ হতে পারে।",
        qEn: "Why is pressing the stomach to remove water from a drowning victim dangerous?",
        aEn: "Pressing the abdomen causes gastric contents and acid to regurgitate into the airway (aspiration), leading to severe asphyxiation and immediate cardiac arrest.",
      },
      {
        qBn: "পানিতে ডোবা রোগী সুস্থ হয়ে উঠলেও হাসপাতালে নেওয়া কেন জরুরি?",
        aBn: "পানিতে ডোবার পর ফুসফুসের অ্যালভিওলাই ক্ষতিগ্রস্ত হতে পারে, যা কয়েক ঘণ্টার মধ্যে ফুসফুসে পানি জমে তীব্র শ্বাসকষ্ট বা 'সেকেন্ডারি ড্রাউনিং' (Secondary Drowning) সৃষ্টি করতে পারে। তাই অন্তত ২৪ ঘণ্টা হাসপাতালে নিবিড় পর্যবেক্ষণে রাখা বাধ্যতামূলক।",
        qEn: "Why must a conscious drowning victim still be hospitalized?",
        aEn: "Secondary drowning or pulmonary edema can develop hours after rescue due to chemical alveoli damage. Medical observation for at least 24 hours is essential.",
      },
    ],
  },

  // 4. হারপিক ও কীটনাশক বিষক্রিয়া (Poisoning Protocol)
  {
    id: "poisoning",
    slug: "poisoning-chemical-and-insecticide-first-aid",
    category: "acute-poisoning",
    titleBn: "হারপিক, কীটনাশক ও রাসায়নিক বিষক্রিয়া জরুরি ব্যবস্থাপনা",
    titleEn: "Chemical Ingestion & Insecticide Poisoning Emergency Protocol",
    badgeBn: "জরুরি বিষক্রিয়া টক্সিকোলজি",
    severityLevel: "critical",
    voiceSearchQueryBn: "হারপিক বা কীটনাশক খেলে কি বমি করানো যাবে?",
    searchAliases: [
      "হারপিক খেলে কি করতে হবে",
      "কীটনাশক বিষক্রিয়া প্রাথমিক চিকিৎসা",
      "poisoning first aid bangladesh",
      "বিষ খেলে বমি করানো যাবে কি",
      "ফেনী সদর হাসপাতাল বিষক্রিয়া বিভাগ",
    ],
    blufAnswerBn:
      "হারপিক, কেরোসিন, ফিনাইল বা কীটনাশক খেলে ভুলেও বমি করানোর চেষ্টা করবেন না। বমির সময় ক্ষতিকর রাসায়নিক খাদ্যনালী ও শ্বাসনালী পুনরায় দ্বিগুণ পুড়িয়ে দেয়। দ্রুত খেয়ে ফেলা রাসায়নিকের বোতল বা নমুনা সাথে নিয়ে রোগীকে নিকটস্থ সদর হাসপাতালের জরুরি বিভাগে নিন। প্রয়োজনে অবিলম্বে ৯৯৯-এ কল দিন।",
    blufAnswerEn:
      "Never induce vomiting if someone swallows Harpic, kerosene, acid, or pesticides. Vomiting re-burns the esophagus and risks fatal chemical pneumonitis. Bring the chemical bottle or label directly to Feni 250-bed Sadar Hospital emergency department for urgent antidotes (Atropine/Pralidoxime).",
    immediateActions: [
      {
        stepNumber: 1,
        titleBn: "বমি করানো কঠোরভাবে নিষিদ্ধ রাখুন",
        descriptionBn:
          "লবণ-পানি, তেল বা গলায় আঙুল দিয়ে কোনোভাবেই বমি করাবেন না। অ্যাসিড বা ক্ষার বমির সময় খাদ্যনালী ফুটো করে দিতে পারে।",
        isCritical: true,
      },
      {
        stepNumber: 2,
        titleBn: "মুখ ও ত্বক তাৎক্ষণিক পরিষ্কার করা",
        descriptionBn:
          "মুখে লেগে থাকা অবশিষ্ট রাসায়নিক আলতো করে পরিষ্কার পানি দিয়ে ধুয়ে ফেলুন। গায়ে বা কাপড়ে কীটনাশক লাগলে কাপড় দ্রুত খুলে শরীর প্রচুর পানি দিয়ে ধুয়ে দিন।",
      },
      {
        stepNumber: 3,
        titleBn: "রিকভারি পজিশনে বাম কাতে শোয়ানো",
        descriptionBn:
          "রোগীকে বাম কাতে মাথা সামান্য নিচু করে শোয়ান যাতে অসচেতন অবস্থায় নিজ থেকেই বমি হলে তা শ্বাসনালীতে না গিয়ে মুখ দিয়ে গড়িয়ে পড়ে।",
        isCritical: true,
      },
      {
        stepNumber: 4,
        titleBn: "বিষের বোতল, মোড়ক বা নমুনা সাথে নেওয়া",
        descriptionBn:
          "রোগী কোন ধরনের বিষ (যেমন: অর্গানোফসফরাস কীটনাশক, হাইড্রোক্লোরিক অ্যাসিড বা ঘুমের ওষুধ) খেয়েছে তার বোতল বা স্ট্রিপ সাথে রাখুন যাতে চিকিৎসক সঠিক অ্যান্টিডোট দিতে পারেন।",
        isCritical: true,
      },
      {
        stepNumber: 5,
        titleBn: "দ্রুততম সময়ে হাসপাতালে স্থানান্তর",
        descriptionBn:
          "ফেনী সদর হাসপাতালের জরুরি বিভাগে সার্বক্ষণিক গ্যাস্ট্রিক ল্যাভাজ ও জীবন রক্ষাকারী অ্যান্টিডোট (এট্রোপিন/প্রালিডক্সিম) দেওয়া হয়।",
        isCritical: true,
      },
    ],
    prohibitedActions: [
      "কোনো অবস্থাতেই জোরপূর্বক বমি করাবেন না (এটি খাদ্যনালী ঝলসে ফেলা ও ফুসফুসে রাসায়নিক প্রবেশের প্রধান কারণ)।",
      "লবণ-পানি বা সাবানের পানি খাওয়াবেন না (মারাত্মক হাইপারনেট্রেমিয়া ও কিডনি ফেইলিউর হতে পারে)।",
      "অচেতন বা খিঁচুনি হতে থাকা রোগীকে কোনো তরল, দুধ বা ওষুধ খাওয়াবেন না।",
      "কেরোসিন বা পেট্রোল খেলে পানি বা দুধ অতিরিক্ত পান করাবেন না।",
    ],
    redFlagSymptoms: [
      "মুখ ও নাক দিয়ে অতিরিক্ত সাদা ফেনা বা লালা নির্গমন (Organophosphate বিষক্রিয়া)।",
      "চোখের মণি অস্বাভাবিক ছোট বা পিন-পয়েন্ট (Pinpoint Pupils) হয়ে যাওয়া।",
      "তীব্র শ্বাসকষ্ট, গোঙানি বা খিঁচুনি শুরু হওয়া।",
      "হৃদস্পন্দন মারাত্মক কমে যাওয়া এবং রোগী গভীর অজ্ঞান বা কোমায় চলে যাওয়া।",
    ],
    localFacilityGuidance: {
      facilityNameBn: "ফেনী ২৫০ শয্যা জেনারেল হাসপাতাল (মেডিসিন ও টক্সিকোলজি কর্নার)",
      facilityTypeBn: "সরকারি জেলা হাসপাতাল জরুরি বিভাগ",
      addressBn: "হাসপাতাল রোড, ফেনী সদর, ফেনী",
      hotline: "0331-74011",
      servicesBn: "কীটনাশক বিষক্রিয়ার জরুরি অ্যান্টিডোট (এট্রোপিন, PAM), গ্যাস্ট্রিক ওয়াশ ও আইসিইউ সার্পোট।",
    },
    quickTableRows: [
      {
        conditionFactorBn: "বমি করানো",
        doBn: "বমি করানো কঠোরভাবে বন্ধ রাখুন; রোগীকে বাম কাতে মুখ নিচু করে শোয়ান",
        dontBn: "লবণ পানি, সাবান পানি বা গলায় আঙুল দিয়ে বমি করানোর চেষ্টা সম্পূর্ণ নিষিদ্ধ",
      },
      {
        conditionFactorBn: "কেমিক্যাল শনাক্তকরণ",
        doBn: "খেয়ে ফেলা রাসায়নিকের বোতল, স্ট্রিপ বা নমুনা সাথে নিয়ে হাসপাতালে যান",
        dontBn: "কোন ধরনের বিষ খেয়েছে তা না জেনে মনগড়া কোনো প্রতিষেধক খাওয়ানো নিষিদ্ধ",
      },
      {
        conditionFactorBn: "ত্বক ও চোখের স্পর্শ",
        doBn: "গায়ে লাগা কাপড় খুলে ফেলে প্রচুর পরিষ্কার পানি দিয়ে ত্বক ও চোখ ১৫ মিনিট ধুয়ে দিন",
        dontBn: "বিষাক্ত ত্বকে কোনো তেল বা মলম মালিশ করবেন না",
      },
    ],
    faqs: [
      {
        qBn: "হারপিক বা অ্যাসিড জাতীয় রাসায়নিক খেলে কেন বমি করানো সম্পূর্ণ নিষিদ্ধ?",
        aBn: "হারপিক বা তীব্র অ্যাসিড খাওয়ার সময় একবার খাদ্যনালী ও মুখ পুড়িয়ে যায়। জোর করে বমি করালে সেই অ্যাসিড আবার খাদ্যনালী বেয়ে উঠে এসে পুরো খাদ্যনালী ফুটো (Perforation) করে এবং শ্বাসনালীতে ঢুকে তাৎক্ষণিক মৃত্যুর কারণ হতে পারে।",
        qEn: "Why is inducing vomiting strictly prohibited after ingesting acid or cleaners?",
        aEn: "Corrosive chemicals re-burn the esophagus and pharynx upon regurgitation, leading to catastrophic esophageal perforation and fatal aspiration into the lungs.",
      },
      {
        qBn: "কীটনাশক (ওপিসি) বিষক্রিয়ায় চিকিৎসকরা কী জীবনরক্ষাকারী ইনজেকশন দেন?",
        aBn: "কীটনাশক বা কীটনাশক জাতীয় বিষক্রিয়ায় ফেনী সদর হাসপাতালের চিকিৎসকরা নির্দিষ্ট মাত্রায় জীবনরক্ষাকারী ইনজেকশন এট্রোপিন (Atropine) ও প্রালিডক্সিম (PAM) প্রয়োগ করে বিষের কার্যকারিতা নিষ্ক্রিয় করেন।",
        qEn: "What lifesaving antidotes do doctors use for organophosphate pesticide poisoning?",
        aEn: "Emergency physicians administer titrated doses of intravenous Atropine and Pralidoxime (2-PAM) to reverse cholinergic toxidrome.",
      },
    ],
  },

  // 5. কুকুর ও বিড়ালের কামড় (Animal Bite / Rabies Protocol)
  {
    id: "animal-bite-rabies",
    slug: "animal-bite-and-rabies-vaccine-protocol",
    category: "acute-poisoning",
    titleBn: "কুকুর-বিড়ালের কামড়, আঁচড় ও জলাতঙ্ক (Rabies) ভ্যাকসিন প্রটোকল",
    titleEn: "Animal Bite & Rabies Post-Exposure Prophylaxis Protocol",
    badgeBn: "শতভাগ প্রতিরোধযোগ্য কিন্তু প্রাণঘাতী",
    severityLevel: "critical",
    voiceSearchQueryBn: "কুকুর বা বিড়াল কামড়ালে র‍্যাবিস ভ্যাকসিনের নিয়ম কী?",
    searchAliases: [
      "কুকুরে কামড়ালে কি করতে হবে",
      "বিড়ালে আঁচড় দিলে প্রাথমিক চিকিৎসা",
      "rabies vaccine schedule bangladesh",
      "কুকুরের কামড়ে ক্ষারযুক্ত সাবান কেন দিতে হয়",
      "ফেনী সদর হাসপাতাল জলাতঙ্ক টিকা",
    ],
    blufAnswerBn:
      "কুকুর, বিড়াল বা বেজির কামড় কিংবা সামান্য আঁচড়ে তাৎক্ষণিকভাবে ক্ষতের স্থান কাপড় কাঁচা ক্ষারযুক্ত সাবান ও চলমান পানিতে একটানা ১৫-২০ মিনিট ধুয়ে ফেলুন। ক্ষতস্থানে কোনো ব্যান্ডেজ বা সেলাই করবেন না। জলাতঙ্ক শতভাগ প্রাণঘাতী, তাই কামড়ের দিনই (Day 0) সরকারি হাসপাতালে র‍্যাবিস ভ্যাকসিন (ARV) নিন।",
    blufAnswerEn:
      "Wash animal bites or scratches under running water with alkaline soap continuously for 15-20 minutes immediately. Never suture or tightly bandage the wound. Rabies is 100% fatal once clinical symptoms start. Receive Anti-Rabies Vaccine (ARV Day 0, 3, 7, 28) and Rabies Immunoglobulin (RIG) without delay.",
    immediateActions: [
      {
        stepNumber: 1,
        titleBn: "১৫-২০ মিনিট ক্ষারযুক্ত সাবান-পানিতে একটানা ধোয়া",
        descriptionBn:
          "কলের বহমান পানির নিচে কাপড় কাঁচা সাবান বা যেকোনো ক্ষারযুক্ত সাবান দিয়ে ফেনা তুলে একটানা ১৫ থেকে ২০ মিনিট ক্ষতস্থান ধুয়ে নিন। সাবানের ক্ষার জলাতঙ্ক ভাইরাসের চর্বিযুক্ত আবরণ ধ্বংস করে।",
        isCritical: true,
      },
      {
        stepNumber: 2,
        titleBn: "অ্যান্টিসেপ্টিক সলিউশন প্রয়োগ",
        descriptionBn:
          "সাবান-পানি দিয়ে ধোয়ার পর পরিষ্কার শুকনা তুলা দিয়ে মুছে পোভিডন আয়োডিন (Povidone Iodine 10%) বা স্পিরিট দ্রবণ ক্ষতে লাগান।",
      },
      {
        stepNumber: 3,
        titleBn: "কামড়ের দিনই (Day 0) অ্যান্টি-র‍্যাবিস ভ্যাকসিন গ্রহণ",
        descriptionBn:
          "দেরি না করে ঘটনার দিনই ফেনী সদর হাসপাতাল বা টিকাদান কেন্দ্র থেকে প্রথম ডোজ (Day 0) র‍্যাবিস ভ্যাকসিন নিশ্চিত করুন।",
        isCritical: true,
      },
      {
        stepNumber: 4,
        titleBn: "প্রয়োজনে টিটেনাস ও ইমিউনোগ্লোবুলিন (RIG)",
        descriptionBn:
          "রক্ত বের হওয়া বা মাংস খুবলে যাওয়া ক্যাটাগরি-৩ ক্ষতে ভ্যাকসিনের পাশাপাশি ক্ষতস্থানে সরাসরি র‍্যাবিস ইমিউনোগ্লোবুলিন (RIG) ও টিটেনাস ইনজেকশন নিতে হবে।",
        isCritical: true,
      },
      {
        stepNumber: 5,
        titleBn: "প্রাণীটিকে ১০ দিন পর্যবেক্ষণে রাখা",
        descriptionBn:
          "কামড়ানো কুকুর বা বিড়ালটিকে না মেরে ১০ দিন নিবিড় পর্যবেক্ষণে রাখুন। প্রাণীটি ১০ দিনের মধ্যে অসুস্থ বা মারা গেলে চিকিৎসকের শরণাপন্ন হোন।",
      },
    ],
    prohibitedActions: [
      "ক্ষতস্থান কখনোই সুই-সুতো দিয়ে সেলাই (Suture) করবেন না বা টাইট ব্যান্ডেজ দিয়ে আটকাবেন না (এতে ভাইরাস সরাসরি নার্ভে ঢুকে পড়ে)।",
      "ক্ষতে চুন, সুপারি, কেরোসিন, মরিচের গুঁড়া, মাটি বা লতাপাতা লাগানো সম্পূর্ণ নিষেধ।",
      "কবিরাজি পড়া জল, মিষ্টি বা তাবিজের ওপর নির্ভর করে ভ্যাকসিন নেওয়া বাদ দেওয়া নিশ্চিত আত্মহত্যার শামিল।",
      "বিড়ালের সামান্য আঁচড় বা রক্ত না পড়লেও টিকা নেওয়া অবহেলা করবেন না (লালা থেকেই ভাইরাস ছড়ায়)।",
    ],
    redFlagSymptoms: [
      "মুখমণ্ডল, গলা, মাথা বা আঙুলের ডগায় গভীর কামড় (সরাসরি মস্তিস্ক ও স্নায়ুতন্ত্রের কাছাকাছি)।",
      "ক্ষত থেকে অবিরাম রক্তক্ষরণ বা মাংসপেশি ছিঁড়ে যাওয়া।",
      "পানি বা বাতাসের সংস্পর্শে তীব্র ভীতি ও গলার খিঁচুনি (Hydrophobia/Aerophobia - এটি জলাতঙ্কের চূড়ান্ত লক্ষণ)।",
    ],
    localFacilityGuidance: {
      facilityNameBn: "ফেনী ২৫০ শয্যা জেনারেল হাসপাতাল (জলাতঙ্ক টিকাদান কর্নার)",
      facilityTypeBn: "সরকারি জেলা টিকাদান কেন্দ্র",
      addressBn: "হাসপাতাল রোড, ফেনী সদর, ফেনী",
      hotline: "0331-74011",
      servicesBn: "বিনামূল্যে সরকারি অ্যান্টি-র‍্যাবিস ভ্যাকসিন (ARV), টিটেনাস টক্সয়েড ও ইমিউনোগ্লোবুলিন সাপোর্ট।",
    },
    quickTableRows: [
      {
        conditionFactorBn: "ক্ষত ধৌতকরণ",
        doBn: "ক্ষারযুক্ত কাপড় কাঁচা সাবান ও বহমান পানি দিয়ে একটানা ১৫-২০ মিনিট ধুয়ে নিন",
        dontBn: "চুন, সুপারি, মরিচ গুঁড়া বা মাটি লাগানো সম্পূর্ণ কঠোরভাবে নিষিদ্ধ",
      },
      {
        conditionFactorBn: "ক্ষতের ব্যান্ডেজ ও সেলাই",
        doBn: "ক্ষত উন্মুক্ত বা পরিষ্কার গজ দিয়ে আলতো করে ঢেকে চিকিৎসকের কাছে যান",
        dontBn: "ক্ষতস্থান কখনোই সেলাই (Stitch) বা শক্ত ব্যান্ডেজ দিয়ে আবদ্ধ করবেন না",
      },
      {
        conditionFactorBn: "ভ্যাকসিন শিডিউল",
        doBn: "WHO অনুমোদিত শিডিউলে দিন ০, ৩, ৭ এবং ২৮-এ সম্পূর্ণ টিকা কোর্স সম্পন্ন করুন",
        dontBn: "সামান্য আঁচড় ভেবে বা কবিরাজের কথায় টিকা নেওয়া বন্ধ করা নিষেধ",
      },
    ],
    faqs: [
      {
        qBn: "বিড়ালের সামান্য নখের আঁচড়েও কি জলাতঙ্ক (Rabies) হতে পারে?",
        aBn: "হ্যাঁ, বিড়াল নিজের জিহ্বা দিয়ে নিয়মিত নখ ও থাবা চাটে। ফলে তাদের নখে লালার মাধ্যমে জলাতঙ্কের ভাইরাস লেগে থাকে। নখের আঁচড়ে রক্ত না বের হলেও ত্বক ছিলে গেলে অবশ্যই সাবান-পানিতে ধুয়ে চিকিৎসকের পরামর্শে ভ্যাকসিন নিতে হবে।",
        qEn: "Can a cat scratch cause rabies infection?",
        aEn: "Yes, cats constantly lick their claws, transferring saliva containing rabies virus. Even minor scratches that breach the epidermis require thorough soap washing and prompt vaccination.",
      },
      {
        qBn: "কুকুর বা বিড়ালের কামড়ের কত দিনের মধ্যে র‍্যাবিস ভ্যাকসিন নেওয়া উচিত?",
        aBn: "কামড়ের দিনই (Day 0) প্রথম ডোজ টিকা নেওয়া সর্বোত্তম। কোনোভাবেই ২৪ ঘণ্টার বেশি দেরি করা উচিত নয়। বিশ্ব স্বাস্থ্য সংস্থার নিয়ম অনুযায়ী ০, ৩, ৭ এবং ২৮ তম দিনে মোট ৪টি ডোজ টিকা সম্পন্ন করতে হয়।",
        qEn: "What is the post-exposure rabies vaccination schedule?",
        aEn: "The first dose must be administered on Day 0 (day of exposure) without delay. WHO-recommended schedule includes doses on Days 0, 3, 7, and 28.",
      },
    ],
  },
];
