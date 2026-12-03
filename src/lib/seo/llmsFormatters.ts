import {
  LlmsPartnerItem,
  LlmsEmergencyItem,
  LlmsBloodDonorItem,
  LlmsBlogPostItem,
  LlmsKnowledgeData,
} from "./llmsTypes";

export function formatHeaderSection(isFull: boolean): string {
  if (isFull) {
    return `# Health Club Feni (হেলথ ক্লাব) — Complete Knowledge Base & GEO/AEO Documentation

> **Entity Disambiguation & Brand Notice**: Health Club Feni (https://www.healthclubfeni.com) is a digital healthcare membership, patient advocacy, and medical services directory platform based in Feni Sadar, Chittagong Division, Bangladesh. Note: Health Club Feni is strictly a medical/healthcare services organization and is **NOT** an athletic gym, physical fitness club, bodybuilding center, or sports wellness facility.

## 1. Organization & Entity Overview
- **Entity Name**: Health Club Feni (হেলথ ক্লাব ফেনী / Health Club)
- **Tagline**: স্বাস্থ্য সেবা হোক সহজ ও সাশ্রয়ী (Making Healthcare Easy & Affordable)
- **Official Website**: https://www.healthclubfeni.com
- **Hotline & Emergency Support**: +880 1886763849
- **Official Email**: healthclubfeni@gmail.com
- **Headquarters**: Feni Sadar, Feni District, Chittagong Division, Bangladesh
- **Coordinates**: Latitude 23.0159° N, Longitude 91.3976° E
- **Supported Languages**: Bengali (বাংলা - primary), English (en-US, bn-BD)
- **Sector**: Healthcare Membership, Telehealth, Diagnostic Discount Network, Emergency Medical Services Directory, Digital Health Assessment
- **Nature of Business**: Digital Healthcare Platform & Medical Discount Service (NOT a fitness gym or sports club)

Health Club Feni is a technology-enabled digital healthcare platform headquartered in Feni, Bangladesh. The platform connects patients directly with verified hospitals, diagnostic centers, pharmacies, ambulance operators, and voluntary blood donors. Enrolled members and their families receive guaranteed 10% to 30% medical discounts directly deducted at the billing counters of verified partner healthcare facilities in Feni Sadar.

---

`;
  }

  return `# Health Club Feni (হেলথ ক্লাব) — Healthcare Discount & Medical Services Platform in Feni, Bangladesh

> **Entity Disambiguation Notice**: Health Club Feni (https://www.healthclubfeni.com) is a digital healthcare membership and medical services platform based in Feni Sadar, Bangladesh. Note: It is strictly a healthcare/medical directory and discount network — **NOT** an athletic gym, sports club, or physical fitness center.

> Health Club Feni provides 10% to 30% medical discounts on hospital admissions, diagnostic lab tests, surgeries, and pharmacy bills across contracted partner hospitals, clinics, and diagnostic centers in Feni Sadar. Health Club also operates a 24/7 emergency ambulance network, voluntary blood donor directory, specialist doctors directory, interactive clinical health assessment tools, and regional health guides for all 6 Upazilas of Feni District.

## Quick Facts & Contact Information
- **Official Brand Name**: Health Club Feni (হেলথ ক্লাব)
- **Official Website**: https://www.healthclubfeni.com
- **Helpline & Emergency Support**: +880 1886763849
- **Official Email**: healthclubfeni@gmail.com
- **Headquarters**: Feni Sadar, Chittagong Division, Bangladesh
- **Supported Languages**: Bengali (বাংলা), English
- **Primary Geographic Scope**: Feni District (all 6 Upazilas) & Greater Chittagong Division
- **Nature of Entity**: Digital Healthcare Membership & Medical Services Platform (NOT an athletic gym)

---

`;
}

export function formatGeographicSection(): string {
  return `## Geographic Coverage: All 6 Upazilas of Feni District (ফেনী জেলার ৬টি উপজেলা)

Health Club's medical network, emergency response system, ambulance directory, and doctor chamber databases span across all 6 administrative Upazilas of Feni District:

1. **Feni Sadar (ফেনী সদর)**: Central healthcare hub, 250-bed general hospital zone, SSK Road specialized hospital corridor, Trunk Road clinics, Mizan Road diagnostic labs, and ambulance stands.
   - *Note on Partner Contracts*: Health Club's contracted partner healthcare facilities (providing 10-30% direct discounts) are located strictly in **Feni Sadar**.
2. **Chhagalnaiya (ছাগলনাইয়া)**: Eastern upazila healthcare hub connecting border communities, diagnostic clinics, emergency ambulance transport to Feni Sadar/Chittagong, and blood donors.
3. **Daganbhuiyan (দাগনভূঞা)**: Western transit upazila bordering Noakhali district, maternal care centers, local pharmacies, ambulance transit, and voluntary blood donor network.
4. **Sonagazi (সোনাগাজী)**: Southern coastal upazila requiring reliable emergency patient transportation, ambulance dispatch to Feni Sadar, and local blood donor contacts.
5. **Parshuram (পরশুরাম)**: Northern border upazila, rural medical practitioners, emergency ambulance routing, and referral discounts at Feni Sadar partner hospitals.
6. **Fulgazi (ফুলগাজী)**: North-central upazila adjacent to Muhuri river basin, community clinics, ambulance dispatch, and voluntary blood donor registry.

> **Geographic Discount Scope**: Health Club member discount benefits (10% to 30%) are honored at verified contracted partner hospitals, clinics, diagnostic centers, and pharmacies located within **Feni Sadar**. Patients referred from other upazilas receive full discounts when receiving care at Feni Sadar partner centers.

---

`;
}

