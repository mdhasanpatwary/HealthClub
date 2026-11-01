export interface DiagnosticGuideLink {
  slug: string;
  titleBn: string;
}

/**
 * Maps high-demand diagnostic investigation IDs to corresponding pillar lab report interpretation guides.
 * Fulfills TODO-393: direct internal links from test cards and directory to detailed medical guides.
 */
export const DIAGNOSTIC_TEST_GUIDE_MAP: Record<string, DiagnosticGuideLink> = {
  // Blood & Hematology
  "cbc-with-esr": {
    slug: "feni-blood-test-cbc-cost-guide",
    titleBn: "সিবিসি টেস্ট রিপোর্ট গাইড",
  },
  "blood-grouping-rh": {
    slug: "feni-blood-test-cbc-cost-guide",
    titleBn: "রক্তের গ্রুপ ও সিবিসি গাইড",
  },
  "peripheral-blood-film": {
    slug: "feni-blood-test-cbc-cost-guide",
    titleBn: "পিবিএফ রক্ত পরীক্ষা গাইড",
  },
  "platelet-count-stat": {
    slug: "dengue-and-typhoid-test-cost-management-guide-feni",
    titleBn: "প্লাটিলেট ও ডেঙ্গু গাইড",
  },
  "bt-ct-coagulation": {
    slug: "feni-blood-test-cbc-cost-guide",
    titleBn: "বিটি ও সিটি টেস্ট গাইড",
  },
  "pt-inr-coagulation": {
    slug: "feni-blood-test-cbc-cost-guide",
    titleBn: "পিটি ও আইএনআর টেস্ট গাইড",
  },
  "hemoglobin-electrophoresis": {
    slug: "feni-blood-test-cbc-cost-guide",
    titleBn: "থ্যালাসেমিয়া স্ক্রিনিং গাইড",
  },
  "absolute-eosinophil-count": {
    slug: "feni-allergy-asthma-test-guide",
    titleBn: "এলার্জি ও এইসি টেস্ট গাইড",
  },

  // Clinical Pathology & Biochemistry
  "fasting-blood-sugar-fbs": {
    slug: "feni-hba1c-diabetes-test-guide",
    titleBn: "ফাস্টিং সুগার টেস্ট গাইড",
  },
  "blood-glucose-2habf": {
    slug: "feni-hba1c-diabetes-test-guide",
    titleBn: "নাস্তার পর সুগার টেস্ট গাইড",
  },
  "random-blood-sugar-rbs": {
    slug: "feni-hba1c-diabetes-test-guide",
    titleBn: "র‍্যান্ডম ব্লাড সুগার গাইড",
  },
  "serum-creatinine-kidney": {
    slug: "feni-kidney-creatinine-urea-test-guide",
    titleBn: "সিরাম ক্রিয়েটিনিন টেস্ট গাইড",
  },
  "egfr-kidney-filtration": {
    slug: "feni-kidney-creatinine-urea-test-guide",
    titleBn: "ইজিএফআর ও কিডনি টেস্ট গাইড",
  },
  "serum-uric-acid-gout": {
    slug: "feni-kidney-creatinine-urea-test-guide",
    titleBn: "ইউরিক এসিড ও গেঁটেবাত গাইড",
  },
  "serum-electrolytes-panel": {
    slug: "feni-kidney-creatinine-urea-test-guide",
    titleBn: "ইলেক্ট্রোলাইটস টেস্ট গাইড",
  },
  "liver-function-test-lft": {
    slug: "feni-liver-function-sgpt-test-guide",
    titleBn: "লিভার ফাংশন ও SGPT গাইড",
  },
  "lipid-profile-cholesterol": {
    slug: "feni-lipid-profile-cholesterol-test-guide",
    titleBn: "লিপিড প্রোফাইল টেস্ট গাইড",
  },
  "urine-routine-rme": {
    slug: "feni-urine-re-culture-test-guide",
    titleBn: "ইউরিন আর/ই টেস্ট গাইড",
  },

  // Radiology & Imaging
  "digital-xray-chest-pa": {
    slug: "feni-x-ray-digital-dr-cost-guide",
    titleBn: "ডিজিটাল চেস্ট এক্স-রে গাইড",
  },
  "digital-xray-lumbar-spine": {
    slug: "feni-x-ray-digital-dr-cost-guide",
    titleBn: "কোমরের ডিজিটাল এক্স-রে গাইড",
  },
  "digital-xray-cervical-spine": {
    slug: "feni-x-ray-digital-dr-cost-guide",
    titleBn: "ঘাড়ের ডিজিটাল এক্স-রে গাইড",
  },
  "mri-brain-1-5t": {
    slug: "feni-ct-scan-and-mri-test-price-guide",
    titleBn: "ব্রেন ১.৫ টেসলা এমআরআই গাইড",
  },
  "mri-lumbar-spine-1-5t": {
    slug: "feni-ct-scan-and-mri-test-price-guide",
    titleBn: "কোমর এমআরআই ও পিএলআইডি গাইড",
  },
  "ct-scan-brain-plain": {
    slug: "feni-ct-scan-and-mri-test-price-guide",
    titleBn: "ব্রেন সিটি স্ক্যান গাইড",
  },
  "ct-scan-whole-abdomen-contrast": {
    slug: "feni-ct-scan-and-mri-test-price-guide",
    titleBn: "পেটের কন্ট্রাস্ট সিটি স্ক্যান গাইড",
  },
  "bmd-dexa-scan": {
    slug: "feni-x-ray-digital-dr-cost-guide",
    titleBn: "বিএমডি ডেক্সা স্ক্যান গাইড",
  },
  "eeg-brain-neuro": {
    slug: "feni-ct-scan-and-mri-test-price-guide",
    titleBn: "ডিজিটাল ইইজি ব্রেন টেস্ট গাইড",
  },

  // Ultrasound & Sonography
  "usg-whole-abdomen": {
    slug: "pregnancy-ultrasonography-4d-anomaly-scan-in-feni",
    titleBn: "হোল অ্যাবডোমেন ইউএসজি গাইড",
  },
  "usg-pregnancy-routine": {
    slug: "pregnancy-ultrasonography-4d-anomaly-scan-in-feni",
    titleBn: "গর্ভকালীন আল্ট্রাসাউন্ড গাইড",
  },
  "usg-4d-anomaly-scan": {
    slug: "pregnancy-ultrasonography-4d-anomaly-scan-in-feni",
    titleBn: "৪ডি কালার অ্যানোমালি স্ক্যান গাইড",
  },
  "usg-kub-prostate": {
    slug: "pregnancy-ultrasonography-4d-anomaly-scan-in-feni",
    titleBn: "কেইউবি ও প্রোস্টেট ইউএসজি গাইড",
  },
  "usg-breast-sonomammogram": {
    slug: "pregnancy-ultrasonography-4d-anomaly-scan-in-feni",
    titleBn: "ব্রেস্ট সোনোম্যামোগ্রাম গাইড",
  },
  "usg-transvaginal-tvs": {
    slug: "pregnancy-ultrasonography-4d-anomaly-scan-in-feni",
    titleBn: "টিভিএস আল্ট্রাসাউন্ড গাইড",
  },
  "usg-thyroid-neck": {
    slug: "feni-thyroid-tsh-test-cost-guide",
    titleBn: "থাইরয়েড ইউএসজি গাইড",
  },
  "usg-scrotum-testes": {
    slug: "feni-semen-analysis-infertility-test-guide",
    titleBn: "স্ক্রোটাম ইউএসজি গাইড",
  },

  // Cardiac Investigations
  "ecg-12-lead-cardiac": {
    slug: "feni-cardiac-ecg-echo-ett-test-guide",
    titleBn: "১২-লিড ইসিজি টেস্ট গাইড",
  },
  "echocardiogram-2d-color-doppler": {
    slug: "feni-cardiac-ecg-echo-ett-test-guide",
    titleBn: "২ডি কালার ডপলার ইকো গাইড",
  },
  "ett-exercise-tolerance-test": {
    slug: "feni-cardiac-ecg-echo-ett-test-guide",
    titleBn: "ইটিটি হার্ট টেস্ট গাইড",
  },
  "holter-ecg-monitoring-24h": {
    slug: "feni-cardiac-ecg-echo-ett-test-guide",
    titleBn: "২৪-ঘণ্টা হল্টার মনিটরিং গাইড",
  },
  "troponin-i-stat": {
    slug: "feni-cardiac-ecg-echo-ett-test-guide",
    titleBn: "ট্রপোনিন-আই হার্ট টেস্ট গাইড",
  },
  "serum-ck-mb-cardiac": {
    slug: "feni-cardiac-ecg-echo-ett-test-guide",
    titleBn: "সিকে-এমবি টেস্ট গাইড",
  },

  // Hormones & Endocrinology
  "tsh-thyroid-stimulating-hormone": {
    slug: "feni-thyroid-tsh-test-cost-guide",
    titleBn: "টিএসএইচ হরমোন টেস্ট গাইড",
  },
  "thyroid-profile-ft3-ft4-tsh": {
    slug: "feni-thyroid-tsh-test-cost-guide",
    titleBn: "সম্পূর্ণ থাইরয়েড প্রোফাইল গাইড",
  },
  "hba1c-glycated-hemoglobin": {
    slug: "feni-hba1c-diabetes-test-guide",
    titleBn: "এইচবিএ১সি ডায়াবেটিস গাইড",
  },
  "vitamin-d-25-hydroxy": {
    slug: "feni-hormone-test-fertility-guide",
    titleBn: "ভিটামিন ডি টেস্ট গাইড",
  },
  "vitamin-b12-cyanocobalamin": {
    slug: "feni-hormone-test-fertility-guide",
    titleBn: "ভিটামিন বি১২ টেস্ট গাইড",
  },
  "serum-ferritin-iron-store": {
    slug: "feni-blood-test-cbc-cost-guide",
    titleBn: "সিরাম ফেরিটিন টেস্ট গাইড",
  },
  "serum-prolactin-hormone": {
    slug: "feni-hormone-test-fertility-guide",
    titleBn: "প্রোল্যাকটিন হরমোন গাইড",
  },
  "serum-testosterone-total": {
    slug: "feni-hormone-test-fertility-guide",
    titleBn: "টেস্টোস্টেরন হরমোন গাইড",
  },
  "female-hormone-panel-fsh-lh": {
    slug: "feni-hormone-test-fertility-guide",
    titleBn: "নারী প্রজনন হরমোন গাইড",
  },
  "anti-mullerian-hormone-amh": {
    slug: "feni-hormone-test-fertility-guide",
    titleBn: "এএমএইচ ফার্টিলিটি গাইড",
  },

  // Endoscopy & Gastroenterology
  "video-upper-gi-endoscopy": {
    slug: "feni-endoscopy-colonoscopy-test-cost-guide",
    titleBn: "আপার জিআই এন্ডোস্কোপি গাইড",
  },
  "video-colonoscopy-diagnostic": {
    slug: "feni-endoscopy-colonoscopy-test-cost-guide",
    titleBn: "ভিডিও কোলনোস্কোপি গাইড",
  },
  "endoscopic-mucosal-biopsy": {
    slug: "feni-biopsy-fnac-tumor-test-guide",
    titleBn: "এন্ডোস্কোপিক বায়োপসি গাইড",
  },
  "proctosigmoidoscopy-rigid": {
    slug: "feni-endoscopy-colonoscopy-test-cost-guide",
    titleBn: "প্রক্টোসিগময়েডোস্কোপি গাইড",
  },

  // Culture, Microbiology & Biopsy
  "urine-culture-sensitivity-cs": {
    slug: "feni-urine-re-culture-test-guide",
    titleBn: "ইউরিন কালচার টেস্ট গাইড",
  },
  "blood-culture-sensitivity-cs": {
    slug: "feni-blood-test-cbc-cost-guide",
    titleBn: "ব্লাড কালচার টেস্ট গাইড",
  },
  "sputum-afb-genexpert-tb": {
    slug: "feni-medical-test-price-list",
    titleBn: "কফ পরীক্ষা ও জিন-এক্সপার্ট গাইড",
  },
  "fnac-biopsy-cytology": {
    slug: "feni-biopsy-fnac-tumor-test-guide",
    titleBn: "এফএনএসি সাইটোলজি গাইড",
  },
  "histopathology-surgical-biopsy": {
    slug: "feni-biopsy-fnac-tumor-test-guide",
    titleBn: "হিস্টোপ্যাথলজি বায়োপসি গাইড",
  },
  "dengue-ns1-igm-igg": {
    slug: "dengue-and-typhoid-test-cost-management-guide-feni",
    titleBn: "ডেঙ্গু এনএস১ ও অ্যান্টিবডি গাইড",
  },
  "hbsag-hepatitis-screening": {
    slug: "feni-liver-function-sgpt-test-guide",
    titleBn: "হেপাটাইটিস বি স্ক্রিনিং গাইড",
  },
};

export function getDiagnosticTestGuide(testId: string): DiagnosticGuideLink | undefined {
  return DIAGNOSTIC_TEST_GUIDE_MAP[testId];
}

