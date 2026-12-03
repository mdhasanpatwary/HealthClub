export interface PriceTableNotice {
  title?: string;
  text: string;
  variant?: "amber" | "sky";
}

export interface PriceTableConfig {
  id?: string;
  columnHeaders?: {
    item?: string;
    regularPrice?: string;
    benefit?: string;
    duration?: string;
  };
  conversionBanner?: {
    title?: string;
    text: string;
    buttonText: string;
    href?: string;
    variant?: "button" | "link";
  };
  showBenefitColumn?: boolean;
  defaultDiscountText?: string;
  notice?: PriceTableNotice;
  subtitleOverride?: string;
}

export const SPECIALTY_PRICE_TABLE_CONFIGS: Record<string, PriceTableConfig> = {
  dental: {
    id: "price-guide",
    defaultDiscountText: "১০-৩০% বিশেষ ছাড়",
    columnHeaders: {
      item: "চিকিৎসা ও পদ্ধতির নাম",
      regularPrice: "সাধারণ বাজারদর",
      benefit: "হেলথ ক্লাব মেম্বার সুবিধা",
      duration: "চিকিৎসার সময়",
    },
    conversionBanner: {
      title: "ফেনীর সেরা ডেন্টাল ক্লিনিকে চিকিৎসায় বিশেষ মেম্বার ছাড় পান!",
      text: "আজই হেলথ ক্লাবের মেম্বারশিপ কার্ড সংগ্রহ করে রুট ক্যানেল, স্কেলিং ও ক্যাপের বিল সাশ্রয়ী করুন।",
      buttonText: "মেম্বারশিপ কার্ড সংগ্রহ করুন",
      href: "/membership",
      variant: "button",
    },
  },
  physiotherapy: {
    id: "price-guide",
    defaultDiscountText: "মেম্বার হলে ১০-৩০% ডিসকাউন্ট",
    columnHeaders: {
      item: "থেরাপি সেশন ও বিভাগ",
      regularPrice: "সাধারণ বাজারদর",
      benefit: "হেলথ ক্লাব মেম্বার সুবিধা",
      duration: "সেশনের সময়",
    },
    conversionBanner: {
      title: "ফেনীর পার্টনার ফিজিওথেরাপি সেন্টারে ১০-৩০% মেম্বার ডিসকাউন্ট পান!",
      text: "হেলথ ক্লাব মেম্বার হলে ফেনীর পার্টনার ফিজিওথেরাপি সেন্টারে প্রতিটি সেশনে ১০-৩০% ডিসকাউন্ট পাবেন।",
      buttonText: "মেম্বারশিপ কার্ড সংগ্রহ করুন",
      href: "/membership",
      variant: "button",
    },
  },
  maternity: {
    id: "maternity-price-guide",
    defaultDiscountText: "মেম্বার হলে ১০-৩০% ডিসকাউন্ট",
    subtitleOverride: "ফেনীর বিভিন্ন প্রাইভেট ও পার্টনার হাসপাতালে স্বাভাবিক ও সিজারিয়ান প্রসবের সাধারণ বাজারদর এবং হেলথ ক্লাব মেম্বারদের জন্য ১০-৩০% ডিসকাউন্ট সুবিধা।",
    columnHeaders: {
      item: "প্রসূতি সেবা ও প্যাকেজ",
      regularPrice: "সাধারণ বাজারদর",
      benefit: "হেলথ ক্লাব মেম্বার সুবিধা",
      duration: "হাসপাতাল অবস্থান ও সুবিধা",
    },
    conversionBanner: {
      text: "হেলথ ক্লাব মেম্বার হলে ফেনীর পার্টনার হাসপাতালগুলোতে সিজারিয়ান ও নরমাল ডেলিভারিতে ১০-৩০% নিশ্চিত ছাড় উপভোগ করতে পারেন।",
      buttonText: "মেম্বারশিপ কার্ড সংগ্রহ করুন",
      href: "/membership",
      variant: "link",
    },
  },
  cardiac: {
    id: "cardiac-price-guide",
    defaultDiscountText: "মেম্বার হলে ১০-৩০% ডিসকাউন্ট",
    subtitleOverride: "ফেনীর শীর্ষ ডায়াগনস্টিক সেন্টারে কার্ডিয়াক পরীক্ষাগুলোর সাধারণ বাজারদর এবং হেলথ ক্লাব মেম্বারদের জন্য ১০-৩০% ডিসকাউন্ট সুবিধা।",
    columnHeaders: {
      item: "হৃদরোগ পরীক্ষা ও বিভাগ",
      regularPrice: "সাধারণ বাজারদর",
      benefit: "হেলথ ক্লাব মেম্বার সুবিধা",
      duration: "রিপোর্ট পাওয়ার সময়",
    },
    conversionBanner: {
      text: "হেলথ ক্লাব মেম্বার হলে ফেনীর শীর্ষ পার্টনার ডায়াগনস্টিক সেন্টারে ইকোকার্ডিওগ্রাফি, ইটিটি, ট্রপোনিন-আই ও লিপিড প্রোফাইলে ১০-৩০% নিশ্চিত ছাড় উপভোগ করুন।",
      buttonText: "মেম্বারশিপ কার্ড সংগ্রহ করুন",
      href: "/membership",
      variant: "link",
    },
  },
  kidney: {
    id: "kidney-price-guide",
    defaultDiscountText: "১০-৩০% মেম্বার ছাড়",
    columnHeaders: {
      item: "ডায়ালাইসিস ও পরীক্ষা এবং বিভাগ",
      regularPrice: "সাধারণ বাজারদর",
      benefit: "হেলথ ক্লাব সুবিধা",
      duration: "সময়কাল / রিপোর্ট",
    },
    conversionBanner: {
      text: "হেলথ ক্লাব মেম্বারশিপ থাকলে পার্টনার ডায়াগনস্টিক ও কিডনি কেয়ার সেন্টারে ডায়ালাইসিস সেশন, সিরাম ক্রিয়েটিনিন, ইউরিক এসিড ও ইলেকট্রোলাইটস টেস্টে নিশ্চিত ছাড় পাওয়া যায়।",
      buttonText: "মেম্বারশিপ কার্ড নিন",
      href: "/membership",
      variant: "link",
    },
  },
  pediatric: {
    id: "pediatric-price-guide",
    defaultDiscountText: "১০-৩০% মেম্বার ছাড়",
    columnHeaders: {
      item: "সেবা / টিকা এবং ক্যাটাগরি",
      regularPrice: "সাধারণ বাজারদর",
      benefit: "হেলথ ক্লাব সুবিধা",
      duration: "বয়সসীমা / সময়কাল",
    },
    conversionBanner: {
      text: "হেলথ ক্লাব মেম্বার হলে ফেনীর পার্টনার ডায়াগনস্টিক ও হাসপাতালে শিশুদের সিবিসি, সিআরপি, সিরাম বিলিরুবিন, ইউরিন ও এক্স-রেসহ সকল পরীক্ষায় ১০-৩০% ডিসকাউন্ট পাবেন।",
      buttonText: "মেম্বারশিপ কার্ড নিন",
      href: "/membership",
      variant: "link",
    },
  },
  skin: {
    id: "skin-price-guide",
    defaultDiscountText: "১০-৩০% মেম্বার ছাড়",
    columnHeaders: {
      item: "টেস্ট / প্রসিডিউরের নাম ও ধরন",
      regularPrice: "সাধারণ বাজারদর",
      benefit: "হেলথ ক্লাব সুবিধা",
      duration: "সময়কাল / রিপোর্ট ডেলিভারি",
    },
    conversionBanner: {
      text: "হেলথ ক্লাব মেম্বারশিপ থাকলে পার্টনার ডায়াগনস্টিক সেন্টারে স্কিন স্ক্র্যাপিং, এলার্জি প্যানেল ও বায়োপসি টেস্টে নিশ্চিত ছাড় পাওয়া যায়।",
      buttonText: "মেম্বারশিপ গ্রহণ করুন",
      href: "/membership",
      variant: "link",
    },
  },
  eye: {
    id: "eye-price-guide",
    defaultDiscountText: "১০-৩০% মেম্বার ছাড়",
    columnHeaders: {
      item: "টেস্ট / প্রসিডিউরের নাম ও ধরন",
      regularPrice: "সাধারণ বাজারদর",
      benefit: "হেলথ ক্লাব সুবিধা",
      duration: "সময়কাল / সুবিধা",
    },
    conversionBanner: {
      text: "হেলথ ক্লাব মেম্বারশিপ থাকলে পার্টনার ডায়াগনস্টিক ল্যাবে ওসিটি স্ক্যান, ফান্ডাস পরীক্ষা, প্রি-অপারেটিভ রক্ত পরীক্ষা ও চশমায় নিশ্চিত ছাড় পাওয়া যায়।",
      buttonText: "মেম্বারশিপ সুবিধা দেখুন",
      href: "/membership",
      variant: "link",
    },
  },
  orthopedic: {
    id: "orthopedic-price-guide",
    defaultDiscountText: "১০-৩০% মেম্বার ছাড়",
    columnHeaders: {
      item: "টেস্ট / প্রসিডিউরের নাম ও ধরন",
      regularPrice: "সাধারণ বাজারদর",
      benefit: "হেলথ ক্লাব সুবিধা",
      duration: "সময়কাল / সুবিধা",
    },
    conversionBanner: {
      text: "হেলথ ক্লাব মেম্বারশিপ থাকলে পার্টনার ডায়াগনস্টিক ল্যাবে ডিজিটাল এক্স-রে, ১.৫ টেসলা এমআরআই, বিএমডি বোন ডেনসিটি ও রক্তের ক্যালসিয়াম-ভিটামিন ডি টেস্টে নিশ্চিত ছাড় পাওয়া যায়।",
      buttonText: "মেম্বারশিপ গ্রহণ করুন",
      href: "/membership",
      variant: "link",
    },
  },
  ent: {
    id: "ent-price-guide",
    defaultDiscountText: "১০-৩০% মেম্বার ছাড়",
    columnHeaders: {
      item: "টেস্ট / প্রসিডিউরের নাম ও ধরন",
      regularPrice: "সাধারণ বাজারদর",
      benefit: "হেলথ ক্লাব সুবিধা",
      duration: "সময়কাল / সুবিধা",
    },
    conversionBanner: {
      text: "হেলথ ক্লাব মেম্বারশিপ থাকলে পার্টনার হাসপাতাল ও ডায়াগনস্টিক ল্যাবে পিউর টোন অডিওমেট্রি, পিএনএস এক্স-রে, সিটি স্ক্যান ও কানের মাইক্রোসার্জারিতে নিশ্চিত ছাড় পাওয়া যায়।",
      buttonText: "মেম্বারশিপ গ্রহণ করুন",
      href: "/membership",
      variant: "link",
    },
  },
  surgery: {
    id: "surgery-price-guide",
    defaultDiscountText: "১০-৩০% মেম্বার ছাড়",
    columnHeaders: {
      item: "অপারেশন / সার্জিক্যাল প্রসিডিউরের নাম",
      regularPrice: "সাধারণ বাজারদর",
      benefit: "হেলথ ক্লাব সুবিধা",
      duration: "হাসপাতাল অবস্থান ও সুবিধা",
    },
    conversionBanner: {
      text: "হেলথ ক্লাব মেম্বারশিপ থাকলে ফেনীর পার্টনার হাসপাতালে ল্যাপারোস্কোপিক গলব্লাডার অপারেশন, লেজার পাইলস সার্জারি, ওটি চার্জ এবং পোস্ট-অপারেটিভ কেবিনে ১০-৩০% নিশ্চিত ছাড় পাওয়া যায়।",
      buttonText: "মেম্বারশিপ গ্রহণ করুন",
      href: "/membership",
      variant: "link",
    },
  },
  neurology: {
    id: "neurology-price-guide",
    defaultDiscountText: "১০-৩০% মেম্বার ছাড়",
    columnHeaders: {
      item: "পরীক্ষা বা নিউরো প্রসিডিউরের নাম",
      regularPrice: "সাধারণ বাজারদর",
      benefit: "হেলথ ক্লাব সুবিধা",
      duration: "রিপোর্ট ও টেস্টের সময়",
    },
    conversionBanner: {
      text: "হেলথ ক্লাব মেম্বারশিপ থাকলে ফেনীর পার্টনার ডায়াগনস্টিক ও হাসপাতালে ব্রেন এমআরআই, জরুরি সিটি স্ক্যান, ডিজিটাল ইইজি, এনসিএস এবং স্ট্রোক আইসিইউ বেডে ১০-৩০% নিশ্চিত ক্যাশলেস ছাড় পাওয়া যায়।",
      buttonText: "মেম্বারশিপ গ্রহণ করুন",
      href: "/membership",
      variant: "link",
    },
  },
  diabetes: {
    id: "diabetes-price-guide",
    defaultDiscountText: "১০-৩০% মেম্বার ছাড়",
    columnHeaders: {
      item: "পরীক্ষা বা ল্যাব প্যাকেজের নাম",
      regularPrice: "সাধারণ বাজারদর",
      benefit: "হেলথ ক্লাব সুবিধা",
      duration: "রিপোর্ট ও টেস্টের সময়",
    },
    conversionBanner: {
      text: "হেলথ ক্লাব মেম্বারশিপ থাকলে ফেনীর শীর্ষ পার্টনার ডায়াগনস্টিক ল্যাবে HbA1c, থাইরয়েড প্রোফাইল, লিপিড প্যানেল, ইউরিন স্পট এসিআর এবং ডায়াবেটিক টেস্টে ১০-৩০% নিশ্চিত ক্যাশলেস ছাড় পাওয়া যায়।",
      buttonText: "মেম্বারশিপ গ্রহণ করুন",
      href: "/membership",
      variant: "link",
    },
  },
  psychiatry: {
    id: "psychiatry-price-guide",
    defaultDiscountText: "১০-৩০% মেম্বার ছাড়",
    columnHeaders: {
      item: "কনসালটেশন, থেরাপি বা টেস্টের নাম",
      regularPrice: "সাধারণ বাজারদর",
      benefit: "হেলথ ক্লাব সুবিধা",
      duration: "সেশন বা টেস্টের সময়",
    },
    conversionBanner: {
      text: "হেলথ ক্লাব মেম্বারশিপ থাকলে ফেনীর শীর্ষ পার্টনার ডায়াগনস্টিক ও কনসালটেশন সেন্টারে ভিডিও ইইজি, ব্রেন এমআরআই, থাইরয়েড/ভিটামিন টেস্ট, ডোপ টেস্ট ও সাইকোথেরাপিতে ১০-৩০% নিশ্চিত ছাড় পাওয়া যায়।",
      buttonText: "মেম্বারশিপ গ্রহণ করুন",
      href: "/membership",
      variant: "link",
    },
  },
  sadarHospital: {
    id: "sadar-hospital-price-guide",
    defaultDiscountText: "১০-৩০% মেম্বার ছাড়",
    columnHeaders: {
      item: "সরকারি সেবা বা ডায়াগনস্টিক পরীক্ষা",
      regularPrice: "সরকারি ইউজার ফি / বেসরকারি বাজারদর",
      benefit: "হেলথ ক্লাব সুবিধা",
      duration: "সময়সূচি বা ডেলিভারি",
    },
    conversionBanner: {
      text: "হাসপাতালে কোনো টেস্টের রিএজেন্ট শেষ থাকলে বা এমআরআই, সিটি স্ক্যান ও জরুরি পরীক্ষা বাইরে রেফার করলে হেলথ ক্লাব মেম্বার কার্ডে পার্টনার ডায়াগনস্টিকে ১০-৩০% নিশ্চিত ছাড় পাওয়া যায়।",
      buttonText: "মেম্বারশিপ গ্রহণ করুন",
      href: "/membership",
      variant: "link",
    },
  },
  diabeticHospital: {
    id: "diabetic-hospital-price-guide",
    defaultDiscountText: "১০-৩০% মেম্বার ছাড়",
    columnHeaders: {
      item: "হাসপাতাল সেবা বা ডায়াগনস্টিক পরীক্ষা",
      regularPrice: "সমিতি ইউজার ফি / বেসরকারি বাজারদর",
      benefit: "হেলথ ক্লাব সুবিধা",
      duration: "সময়সূচি বা ডেলিভারি",
    },
    conversionBanner: {
      text: "ডায়াবেটিক সমিতি হাসপাতালের বাইরে কার্ডিয়াক ইকো, ১.৫ টেসলা এমআরআই, ভাস্কুলার ডপলার বা উচ্চমানের হরমোন টেস্ট রেফার করা হলে হেলথ ক্লাব মেম্বার কার্ডে পার্টনার ডায়াগনস্টিকে ১০-৩০% নিশ্চিত ছাড় পাওয়া যায়।",
      buttonText: "মেম্বারশিপ গ্রহণ করুন",
      href: "/membership",
      variant: "link",
    },
  },
  upazila: {
    id: "upazila-price-guide",
    showBenefitColumn: false,
    defaultDiscountText: "১০-৩০% মেম্বার ছাড়",
    columnHeaders: {
      item: "উপজেলা স্বাস্থ্যসেবা বা ডায়াগনস্টিক পরীক্ষা",
      regularPrice: "সরকারি ইউজার ফি / বেসরকারি বাজারদর",
      duration: "সময়সূচি বা ডেলিভারি",
    },
    conversionBanner: {
      text: "উন্নত চিকিৎসার জন্য ফেনী সদরের পার্টনার হাসপাতাল ও ডায়াগনস্টিক সেন্টারে রেফারেল হলে প্যাথলজি, ডিজিটাল এক্স-রে, সিটি স্ক্যান ও কেবিনে হেলথ ক্লাব মেম্বার কার্ডে ১০-৩০% নিশ্চিত ছাড় উপভোগ করতে আজই মেম্বারশিপ নিন।",
      buttonText: "মেম্বারশিপ গ্রহণ করুন",
      href: "/membership",
      variant: "link",
    },
  },
  criticalCare: {
    id: "critical-care-price-guide",
    defaultDiscountText: "মেম্বার হলে ১০-৩০% ডিসকাউন্ট",
    subtitleOverride: "ফেনীর শীর্ষ বেসরকারি হাসপাতালে জেনারেল আইসিইউ, সিসিইউ, এনআইসিইউ ইনকিউবেটর, মেকানিক্যাল ভেন্টিলেটর ও লাইফ সাপোর্টের সাধারণ খরচ এবং হেলথ ক্লাব মেম্বারদের ১০-৩০% নিশ্চিত ছাড়।",
    columnHeaders: {
      item: "সেবা / বেড ও বিভাগ",
      regularPrice: "সাধারণ বাজারদর",
      benefit: "হেলথ ক্লাব মেম্বার সুবিধা",
      duration: "সময়কাল / ব্যাপ্তিকাল",
    },
    conversionBanner: {
      text: "হেলথ ক্লাব মেম্বার হলে ফেনীর পার্টনার হাসপাতালে ইনডোর বেড, ক্রিটিক্যাল মনিটরিং ও ডায়াগনস্টিক টেস্টে ১০-৩০% নিশ্চিত ডিসকাউন্ট পাবেন।",
      buttonText: "সদস্যপদ নিন",
      href: "/membership",
      variant: "link",
    },
  },
  strokeCardiac: {
    id: "stroke-cardiac-price-guide",
    defaultDiscountText: "মেম্বার হলে ১০-৩০% ডিসকাউন্ট",
    subtitleOverride: "ফেনীর শীর্ষ বেসরকারি হাসপাতাল ও আধুনিক ডায়াগনস্টিকে জরুরি ইসিজি, ট্রপোনিন আই, ব্রেন সিটি স্ক্যান, সিসিইউ বেড ও লাইফ সাপোর্ট অ্যাম্বুলেন্সের সাধারণ ফি এবং হেলথ ক্লাব মেম্বার ছাড়।",
    columnHeaders: {
      item: "জরুরি পরীক্ষা / সেবা ও বিভাগ",
      regularPrice: "সাধারণ বাজারদর",
      benefit: "হেলথ ক্লাব মেম্বার সুবিধা",
      duration: "রিপোর্ট সময় / ব্যাপ্তিকাল",
    },
    conversionBanner: {
      text: "হেলথ ক্লাব মেম্বার হলে ফেনীর পার্টনার হাসপাতাল ও ডায়াগনস্টিক সেন্টারে জরুরি টেস্ট, ইসিজি, সিটি স্ক্যান ও ইনডোর বেডে নিশ্চিত ১০-৩০% মেম্বার ছাড় পাবেন।",
      buttonText: "সদস্যপদ নিন",
      href: "/membership",
      variant: "link",
    },
  },
  homeCare: {
    id: "home-care-price-guide",
    defaultDiscountText: "মেম্বার হলে ১০-৩০% ডিসকাউন্ট",
    subtitleOverride: "ফেনীর শীর্ষ ডায়াগনস্টিক ল্যাব ও বেসরকারি হাসপাতালে হোম স্যাম্পল পিকআপ, মূত্রথলির ক্যাথেটার, আইভি স্যালাইন, ক্ষত ড্রেসিং ও নার্সিং কেয়ারের সাধারণ ফি এবং হেলথ ক্লাব মেম্বার ছাড়।",
    columnHeaders: {
      item: "হোম সার্ভিস / ক্লিনিক্যাল সেবা",
      regularPrice: "সাধারণ বাজারদর",
      benefit: "হেলথ ক্লাব মেম্বার সুবিধা",
      duration: "উপস্থিতি / সেবার সময়কাল",
    },
    conversionBanner: {
      text: "হেলথ ক্লাব মেম্বার হলে ফেনীর পার্টনার হাসপাতাল ও ডায়াগনস্টিক সেন্টারে হোম স্যাম্পল পিকআপ, প্যাথলজি টেস্ট ও অন-কল নার্সিং সেবায় নিশ্চিত ১০-৩০% মেম্বার ছাড় পাবেন।",
      buttonText: "সদস্যপদ নিন",
      href: "/membership",
      variant: "link",
    },
  },
  oxygen: {
    id: "oxygen-price-guide",
    defaultDiscountText: "মেম্বার হলে ১০-৩০% ডিসকাউন্ট",
    subtitleOverride: "ফেনীর শীর্ষ সরবরাহকারী ও বেসরকারি হাসপাতালে ১.৪m³ ও জাম্বো সিলিন্ডার গ্যাস রিফিল, হোম সেট ভাড়া, ৫-১০L কনসেনট্রেটর ও সিওপিডি বাইপ্যাপের সাধারণ ফি এবং হেলথ ক্লাব মেম্বার ছাড়।",
    columnHeaders: {
      item: "অক্সিজেন সেবা / যন্ত্রপাতি",
      regularPrice: "সাধারণ বাজারদর / জামানত",
      benefit: "হেলথ ক্লাব মেম্বার সুবিধা",
      duration: "ডেলিভারি / সময়কাল",
    },
    conversionBanner: {
      text: "হেলথ ক্লাব মেম্বার হলে ফেনীর পার্টনার হাসপাতাল ও চিকিৎসা কেন্দ্রে জরুরি অক্সিজেন সুবিধা, সিলিন্ডার ভাড়া, রিফিল, রেসপিরেটরি ল্যাব টেস্ট ও ভর্তিতে নিশ্চিত ১০-৩০% মেম্বার ছাড় পাবেন।",
      buttonText: "সদস্যপদ নিন",
      href: "/membership",
      variant: "link",
    },
  },
  dengueTyphoid: {
    id: "dengue-typhoid-price-guide",
    defaultDiscountText: "মেম্বার হলে ১০-৩০% ডিসকাউন্ট",
    subtitleOverride: "ফেনীর শীর্ষ ডায়াগনস্টিক ও বেসরকারি হাসপাতালে ডেঙ্গু এনএস১, সিবিসি প্লাটিলেট কাউন্ট, টাইফয়েড রক্ত পরীক্ষা, কালচার ও ইনডোর ওয়ার্ড বেডের সাধারণ ফি এবং হেলথ ক্লাব মেম্বার ছাড়।",
    columnHeaders: {
      item: "টেস্ট / ইনডোর ভর্তি সেবা",
      regularPrice: "সাধারণ বাজারদর ফি",
      benefit: "হেলথ ক্লাব মেম্বার সুবিধা",
      duration: "রিপোর্ট ডেলিভারি / সময়কাল",
    },
    conversionBanner: {
      text: "হেলথ ক্লাব মেম্বার হলে ফেনীর পার্টনার হাসপাতাল ও ডায়াগনস্টিক সেন্টারে ডেঙ্গু এনএস১, সিবিসি প্লাটিলেট কাউন্ট, ব্লাড কালচার ও হাসপাতালে ভর্তিতে নিশ্চিত ১০-৩০% মেম্বার ছাড় পাবেন।",
      buttonText: "সদস্যপদ নিন",
      href: "/membership",
      variant: "link",
    },
  },
  pharmacy: {
    id: "pharmacy-price-guide",
    defaultDiscountText: "১০-৩০% মেম্বার ছাড়",
    columnHeaders: {
      item: "ওষুধ / জরুরি সামগ্রী / হোম ডেলিভারি",
      regularPrice: "সাধারণ বাজারদর / নির্ধারিত ফি",
      benefit: "হেলথ ক্লাব সুবিধা",
      duration: "প্রাপ্যতা বা সময়সীমা",
    },
    conversionBanner: {
      text: "হেলথ ক্লাবের ডিজিটাল মেম্বার কার্ড ব্যবহার করে ফেনী সদরের অফিসিয়াল পার্টনার ফার্মেসি কাউন্টারে প্রেসক্রিপশন ওষুধ, ইনসুলিন ও ডায়াবেটিক ডিভাইসে নিশ্চিত ১০-৩০% মেম্বার ছাড় উপভোগ করুন।",
      buttonText: "মেম্বারশিপ গ্রহণ করুন",
      href: "/membership",
      variant: "link",
    },
  },
  blood: {
    id: "blood-price-guide",
    defaultDiscountText: "১০-৩০% মেম্বার ছাড়",
    notice: {
      variant: "amber",
      title: "জরুরি দ্রষ্টব্য:",
      text: "রক্ত কেনাবেচা আইনত সম্পূর্ণ নিষিদ্ধ ও অবৈধ; স্বেচ্ছাসেবী রক্তদাতার রক্ত সম্পূর্ণ বিনামূল্যে পাওয়া যায়। নিচের তালিকাটি কেবলমাত্র হাসপাতাল ও ডায়াগনস্টিক ল্যাবরেটরিতে রক্ত পরিসঞ্চালনের পূর্ববর্তী জরুরি ল্যাব পরীক্ষা (স্ক্রিনিং, ক্রস-ম্যাচিং, সিবিসি ও ব্লাড ব্যাগ)-এর নির্ধারিত ফি, যেগুলোতে হেলথ ক্লাব মেম্বাররা পার্টনার ল্যাবে ১০-৩০% ছাড় পান।",
    },
    columnHeaders: {
      item: "পরীক্ষা / রক্ত পরিসঞ্চালন সামগ্রী",
      regularPrice: "সাধারণ বাজারদর / নির্ধারিত ফি",
      benefit: "হেলথ ক্লাব সুবিধা",
      duration: "ফলাফল বা সময়সীমা",
    },
    conversionBanner: {
      text: "হেলথ ক্লাবের ডিজিটাল মেম্বার কার্ড প্রদর্শন করে ফেনীর পার্টনার ডায়াগনস্টিক ল্যাবগুলোতে রক্ত পরিসঞ্চালন স্ক্রিনিং, সিবিসি ও ক্রস-ম্যাচিং টেস্টে নিশ্চিত ১০-৩০% মেম্বার ছাড় উপভোগ করুন।",
      buttonText: "মেম্বারশিপ গ্রহণ করুন",
      href: "/membership",
      variant: "link",
    },
  },
  ambulance: {
    id: "ambulance-price-guide",
    defaultDiscountText: "প্রমিত পাবলিক ভাড়া",
    notice: {
      variant: "sky",
      title: "জরুরি দ্রষ্টব্য:",
      text: "জ্বালানি তেলের দাম, মধ্যরাতের সময় এবং রোগীর শারীরিক অবস্থার ওপর ভিত্তি করে অ্যাম্বুলেন্স ভাড়ায় সামান্য তারতম্য হতে পারে। ফেনীর অ্যাম্বুলেন্স ও অক্সিজেন সার্ভিসগুলো সবার জন্য উন্মুক্ত একটি জরুরি পাবলিক ডিরেক্টরি হিসেবে পরিচালিত হয়, যেখানে চালকের সাথে সরাসরি সাধারণ প্রমিত বাজারদরে সেবা নেওয়া যায়।",
    },
    columnHeaders: {
      item: "রুট / জরুরি পরিবহন ও অক্সিজেন সেবা",
      regularPrice: "সাধারণ প্রমিত বাজারদর / ভাড়া",
      benefit: "ভাড়ার ধরন",
      duration: "আনুমানিক সময় / রুট",
    },
    conversionBanner: {
      text: "হেলথ ক্লাব ফেনী জেলা জুড়ে নাগরিকদের জরুরি মুহূর্তে দ্রুত সহায়তার জন্য ভেরিফায়েড অ্যাম্বুলেন্স, আইসিইউ লাইফ সাপোর্ট ও অক্সিজেন সরবরাহকারীদের একটি উন্মুক্ত ২৪/৭ পাবলিক ডিরেক্টরি প্রকাশ করে (সরাসরি চালকের সাথে কথা বলে দালালমুক্ত সেবা নিশ্চিত করুন)।",
      buttonText: "জরুরি ডিরেক্টরি দেখুন",
      href: "/emergency/ambulances",
      variant: "link",
    },
  },
};