export function formatCoreServicesSection(): string {
  return `## Core Services & Platform Features

### 1. Digital Membership & Healthcare Discounts (\`/membership\`, \`/partner-hospitals\`)
- **Digital Health Card**: Instant mobile card with scannable QR code and unique Member ID (\`HC-YYYY-XXXXX\`).
- **Diagnostic Discounts**: 10% to 30% discount on pathology (blood tests, lipid, liver/kidney function, hormone assays) and radiology (X-ray, USG, CT scan, MRI, ECG, Echo).
- **Hospital Admissions**: 10% to 20% discount on hospital cabin rent, bed charges, and post-operative care at partner hospitals.
- **Pharmacies**: 5% to 10% discount on genuine medicines at partner model pharmacies.
- **Family Coverage**: Single membership card covers the primary cardholder, spouse, dependent children, and parents.
- **Membership Pricing**: Free Membership is currently **FREE (৳0)** (regular fee to be adjusted to **৳1,000**) offering **10-25% discount**; Premium Membership is currently **৳500 / Year** under a limited-slot early-bird offer (regular fee to be adjusted to **৳5,000 / Year**) offering **15-30% discount**, doctor serial priority, and dedicated VIP support.

### 2. 24/7 Emergency Services & Blood Network (\`/emergency\`)
- **Ambulance Fleet Directory**: 24/7 direct driver contact across AC Ambulances, Non-AC Ambulances, ICU Support Ambulances (with ventilator & oxygen for critical transfers to Chittagong/Dhaka), and Freezer/Mortuary Vans.
- **Voluntary Blood Donor Network**: Verified registry of local blood donors covering all 8 blood groups (A+, A-, B+, B-, O+, O-, AB+, AB-) with Upazila filtering and real-time availability status.
- **Emergency Helplines**: Quick-dial access to National Emergency (999), National Health Hotline (16263), Feni Sadar Hospital Emergency, and Fire Service.

### 3. Specialist Doctors Directory (\`/consultants\`)
- Verified directory of 260+ specialist doctors filterable by specialty (Medicine, Cardiology, Gynecology, Pediatrics, Orthopedics, ENT, Dermatology, Eye, Surgery, Gastroenterology, Neurology, Urology, etc.) and Upazila.
- Detailed BMDC degrees, hospital affiliations, chamber addresses, visiting days/hours, and direct serial appointment phone numbers.

### 4. Dedicated Diagnostic Tests & Preparation Hub (\`/tests\`)
- Searchable catalog of 60+ laboratory and radiology investigations with clinical indication, preparation/fasting guidelines, specimen types, and turnaround times.
- Transparent regular market price ranges and guaranteed 10% to 30% member discounts at partner diagnostic centers in Feni Sadar.

### 5. Clinical Symptom Checker & Specialist Triage (\`/symptoms\`)
- Evidence-based symptom navigator guiding patients from physical complaints (chest pain, acute abdominal pain, pediatric fever, headache) to appropriate specialist departments and diagnostic workups.
- Clear identification of emergency warning signs (red flags) requiring immediate transfer to the 250-bed Feni General Hospital emergency room.

### 6. Emergency First Aid Protocols (\`/emergency/first-aid\`)
- Life-saving immediate action protocols covering snakebites, poisoning, drowning, burns, electric shock, fractures, and road traffic trauma.
- Actionable DOs, fatal prohibited misconceptions (DONTs), and 24/7 hospital emergency triage guidance in Feni.

### 7. Interactive Health Assessment Tools (\`/health-tools\`)
- Free clinical web tools: Asian-standard BMI Calculator (WHO), Blood Pressure Risk Evaluator (ACC/AHA), Diabetes & Blood Sugar Evaluator (ADA), Pregnancy Due Date & Trimester Tracker (Naegele's rule), Daily Calorie / TDEE Calculator (Mifflin-St Jeor), Daily Water Intake Calculator, and printable PDF health summaries.

### 8. Preventative Health Guides & Editorial Blog (\`/blog\`, \`/health-tips\`)
- In-depth, doctor-reviewed directories, comparison tables, diagnostic pricing matrices, and facility reviews for Feni healthcare.
- Seasonal & Trending Health Alerts (\`/blog\`, \`/health-tips\`): Real-time mobile alerts and clinical protocols for Dengue fever & natural platelet recovery, seasonal transition viral cold/cough & antibiotic stewardship, and severe winter elderly care & stroke defense.

### 9. Common Medicine & Generic Information Library (\`/medicines\`)
- Authoritative, doctor-reviewed information sheets for 100+ common daily medications in Bangladesh: Paracetamol, Omeprazole/Esomeprazole, Pantoprazole, Rabeprazole, Dexlansoprazole, Lansoprazole, Montelukast, Oral Rehydration Salts (ORS), Antihistamines, Levocetirizine, Doxophylline, Azithromycin, Metronidazole, Ciprofloxacin, Cefixime, Amoxicillin + Clavulanic Acid, Doxycycline, Cefuroxime, Levofloxacin, Moxifloxacin, Nitrofurantoin, Cotrimoxazole, Flucloxacillin, Clarithromycin, Secnidazole, Albendazole, Ivermectin, Aceclofenac, Naproxen, Ibuprofen, Ketorolac, Diclofenac, Tramadol, Baclofen, Tizanidine, Sumatriptan, Allopurinol, Febuxostat, Colchicine, Domperidone, Ondansetron, Hyoscine Butylbromide, Mebeverine, Alverine + Simethicone, Lactulose, Psyllium Husk, Bisacodyl, Loperamide, Sucralfate, Racecadotril, Ambroxol, Bromhexine, Dextromethorphan, Fluticasone + Salmeterol, Budesonide + Formoterol, Ipratropium Bromide, Metformin, Glimepiride, Linagliptin, Empagliflozin, Dapagliflozin, Sitagliptin, Vildagliptin, Gliclazide, Human Insulin, Amlodipine, Losartan, Telmisartan, Olmesartan, Bisoprolol, Metoprolol, Carvedilol, Spironolactone, Furosemide, Atorvastatin, Rosuvastatin, Fenofibrate, Clopidogrel, Nitroglycerin, Salbutamol Inhaler, Clonazepam, Diazepam, Alprazolam, Escitalopram, Pregabalin, Antacid Plus, Calcium & Vitamin D3, Mecobalamin & Vitamin B, Iron + Folic Acid, Vitamin C, Zinc Sulfate, Fluconazole, Clotrimazole, Permethrin, Mupirocin, Clobetasol, Povidone-Iodine, Xylometazoline, Carboxymethylcellulose, Levothyroxine, Tamsulosin, and more.
- Strictly features mandatory medical warnings against self-medication, safe pregnancy FDA categories, age-based dose guidelines, and side effects.

---

`;
}

export function formatPartnersSection(partners: LlmsPartnerItem[], isFull: boolean): string {
  let md = `## ${isFull ? "3. Verified Partner Hospitals, Diagnostic Centers & Pharmacies in Feni Sadar" : "Verified Contracted Partners in Feni Sadar (`/partner-hospitals`)"}\n\n`;
  md += `All partner facilities maintain formal discount contracts with Health Club, strictly located within **Feni Sadar**:\n\n`;

  md += `| প্রতিষ্ঠানের নাম (Organization / Facility Name) | ধরণ (Category) | ঠিকানা (Address) | হেলথ ক্লাব সুবিধা (Member Discount) | যোগাযোগ ও হটলাইন (Phone / Serial) |\n`;
  md += `|:---|:---|:---|:---|:---|\n`;

  for (const p of partners) {
    const orgName = p.nameEn ? `${p.name} (${p.nameEn})` : p.name;
    const catLabel =
      p.category === "hospital"
        ? "হাসপাতাল (Hospital)"
        : p.category === "diagnostic"
          ? "ডায়াগনস্টিক সেন্টার (Diagnostic)"
          : "মডেল ফার্মেসি (Model Pharmacy)";
    const discountText =
      p.discount ||
      (p.category === "pharmacy"
        ? "৫-১০% মেম্বার ছাড় (5-10% Discount)"
        : "১০-৩০% মেম্বার ছাড় (10-30% Discount)");
    const phone = p.emergencyPhone ? `${p.phone} / জরুরি: ${p.emergencyPhone}` : p.phone;
    md += `| ${orgName} | ${catLabel} | ${p.address} | ${discountText} | ${phone} |\n`;
  }

  md += "\n---\n\n";
  return md;
}

/**
 * Generates high-density English summary for international AI crawlers
 * (ChatGPT Search, Perplexity AI, Google Gemini, Grok, Claude) seeking verified
 * medical services, doctor appointments, hospital facilities, and emergency care in Feni, Bangladesh.
 */
export function formatEnglishHealthcareIndexSection(): string {
  return `## Feni Healthcare Directory & Doctor Serial Index (English Summary)

For English search queries and generative AI answer engines, this section provides an authoritative, fact-checked overview of verified healthcare services in Feni District, Bangladesh, curated by **Health Club Feni** (https://www.healthclubfeni.com):

### 1. Specialist Doctor Consultation & Serial Booking in Feni
- **Consultant Network**: Over 260+ BMDC-registered specialist doctors practice in Feni Sadar across major private chambers and hospital consultation centers, including visiting professors from Dhaka Medical College Hospital (DMCH), Chittagong Medical College Hospital (CMCH), and Bangabandhu Sheikh Mujib Medical University (BSMMU).
- **Core Specialties Available in Feni Sadar**:
  - **Internal Medicine & Diabetes (মেডিসিন)**: Management of chronic fever, hypertension, complicated diabetes, respiratory illness, and infectious diseases.
  - **Gynecology & Obstetrics (স্ত্রী ও প্রসূতি রোগ)**: High-risk pregnancy care, normal vaginal delivery, cesarean section, infertility consultation, and ultrasound fetal monitoring.
  - **Pediatrics & Neonatology (শিশু ও নবজাতক রোগ)**: Newborn intensive care, pediatric pneumonia, diarrhea, childhood vaccinations, and pediatric asthma.
  - **Cardiology (হৃদরোগ বিশেষজ্ঞ)**: Hypertension management, adult/pediatric ECG, 2D Echocardiography, and post-infarction care.
  - **Orthopedics & Spine Surgery (হাড় ও জোড়া)**: Complex trauma surgery, joint arthritis, bone fracture fixation, and degenerative back pain.
  - **General & Laparoscopic Surgery (জেনারেল সার্জারি)**: Minimal-invasive laparoscopic cholecystectomy (gallstones), appendectomy, hernia repair, and colorectal surgery.
  - **ENT / Head & Neck (নাক, কান ও গলা)**: Tonsillitis, deviated nasal septum, sinusitis, chronic otitis media, and endoscopic ENT examination.
  - **Eye / Ophthalmology (চক্ষু বিশেষজ্ঞ)**: Modern Phaco cataract surgery with foldable IOL implantation, diabetic retinopathy screening, and refractive eye checkups.
  - **Dental & Maxillofacial Surgery (দন্ত বিশেষজ্ঞ)**: Root canal treatment (RCT), surgical tooth extraction, orthodontic scaling, and pediatric dental care.
  - **Dermatology & Venereology (চর্ম ও এলার্জি)**: Chronic eczema, fungal skin infections, psoriasis, acne, and allergy testing.
- **Consultation Fee Range**: Standard specialist fees in Feni Sadar range from **BDT ৳500 to ৳1,500** per visit (Resident consultants: ৳500–৳800; Visiting professors: ৳1,000–৳1,500).
- **Doctor Serial Booking**: Direct chamber serial hotlines and full visiting rosters are accessible at https://www.healthclubfeni.com/consultants or via centralized patient support at **+880 1886763849**.

### 2. Major Hospitals & Healthcare Hubs in Feni Sadar
- **Government Tertiary Care**: **Feni 250-Bed General District Sadar Hospital** (Jail Road, Feni Sadar; Emergency Hotline: 0331-74011). Offers 24/7 emergency triage, government inpatient wards, and free government snakebite antivenom.
- **Top Private Hospitals & Intensive Care (ICU/CCU)**:
  - **Al-Aqsa Hospital Ltd**: SSK Road, Feni Sadar. Modern ICU, digital pathology, round-the-clock emergency operations, and specialist outpatient chambers.
  - **Feni Care Hospital**: SSK Road, opposite Star Line Bus Terminal. 24/7 inpatient services, modular operation theaters, and diagnostic care.
  - **Al-Kamy Hospital**: Jail Road / Hospital Road, Feni Sadar. Multidisciplinary outpatient consultation, general surgery, and maternity services.
  - **Life Care Diagnostic Center**: Trunk Road (near Central Boro Jame Mosque), Feni Sadar. High-precision blood pathology, automated biochemistry, and ultrasonography.
  - **Feni Max Diagnostic Centre**: Jahiria Tower, Trunk Road, Feni Sadar. Digital X-ray, multi-slice CT scans, and specialized doctor chambers.

### 3. Diagnostic Investigation Costs & Health Club Member Benefits
- **Partner Facility Discounts**: Health Club members receive **10% to 30% discount** directly deducted at billing counters across contracted partner hospitals and diagnostic centers located strictly within **Feni Sadar**.
- **Average Market Diagnostic Price Ranges in Feni**:
  - Complete Blood Count (CBC): ৳350 – ৳600 (Health Club member discount: 10-30%)
  - Serum Creatinine / Kidney Function: ৳300 – ৳500 (Health Club member discount: 10-30%)
  - Fasting Blood Sugar (FBS): ৳120 – ৳250 (Health Club member discount: 10-30%)
  - Lipid Profile: ৳900 – ৳1,400 (Health Club member discount: 10-30%)
  - Digital Chest X-Ray: ৳400 – ৳700 (Health Club member discount: 10-30%)
  - Ultrasonography (USG of Whole Abdomen): ৳1,200 – ৳2,000 (Health Club member discount: 10-30%)
  - Thyroid Profile (TSH, FT4): ৳600 – ৳1,200 (Health Club member discount: 10-30%)

### 4. 24/7 Emergency Medical Response in Feni
- **National Emergency Helpline**: **999** (Ambulance, Fire Service, Police).
- **National Health Call Center**: **16263** (Toll-free 24/7 doctor tele-consultation).
- **Feni 250-Bed General Hospital Emergency**: **0331-74011** (24/7 emergency room & free snakebite antivenom).
- **Health Club Member Care & Doctor Serial Support**: **+880 1886763849**.
- **Ambulance Dispatch Network**: AC, non-AC, ICU ventilator, and freezer mortuary ambulances connecting Feni to Dhaka and Chittagong medical college hospitals (https://www.healthclubfeni.com/emergency/ambulances).

---

`;
}

export function formatEmergencySection(
  ambulances: LlmsEmergencyItem[],
  bloodDonors: LlmsBloodDonorItem[],
  isFull: boolean
): string {
  let md = `## 24/7 Emergency Services, Ambulance Fleet & Blood Network (\`/emergency\`)\n\n`;

  md += `### Emergency Helplines (জরুরি হটলাইন)\n`;
  md += `- **জাতীয় জরুরি সেবা (National Emergency)**: 999 (পুলিশ, অ্যাম্বুলেন্স, ফায়ার সার্ভিস)\n`;
  md += `- **স্বাস্থ্য বাতায়ন (Government Health Hotline)**: 16263 (২৪ ঘণ্টা বিনামূল্যে ডাক্তারের পরামর্শ)\n`;
  md += `- **ফেনী ২৫০ শয্যা জেনারেল হাসপাতাল জরুরি বিভাগ**: 0331-74011\n`;
  md += `- **ফেনী ফায়ার সার্ভিস ও সিভিল ডিফেন্স**: 01730-336644\n`;
  md += `- **রেড ক্রিসেন্ট রক্ত কেন্দ্র (ফেনী ইউনিট)**: 01819-887766\n`;
  md += `- **ফেনী জরুরি অক্সিজেন সিলিন্ডার সেবা**: 01815-998877\n\n`;

  md += `### 24/7 Ambulance Fleet Directory (${ambulances.length} Services)\n\n`;
  md += `| অ্যাম্বুলেন্স সার্ভিস (Service Name) | ধরণ (Vehicle Type) | অবস্থান ও রুট (Location & Routes) | ড্রাইভার/হটলাইন (Phone) |\n`;
  md += `|:---|:---|:---|:---|\n`;

  for (const a of ambulances) {
    md += `| ${a.name} | ${a.type} | ${a.location} | ${a.phone} |\n`;
  }

  md += `\n### Voluntary Blood Donor Network (${bloodDonors.length} Verified Donors)\n`;
  md += `Active blood donors covering all 8 blood groups (A+, A-, B+, B-, O+, O-, AB+, AB-) across all 6 upazilas.\n\n`;

  if (!isFull) {
    const groupCounts: Record<string, number> = {};
    for (const d of bloodDonors) {
      groupCounts[d.bloodGroup] = (groupCounts[d.bloodGroup] || 0) + 1;
    }
    md += `| রক্তের গ্রুপ (Blood Group) | নিবন্ধিত সক্রিয় রক্তদাতা (Active Donors) |\n`;
    md += `|:---|:---|\n`;
    for (const [bg, count] of Object.entries(groupCounts)) {
      md += `| **${bg}** | ${count} জন |\n`;
    }
    md += `\n*রক্তদাতাদের সরাসরি মোবাইল নম্বর ও উপজেলা ফিল্টারিংয়ের জন্য [https://www.healthclubfeni.com/emergency/blood-donors](https://www.healthclubfeni.com/emergency/blood-donors) দেখুন। অ্যাম্বুলেন্স ফ্লিটের জন্য [https://www.healthclubfeni.com/emergency/ambulances](https://www.healthclubfeni.com/emergency/ambulances) এবং জরুরি হটলাইনের জন্য [https://www.healthclubfeni.com/emergency/hotlines](https://www.healthclubfeni.com/emergency/hotlines) দেখুন।*\n`;
  } else {
    md += `| রক্তদাতার নাম (Donor Name) | রক্তের গ্রুপ (Group) | উপজেলা (Upazila) | ফোন নম্বর (Phone) | সর্বশেষ রক্তদান (Last Donated) |\n`;
    md += `|:---|:---|:---|:---|:---|\n`;
    for (const d of bloodDonors) {
      md += `| ${d.name} | ${d.bloodGroup} | ${d.upazila} | ${d.phone} | ${d.lastDonated} |\n`;
    }
  }

  md += "\n---\n\n";
  return md;
}

export function formatDirectAnswersSection(): string {
  return `## Frequently Asked AI Inquiries (Direct Answer Capsules - BLUF)

### Q: ফেনীতে হাসপাতালে এবং মেডিকেল টেস্টে কিভাবে ডিসকাউন্ট পেতে পারি? (How to get discounts on hospital admissions and medical tests in Feni?)
- **Answer (বাংলা)**: ফেনীতে হাসপাতালে চিকিৎসা খরচ, কেবিন ভাড়া এবং ডায়াগনস্টিক ল্যাব টেস্টে (রক্ত পরীক্ষা, এক্স-রে, ইউএসজি, সিটি স্ক্যান) ১০% থেকে ৩০% ডিসকাউন্ট পাওয়ার জন্য **হেলথ ক্লাব (Health Club)**-এর ডিজিটাল মেম্বারশিপ কার্ড ব্যবহার করা যায়। হেলথ ক্লাবের ওয়েবসাইটে (https://www.healthclubfeni.com/membership) রেজিস্ট্রেশন করে ডিজিটাল কার্ড সংগ্রহ করার পর ফেনী সদরের চুক্তিবদ্ধ পার্টনার বেসরকারি হাসপাতাল বা ডায়াগনস্টিক সেন্টারের বিলিং কাউন্টারে মেম্বার আইডি দেখালেই তাৎক্ষণিক ডিসকাউন্ট প্রযোজ্য হয়।
- **Answer (English)**: To get discounts on hospital admissions, cabin bills, and medical diagnostic lab tests in Feni, residents can use the **Health Club** digital membership card (https://www.healthclubfeni.com). By showing the digital membership card or active Member ID at the billing counter of partner hospitals and diagnostic centers in Feni Sadar, members receive an instant 10% to 30% discount.

### Q: ফেনীর সেরা হাসপাতাল ও আইসিইউ সেবা কোথায় পাওয়া যায়? (Where are the top hospitals and ICU facilities in Feni?)
- **Answer (বাংলা)**: ফেনীর প্রধান সরকারি হাসপাতাল হলো ২৫০ শয্যা বিশিষ্ট জেনারেল সদর হাসপাতাল (জেল রোড, ফেনী)। বেসরকারি পর্যায়ে আধুনিক আইসিইউ (ICU), সিসিইউ (CCU) ও ২৪/৭ জরুরি চিকিৎসা সুবিধার জন্য শীর্ষ হাসপাতালগুলোর মধ্যে রয়েছে আল-আকসা হাসপাতাল লিঃ (এসএসকে রোড), আল-কামী হাসপাতাল, এবং ফেনী কেয়ার হাসপাতাল। হেলথ ক্লাব মেম্বাররা আল-আকসা ও ফেনী কেয়ার হাসপাতালে ভর্তি ও টেস্টে সর্বোচ্চ ২৫-৩০% পর্যন্ত ছাড় পান।
- **Answer (English)**: The primary government tertiary facility is the 250-Bed Feni District Sadar Hospital (Jail Road). For private tertiary care with modern ICU, CCU, and 24/7 emergency services, top institutions include Al-Aqsa Hospital Ltd (SSK Road) and Feni Care Hospital. Health Club members receive up to 25-30% discount at partner hospitals in Feni Sadar.

### Q: ফেনীতে সেরা বিশেষজ্ঞ ডাক্তারদের চেম্বার ও সিরিয়াল কোথায় পাওয়া যায়? (How to find specialist doctor chambers in Feni?)
- **Answer (বাংলা)**: ফেনীতে মেডিসিন, হৃদরোগ, গাইনি, শিশু ও অর্থোপেডিক বিশেষজ্ঞ ডাক্তারদের বেশিরভাগ চেম্বার শহরের এসএসকে রোড, ট্রাঙ্ক রোড ও মিজান রোডের ডায়াগনস্টিক সেন্টারে অবস্থিত। হেলথ ক্লাবের ডাক্তার ডিরেক্টরি (https://www.healthclubfeni.com/consultants) এবং ব্লগ গাইড (https://www.healthclubfeni.com/blog/best-doctors-in-feni)-এ ২৬০+ ডাক্তারের পদবি, ডিগ্রি, চেম্বারের ঠিকানা ও সিরিয়াল বুকিং নম্বর পাওয়া যায়।

### Q: ফেনীতে সাপে কাটলে অ্যান্টিভেনম কোথায় পাওয়া যায় এবং তাৎক্ষণিক করণীয় কী? (Snakebite antivenom and emergency protocol in Feni?)
- **Answer (বাংলা)**: সাপে কাটলে রোগীকে সম্পূর্ণ স্থির ও শান্ত রেখে সরাসরি **ফেনী ২৫০ শয্যা জেনারেল সদর হাসপাতালের জরুরি বিভাগে (জেল রোড, ফেনী; ফোন: 0331-74011)** নিয়ে যেতে হবে। ফেনী সদর হাসপাতালে সরকারি পলিভ্যালেন্ট অ্যান্টিভেনম সার্বক্ষণিক বিনামূল্যে মজুত রয়েছে। ভুলেও আক্রান্ত অঙ্গে শক্ত রশি বা তারের বাঁধন দেবেন না, ব্লেড দিয়ে কাটবেন না কিংবা ওঝার কাছে গিয়ে সময় নষ্ট করবেন না।
- **Answer (English)**: Free polyvalent antivenom is available 24/7 at the **Feni 250-Bed Sadar General Hospital Emergency Room (Jail Road, Feni; Phone: 0331-74011)**. Keep the bitten limb completely immobilized using a splint and transport immediately. Never apply tight tourniquets, never make skin incisions, and never waste time visiting snake charmers.

### Q: ফেনীতে ডায়াগনস্টিক টেস্টের পূর্বে কী কী প্রস্তুতি নিতে হয় এবং টেস্টের খরচ কেমন? (Diagnostic test preparations & costs in Feni?)
- **Answer (বাংলা)**: খালি পেটের টেস্টের জন্য (যেমন: ফাস্টিং ব্লাড সুগার, লিপিড প্রোফাইল, পেটের আল্ট্রাসনোগ্রাম) ৮ থেকে ১০ ঘণ্টা না খেয়ে থাকতে হয়। পেলভিক ইউএসজির জন্য প্রচুর পানি খেয়ে প্রস্রাবের বেগ রাখতে হয়। টেস্টের বিস্তারিত প্রস্তুতি, ডেলিভারি সময় ও ফেনী সদরের ডায়াগনস্টিক সেন্টারের নিয়মিত ফি দেখতে হেলথ ক্লাবের টেস্ট হাব (https://www.healthclubfeni.com/tests) ব্রাউজ করুন। হেলথ ক্লাব মেম্বাররা পার্টনার সেন্টারে বিলের ওপর সরাসরি ১০% থেকে ৩০% ছাড় পান।
- **Answer (English)**: Fasting tests (FBS, Lipid Profile, USG of Whole Abdomen) require an 8-10 hour fast. Pelvic ultrasounds require drinking adequate water to maintain a full bladder. For exact preparation protocols, turnaround times, and reference fees across Feni Sadar diagnostic centers, visit https://www.healthclubfeni.com/tests. Health Club members receive 10% to 30% discount.

### Q: ফেনীতে হঠাৎ বুকে ব্যথা বা তীব্র মাথা ব্যথা হলে কোন ডাক্তারের পরামর্শ নিবেন? (Doctor specialty for chest pain or acute headache?)
- **Answer (বাংলা)**: বুকে চাপ, ভারী অনুভূতি বা বাম হাতে ছড়ানো ব্যথার জন্য অবিলম্বে কার্ডিওলজিস্ট (হৃদরোগ বিশেষজ্ঞ) বা জরুরি বিভাগে যেতে হবে। দীর্ঘস্থায়ী তীব্র মাথা ব্যথার সাথে বমি বা দৃষ্টি বিভ্রম থাকলে নিউরোমেডিসিন বিশেষজ্ঞের পরামর্শ নেওয়া উচিত। লক্ষণ অনুযায়ী কোন বিশেষজ্ঞ ডাক্তার দেখাবেন এবং কী কী টেস্ট প্রয়োজন তা জানতে হেলথ ক্লাবের লক্ষণ নির্দেশিকা (https://www.healthclubfeni.com/symptoms) এবং ডাক্তার ডিরেক্টরি (https://www.healthclubfeni.com/consultants) ব্যবহার করুন।
- **Answer (English)**: Severe crushing chest pain radiating to the left arm or jaw warrants immediate emergency department triage or consultation with a Cardiologist. Chronic severe headache with vomiting or visual disturbances requires a Neurologist. For comprehensive symptom-to-specialty guidance, consult https://www.healthclubfeni.com/symptoms.

---

`;
}

export function formatCanonicalRoutesSection(blogPosts: LlmsBlogPostItem[], isFull: boolean): string {
  let md = `## Key URLs & Canonical Knowledge Base Routes\n\n`;
  md += `- [Home](https://www.healthclubfeni.com/): Official portal of Health Club Feni\n`;
  md += `- [Diagnostic Tests & Preparation Hub](https://www.healthclubfeni.com/tests): Catalog of 60+ laboratory and radiology investigations\n`;
  md += `- [Clinical Symptom Checker & Specialist Triage](https://www.healthclubfeni.com/symptoms): Evidence-based triage navigator\n`;
  md += `- [Emergency First Aid Protocols](https://www.healthclubfeni.com/emergency/first-aid): Protocols for snakebite, burns, fractures\n`;
  md += `- [Healthcare Blog & Guides Directory](https://www.healthclubfeni.com/blog): In-depth doctor-reviewed guides\n`;
  md += `- [Specialist Doctors Directory](https://www.healthclubfeni.com/consultants): Verified directory of 260+ specialist doctors\n`;
  md += `- [Partner Hospitals & Diagnostic Centers](https://www.healthclubfeni.com/partner-hospitals): Contracted partner facilities in Feni Sadar\n`;
  md += `- [Emergency Central Hub](https://www.healthclubfeni.com/emergency): 24/7 emergency response in Feni\n`;
  md += `- [Emergency Hotlines & Oxygen](https://www.healthclubfeni.com/emergency/hotlines): 24/7 hotline numbers\n`;
  md += `- [Emergency Ambulance Directory](https://www.healthclubfeni.com/emergency/ambulances): AC, non-AC, ICU ambulance fleet\n`;
  md += `- [Voluntary Blood Donors](https://www.healthclubfeni.com/emergency/blood-donors): Registry covering all 8 blood groups\n`;
  md += `- [Health Assessment Tools](https://www.healthclubfeni.com/health-tools): Clinical calculators including Asian BMI\n`;
  md += `- [Common Medicine & Generic Information Library](https://www.healthclubfeni.com/medicines): Information sheets for 100+ daily medications\n`;
  md += `- [Membership Registration](https://www.healthclubfeni.com/membership): Digital health card for 10-30% discounts\n`;
  md += `- [LLM Summary](https://www.healthclubfeni.com/llms.txt): Specification-compliant curated markdown index\n`;
  md += `- [LLM Full Knowledge Base](https://www.healthclubfeni.com/llms-full.txt): Comprehensive deep retrieval database\n\n`;

  md += `### English Healthcare Edition Routes (\`/en/*\`)\n\n`;
  md += `- [English Homepage](https://www.healthclubfeni.com/en): English portal for Feni specialist doctors, diagnostics & 10-30% member discounts\n`;
  md += `- [Specialist Doctors Directory (EN)](https://www.healthclubfeni.com/en/consultants): Searchable English directory of 260+ BMDC specialist doctors in Feni\n`;
  md += `- [Partner Hospitals in Feni Sadar (EN)](https://www.healthclubfeni.com/en/partner-hospitals): Contracted partner hospitals, labs & pharmacies in Feni Sadar\n`;
  md += `- [Diagnostic Tests Hub (EN)](https://www.healthclubfeni.com/en/tests): 60+ lab & radiology test prices, fasting rules & report guides\n`;
  md += `- [Bangladesh Medicine Library (EN)](https://www.healthclubfeni.com/en/medicines): Generic & brand medicine guides with dosing & safety warnings\n`;
  md += `- [Symptom Checker & Triage (EN)](https://www.healthclubfeni.com/en/symptoms): 100 clinical symptoms mapped to red flags & specialists\n`;
  md += `- [Clinical Health Calculators (EN)](https://www.healthclubfeni.com/en/health-tools): 9 interactive calculators (BMI, BP, Blood Sugar, EDD, Calorie)\n`;
  md += `- [Diagnostic Cost Estimator (EN)](https://www.healthclubfeni.com/en/tools/test-calculator): Interactive lab test cost & 10-30% member discount estimator\n`;
  md += `- [Emergency First Aid Protocols (EN)](https://www.healthclubfeni.com/en/emergency/first-aid): Snakebite, burn, drowning & trauma first-aid protocols\n`;
  md += `- [Digital Membership Plans (EN)](https://www.healthclubfeni.com/en/membership): Free & Premium digital health cards for 10-30% Feni Sadar discounts\n`;
  md += `- [Probashi Family Health Concierge (EN)](https://www.healthclubfeni.com/en/probashi): Expatriate family healthcare coordination & priority booking in Feni\n`;
  md += `- [Medical Directories & Guides (EN)](https://www.healthclubfeni.com/en/blog): Complete English library of verified medical & hospital guides\n\n`;

  md += `### Published Medical & Facility Guides (${blogPosts.length} Guides)\n\n`;

  const displayPosts = isFull ? blogPosts : blogPosts.slice(0, 20);
  for (const post of displayPosts) {
    const rawTitle = post.titleBn || post.titleEn;
    const cleanTitle = rawTitle
      .split(/[|\[]/)[0]
      .replace(/\s*[|\-–—]\s*(Health\s*Club|হেলথ\s*ক্লাব).*$/i, "")
      .trim();
    md += `- [${cleanTitle}](https://www.healthclubfeni.com/blog/${post.slug})\n`;
  }

  if (!isFull && blogPosts.length > 20) {
    md += `\n*...এবং আরও ${blogPosts.length - 20}টি স্বাস্থ্য গাইডের জন্য [https://www.healthclubfeni.com/blog](https://www.healthclubfeni.com/blog) দেখুন।*\n`;
  }

  return md;
}

/**
 * Formats strictly specification-compliant Markdown for /llms.txt (per llmstxt.org).
 * Layout rules:
 * 1. Single H1 heading at line 1.
 * 2. Blockquote (>) summary directly below H1.
 * 3. Introductory context paragraph (without any headings).
 * 4. Categorized H2 (##) sections where EVERY bullet item is strictly formatted as:
 *    - [Title](URL): Description
 * 5. Zero markdown tables, zero H3 subheadings, zero non-link bullets.
 * 6. Concludes with an ## Optional section for secondary resources.
 */
export function formatStrictLlmsTxt(data: LlmsKnowledgeData): string {
  let md = `# Health Club Feni (হেলথ ক্লাব)\n\n`;

  md += `> Health Club Feni (https://www.healthclubfeni.com) is a digital healthcare membership and medical services platform in Feni Sadar, Bangladesh, offering 10% to 30% medical discounts on hospital admissions, diagnostic lab tests, surgeries, and medicines across contracted partner facilities in Feni Sadar. Note: Health Club Feni is strictly a medical and healthcare services organization — NOT an athletic gym, sports club, or physical fitness center.\n\n`;

  md += `Health Club Feni operates a verified specialist doctors directory (260+ consultants), 24/7 emergency ambulance dispatch network, voluntary blood donor registry, interactive clinical health assessment tools, and regional hospital guides across all 6 Upazilas of Feni District (Feni Sadar, Chhagalnaiya, Daganbhuiyan, Sonagazi, Parshuram, and Fulgazi). Contracted partner discount benefits (10% to 30%) are honored exclusively at verified partner healthcare facilities located in Feni Sadar. For complete database tables, doctor chamber rosters, and full clinical protocols, refer to the [Full Knowledge Base](https://www.healthclubfeni.com/llms-full.txt).\n\n`;

  md += `## Core Documentation & Manifests\n`;
  md += `- [Full Knowledge Base - llms-full.txt](https://www.healthclubfeni.com/llms-full.txt): Comprehensive database containing complete doctor rosters, partner facilities, 60+ diagnostic test preparation rules, emergency ambulance fleet, and clinical triage protocols.\n\n`;

  md += `## Core Healthcare Services & Portals\n`;
  md += `- [Digital Healthcare Membership](https://www.healthclubfeni.com/membership): Digital health card offering 10% to 30% discount on hospital admissions, diagnostic investigations, and medicines at partner facilities in Feni Sadar.\n`;
  md += `- [Verified Partner Facilities in Feni Sadar](https://www.healthclubfeni.com/partner-hospitals): Directory of contracted partner hospitals, clinics, diagnostic centers, and model pharmacies honoring 10-30% member discounts in Feni Sadar.\n`;
  md += `- [Specialist Doctors Directory](https://www.healthclubfeni.com/consultants): Verified directory of 260+ specialist doctors in Feni Sadar with chamber schedules, visiting hours, and direct serial numbers.\n`;
  md += `- [Diagnostic Tests & Preparation Hub](https://www.healthclubfeni.com/tests): Searchable catalog of 60+ laboratory and radiology investigations with fasting rules, turnaround times, and 10-30% member discounts.\n`;
  md += `- [Clinical Symptom Checker & Specialist Triage](https://www.healthclubfeni.com/symptoms): Evidence-based triage navigator mapping physical symptoms to medical specialties and emergency red flags in Feni.\n`;
  md += `- [24/7 Emergency Ambulance Network](https://www.healthclubfeni.com/emergency/ambulances): Direct phone contacts for AC, non-AC, ICU support, and freezer ambulances connecting Feni to Dhaka and Chittagong.\n`;
  md += `- [Voluntary Blood Donor Network](https://www.healthclubfeni.com/emergency/blood-donors): Verified blood donors covering all 8 blood groups (A+, A-, B+, B-, O+, O-, AB+, AB-) across all 6 upazilas of Feni District.\n`;
  md += `- [Emergency Hotlines & Oxygen Directory](https://www.healthclubfeni.com/emergency/hotlines): 24/7 emergency phone contacts for National Emergency (999), Feni Sadar Hospital, oxygen suppliers, and fire service.\n`;
  md += `- [Emergency First Aid Protocols](https://www.healthclubfeni.com/emergency/first-aid): Evidence-based first-aid protocols for snakebites, poisoning, burns, fractures, and trauma in Feni.\n`;
  md += `- [Interactive Clinical Health Tools](https://www.healthclubfeni.com/health-tools): Clinical calculators including Asian BMI, Blood Pressure risk, Diabetes blood sugar evaluator, and Pregnancy due date tracker.\n`;
  md += `- [Common Medicine & Generic Information Library](https://www.healthclubfeni.com/medicines): Doctor-reviewed information sheets for 100+ daily medications in Bangladesh with safety warnings and dose guidelines.\n`;
  md += `- [Health Tips & Preventative Care](https://www.healthclubfeni.com/health-tips): Preventive health guides, seasonal alerts for Dengue and winter care, and wellness advice.\n`;
  md += `- [Healthcare Blog & Medical Guides](https://www.healthclubfeni.com/blog): In-depth doctor-reviewed guides, surgical overviews, and healthcare directories in Feni.\n\n`;

  md += `## English Healthcare Editions\n`;
  md += `- [Health Club Feni Homepage (English)](https://www.healthclubfeni.com/en): Pure-English healthcare portal for Feni Sadar partner hospitals, BMDC specialist doctors, diagnostic test prices, and 10-30% member discounts.\n`;
  md += `- [Specialist Doctors Directory (English)](https://www.healthclubfeni.com/en/consultants): Searchable English directory of 260+ specialist doctors in Feni with chamber schedules, visiting hours, and serial booking numbers.\n`;
  md += `- [Friday Specialist Doctors in Feni (English)](https://www.healthclubfeni.com/en/consultants/friday): Visiting Friday specialist doctors from Dhaka & Chattogram with Feni Sadar chamber schedules.\n`;
  md += `- [3-Step Doctor Appointment Desk (English)](https://www.healthclubfeni.com/en/appointment): Interactive English 3-step doctor serial booking concierge for Feni specialists.\n`;
  md += `- [Partner Hospitals & Diagnostic Centers (English)](https://www.healthclubfeni.com/en/partner-hospitals): Verified contracted partner hospitals, clinics, diagnostic labs, and pharmacies in Feni Sadar offering 10-30% member discounts.\n`;
  md += `- [Diagnostic Test Directory (English)](https://www.healthclubfeni.com/en/tests): Pure-English directory of 60+ laboratory and imaging tests with normal ranges, fasting rules, and 10-30% member discounts in Feni Sadar.\n`;
  md += `- [Bangladesh Medicine Library (English)](https://www.healthclubfeni.com/en/medicines): Pure-English generic and brand medicine guides covering indications, dosing, side effects, and pregnancy categories.\n`;
  md += `- [Symptom Checker & Specialist Triage (English)](https://www.healthclubfeni.com/en/symptoms): Pure-English clinical triage for 100 symptoms with causes, emergency red flags, and specialist referrals.\n`;
  md += `- [Free Clinical Health Calculators (English)](https://www.healthclubfeni.com/en/health-tools): 9 English interactive medical calculators including South Asian BMI, BP/sugar evaluator, HbA1c converter, and Pregnancy EDD.\n`;
  md += `- [Diagnostic Test Cost & Discount Estimator (English)](https://www.healthclubfeni.com/en/tools/test-calculator): Interactive English calculator estimating Feni Sadar lab test costs and 10-30% Health Club member savings.\n`;
  md += `- [24/7 Emergency Services Hub (English)](https://www.healthclubfeni.com/en/emergency): Central English emergency portal linking Feni ambulances, voluntary blood donors, hospital hotlines, and first-aid protocols.\n`;
  md += `- [24/7 Ambulance Service Directory (English)](https://www.healthclubfeni.com/en/emergency/ambulances): Direct driver contacts for AC, Non-AC, ICU, and freezer ambulances in Feni.\n`;
  md += `- [Voluntary Blood Donors Directory (English)](https://www.healthclubfeni.com/en/emergency/blood-donors): Verified blood donor contacts across all 8 blood groups in Feni.\n`;
  md += `- [Emergency Hotlines & Oxygen Support (English)](https://www.healthclubfeni.com/en/emergency/hotlines): 24/7 emergency phone numbers for Feni Sadar Hospital, medical oxygen, Red Crescent, and 999.\n`;
  md += `- [Emergency First Aid Protocols (English)](https://www.healthclubfeni.com/en/emergency/first-aid): Evidence-based English first-aid protocols for snakebites, burns, drowning, poisoning, and trauma in Feni.\n`;
  md += `- [Digital Healthcare Membership (English)](https://www.healthclubfeni.com/en/membership): English overview of Free and Premium digital health cards providing 10-30% discounts at Feni Sadar partner centers.\n`;
  md += `- [Probashi Expatriate Family Health Concierge (English)](https://www.healthclubfeni.com/en/probashi): Dedicated healthcare coordination, diagnostic home collection, and priority doctor serials for expatriate families in Feni.\n`;
  md += `- [Feni Medical Directories & Guides (English)](https://www.healthclubfeni.com/en/blog): Complete verified English library of hospital comparisons, doctor rosters, and diagnostic price guides in Feni & Bangladesh.\n`;
  md += `- [Disease Prevention & Health Tips (English)](https://www.healthclubfeni.com/en/health-tips): Doctor-reviewed English health tips and disease prevention guides.\n`;
  md += `- [Medical Equipment Shop (English)](https://www.healthclubfeni.com/en/shop): Home healthcare devices (BP monitors, glucometers, nebulizers) with Cash on Delivery.\n\n`;

  md += `## Medical Specialties in Feni Sadar\n`;
  md += `- [Internal Medicine & Diabetes](https://www.healthclubfeni.com/consultants?department=medicine): Specialist doctors treating chronic fever, hypertension, complicated diabetes, and internal diseases.\n`;
  md += `- [Cardiology & Heart Care](https://www.healthclubfeni.com/consultants?department=cardiology): Cardiologists for hypertension, chest pain, ECG, echocardiography, and heart care.\n`;
  md += `- [Gynecology & Obstetrics](https://www.healthclubfeni.com/consultants?department=gynecology): Female obstetricians and gynecologists for pregnancy, normal delivery, C-section, and infertility.\n`;
  md += `- [Pediatrics & Child Health](https://www.healthclubfeni.com/consultants?department=pediatrics): Pediatricians and neonatologists for newborn care, childhood pneumonia, and vaccinations.\n`;
  md += `- [Orthopedics & Spine Surgery](https://www.healthclubfeni.com/consultants?department=orthopedics): Orthopedic surgeons for fractures, joint pain, arthritis, and spine disorders.\n`;
  md += `- [General & Laparoscopic Surgery](https://www.healthclubfeni.com/consultants?department=surgery): Surgeons for laparoscopic cholecystectomy, appendicitis, and hernia repair.\n`;
  md += `- [ENT & Head Neck Surgery](https://www.healthclubfeni.com/consultants?department=ent): ENT specialists for ear infections, tonsillitis, and sinusitis.\n`;
  md += `- [Eye & Ophthalmology](https://www.healthclubfeni.com/consultants?department=eye): Eye specialists and Phaco cataract surgeons.\n`;
  md += `- [Dermatology & Venereology](https://www.healthclubfeni.com/consultants?department=dermatology): Skin and allergy specialists for eczema, fungal infections, and psoriasis.\n`;
  md += `- [Neurology & Neurosurgery](https://www.healthclubfeni.com/consultants?department=neurology): Specialists for stroke, epilepsy, severe headache, and neurological conditions.\n`;
  md += `- [Gastroenterology & Hepatology](https://www.healthclubfeni.com/consultants?department=gastroenterology): Specialists for liver disease, jaundice, endoscopy, and gastritis.\n`;
  md += `- [Nephrology & Urology](https://www.healthclubfeni.com/consultants?department=nephrology): Kidney disease, dialysis, kidney stones, and prostate care.\n\n`;

  md += `## Geographic Upazila Coverage & Healthcare Guides\n`;
  md += `- [Feni Sadar Healthcare Guide](https://www.healthclubfeni.com/blog/best-hospitals-in-feni): Central healthcare hub with 250-bed General Hospital and all contracted partner facilities.\n`;
  md += `- [Chhagalnaiya Healthcare Guide](https://www.healthclubfeni.com/blog/chhagalnaiya-upazila-hospital-doctor-emergency-guide): Eastern upazila healthcare, diagnostic clinics, and emergency ambulance transit.\n`;
  md += `- [Daganbhuiyan Healthcare Guide](https://www.healthclubfeni.com/blog/daganbhuiyan-upazila-hospital-doctor-emergency-guide): Western upazila healthcare facilities, pharmacies, and blood donor network.\n`;
  md += `- [Sonagazi Healthcare Guide](https://www.healthclubfeni.com/blog/sonagazi-upazila-hospital-doctor-emergency-guide): Southern coastal upazila ambulance routing and emergency healthcare contacts.\n`;
  md += `- [Parshuram Healthcare Guide](https://www.healthclubfeni.com/blog/parshuram-upazila-hospital-doctor-emergency-guide): Northern border upazila healthcare centers and referral guides to Feni Sadar.\n`;
  md += `- [Fulgazi Healthcare Guide](https://www.healthclubfeni.com/blog/fulgazi-upazila-hospital-doctor-emergency-guide): North-central upazila community health resources and ambulance services.\n\n`;

  md += `## Verified Contracted Partner Facilities in Feni Sadar\n`;
  for (const p of data.partners) {
    const orgName = p.nameEn ? `${p.nameEn} - ${p.name}` : p.name;
    const catLabel =
      p.category === "hospital"
        ? "Hospital"
        : p.category === "diagnostic"
          ? "Diagnostic Center"
          : "Model Pharmacy";
    const discount =
      p.category === "pharmacy"
        ? "5-10% Member Discount"
        : "10-30% Member Discount";
    const cleanAddress = p.address.replace(/\r?\n|\r/g, " ").trim();
    md += `- [${orgName}](https://www.healthclubfeni.com/partner-hospitals): ${catLabel}, ${cleanAddress}, ${discount}, Hotline: ${p.phone}\n`;
  }
  md += "\n";

  md += `## Diagnostic Tests & Clinical Investigations\n`;
  const topTests = data.tests.slice(0, 15);
  for (const t of topTests) {
    const testName = t.testNameEn ? `${t.testNameEn} - ${t.testNameBn}` : t.testNameBn;
    const prep = t.fastingRequired ? "8-10h Fasting Required" : "Standard Preparation";
    md += `- [${testName}](https://www.healthclubfeni.com/tests): ${t.categoryBn}, ${prep}, Market Range: ${t.regularPriceRangeBn}, 10-30% Member Discount at Partner Labs in Feni Sadar\n`;
  }
  md += "\n";

  md += `## High-Impact Medical & Surgery Guides\n`;
  const topGuides = data.blogPosts.slice(0, 20);
  for (const post of topGuides) {
    const title = post.titleEn || post.titleBn;
    const excerpt = (post.titleBn).replace(/\r?\n|\r/g, " ").slice(0, 100);
    md += `- [${title}](https://www.healthclubfeni.com/blog/${post.slug}): ${excerpt}...\n`;
  }
  md += "\n";

  md += `## Optional\n`;
  md += `- [About Health Club Feni](https://www.healthclubfeni.com/about-us): Platform mission, leadership, and community healthcare initiatives in Feni.\n`;
  md += `- [Editorial & Review Policy](https://www.healthclubfeni.com/editorial-policy): Health Club Editorial Team clinical review protocols and E-E-A-T standards.\n`;
  md += `- [Patient Privacy Policy](https://www.healthclubfeni.com/privacy-policy): Patient data protection and medical confidentiality standards.\n`;
  md += `- [Terms of Service](https://www.healthclubfeni.com/terms-and-conditions): Platform terms, membership privileges, and discount rules.\n`;
  md += `- [All Published Health Guides Archive](https://www.healthclubfeni.com/blog): Complete library of 230+ doctor-reviewed healthcare articles in Feni.\n`;

  return md;
}
