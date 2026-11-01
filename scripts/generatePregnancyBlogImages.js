/* eslint-disable @typescript-eslint/no-require-imports */
const sharp = require('sharp');
const path = require('path');
const fs = require('fs');

async function generateImages() {
  const outputDir = path.join(process.cwd(), 'public', 'images', 'blog');
  if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir, { recursive: true });
  }

  // 1. Pregnancy Trimester Care Guide (1280x720)
  const svg1 = `<svg xmlns="http://www.w3.org/2000/svg" width="1280" height="720" viewBox="0 0 1280 720">
    <defs>
      <linearGradient id="bg1" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#0f172a"/>
        <stop offset="40%" stop-color="#1e1b4b"/>
        <stop offset="80%" stop-color="#1e293b"/>
        <stop offset="100%" stop-color="#0f172a"/>
      </linearGradient>
      <linearGradient id="cardGrad1" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#f43f5e" stop-opacity="0.15"/>
        <stop offset="100%" stop-color="#ec4899" stop-opacity="0.05"/>
      </linearGradient>
      <linearGradient id="cardGrad2" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#8b5cf6" stop-opacity="0.15"/>
        <stop offset="100%" stop-color="#a855f7" stop-opacity="0.05"/>
      </linearGradient>
      <linearGradient id="cardGrad3" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#10b981" stop-opacity="0.15"/>
        <stop offset="100%" stop-color="#059669" stop-opacity="0.05"/>
      </linearGradient>
      <linearGradient id="accentLine" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stop-color="#f43f5e"/>
        <stop offset="50%" stop-color="#8b5cf6"/>
        <stop offset="100%" stop-color="#10b981"/>
      </linearGradient>
    </defs>

    <!-- Background -->
    <rect width="1280" height="720" fill="url(#bg1)"/>
    
    <!-- Ambient glow circles -->
    <circle cx="150" cy="120" r="220" fill="#f43f5e" opacity="0.08" filter="blur(60px)"/>
    <circle cx="1150" cy="600" r="260" fill="#10b981" opacity="0.08" filter="blur(60px)"/>
    <circle cx="640" cy="360" r="300" fill="#8b5cf6" opacity="0.05" filter="blur(80px)"/>

    <!-- Decorative Top Line -->
    <rect x="0" y="0" width="1280" height="6" fill="url(#accentLine)"/>

    <!-- Top Navigation / Brand Pill -->
    <g transform="translate(80, 50)">
      <rect width="360" height="42" rx="21" fill="#16a34a" fill-opacity="0.2" stroke="#22c55e" stroke-width="1.5"/>
      <circle cx="24" cy="21" r="7" fill="#22c55e"/>
      <text x="42" y="27" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif" font-size="16" font-weight="700" fill="#4ade80">HEALTH CLUB • মেটারনাল ক্লিনিক্যাল গাইড ২০২৬</text>
    </g>

    <g transform="translate(1000, 50)">
      <rect width="200" height="42" rx="21" fill="#f43f5e" fill-opacity="0.2" stroke="#fb7185" stroke-width="1.5"/>
      <text x="100" y="27" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif" font-size="15" font-weight="700" fill="#fda4af" text-anchor="middle">১০-৩০% মেম্বার ছাড়</text>
    </g>

    <!-- Main Title -->
    <text x="80" y="155" font-family="'Noto Sans Bengali', -apple-system, sans-serif" font-size="44" font-weight="800" fill="#ffffff" letter-spacing="-0.5">
      গর্ভকালীন তিন ট্রাইমেস্টারের যত্ন ও খাদ্যতালিকা
    </text>

    <!-- Subtitle -->
    <text x="80" y="200" font-family="'Noto Sans Bengali', -apple-system, sans-serif" font-size="22" font-weight="500" fill="#cbd5e1">
      ১ম, ২য় ও ৩য় ট্রাইমেস্টার • ফলিক অ্যাসিড ও পুষ্টি • রুটিন ইউএসজি ও প্রসব প্রস্তুতি
    </text>

    <!-- 3 Trimester Cards -->
    <!-- Card 1: 1st Trimester -->
    <g transform="translate(80, 240)">
      <rect width="350" height="380" rx="24" fill="url(#cardGrad1)" stroke="#f43f5e" stroke-opacity="0.3" stroke-width="1.5"/>
      <rect x="24" y="24" width="130" height="32" rx="16" fill="#f43f5e" fill-opacity="0.25"/>
      <text x="89" y="45" font-family="-apple-system, sans-serif" font-size="14" font-weight="700" fill="#fda4af" text-anchor="middle">১ - ১২ সপ্তাহ</text>
      
      <text x="24" y="95" font-family="'Noto Sans Bengali', sans-serif" font-size="24" font-weight="700" fill="#ffffff">১ম ট্রাইমেস্টার</text>
      <text x="24" y="125" font-family="'Noto Sans Bengali', sans-serif" font-size="16" font-weight="500" fill="#fda4af">ভ্রূণের অঙ্গ গঠন ও ডেটিং স্ক্যান</text>

      <line x1="24" y1="145" x2="326" y2="145" stroke="#f43f5e" stroke-opacity="0.2"/>

      <text x="24" y="180" font-family="'Noto Sans Bengali', sans-serif" font-size="15" fill="#e2e8f0">• মর্নিং সিকনেস, ক্লান্তি ও স্তনে সংবেদনশীলতা</text>
      <text x="24" y="215" font-family="'Noto Sans Bengali', sans-serif" font-size="15" fill="#e2e8f0">• ফলিক অ্যাসিড (৫ মি.গ্রা) দৈনিক সেবন</text>
      <text x="24" y="250" font-family="'Noto Sans Bengali', sans-serif" font-size="15" fill="#e2e8f0">• ৬-৮ সপ্তাহে আল্ট্রাসাউন্ড ডেটিং স্ক্যান</text>
      <text x="24" y="285" font-family="'Noto Sans Bengali', sans-serif" font-size="15" fill="#e2e8f0">• প্রাথমিক ব্লাড গ্রুপ, সিবিসি ও টিএসএইচ</text>
      <text x="24" y="320" font-family="'Noto Sans Bengali', sans-serif" font-size="15" fill="#e2e8f0">• অপ্রয়োজনীয় ওষুধ গ্রহণ কঠোরভাবে নিষেধ</text>

      <rect x="24" y="340" width="302" height="26" rx="6" fill="#f43f5e" fill-opacity="0.1"/>
      <text x="175" y="358" font-family="'Noto Sans Bengali', sans-serif" font-size="12" font-weight="600" fill="#fda4af" text-anchor="middle">ল্যাব টেস্টে ১০-৩০% মেম্বার ছাড়</text>
    </g>

    <!-- Card 2: 2nd Trimester -->
    <g transform="translate(465, 240)">
      <rect width="350" height="380" rx="24" fill="url(#cardGrad2)" stroke="#8b5cf6" stroke-opacity="0.3" stroke-width="1.5"/>
      <rect x="24" y="24" width="130" height="32" rx="16" fill="#8b5cf6" fill-opacity="0.25"/>
      <text x="89" y="45" font-family="-apple-system, sans-serif" font-size="14" font-weight="700" fill="#c4b5fd" text-anchor="middle">১৩ - ২৭ সপ্তাহ</text>
      
      <text x="24" y="95" font-family="'Noto Sans Bengali', sans-serif" font-size="24" font-weight="700" fill="#ffffff">২য় ট্রাইমেস্টার</text>
      <text x="24" y="125" font-family="'Noto Sans Bengali', sans-serif" font-size="16" font-weight="500" fill="#c4b5fd">স্বর্ণালী সময় ও ৪ডি অ্যানোমালি স্ক্যান</text>

      <line x1="24" y1="145" x2="326" y2="145" stroke="#8b5cf6" stroke-opacity="0.2"/>

      <text x="24" y="180" font-family="'Noto Sans Bengali', sans-serif" font-size="15" fill="#e2e8f0">• বমি ভাব কমে ক্ষুধা ও শক্তি ফিরে পাওয়া</text>
      <text x="24" y="215" font-family="'Noto Sans Bengali', sans-serif" font-size="15" fill="#e2e8f0">• ১৮-২০ সপ্তাহে প্রথম নড়াচড়া (কুইকেনিং)</text>
      <text x="24" y="250" font-family="'Noto Sans Bengali', sans-serif" font-size="15" fill="#e2e8f0">• ১৮-২২ সপ্তাহে ৪ডি লেভেল-২ অ্যানোমালি স্ক্যান</text>
      <text x="24" y="285" font-family="'Noto Sans Bengali', sans-serif" font-size="15" fill="#e2e8f0">• ওজিটিটি ডায়াবেটিস টেস্ট (২৪-২৮ সপ্তাহ)</text>
      <text x="24" y="320" font-family="'Noto Sans Bengali', sans-serif" font-size="15" fill="#e2e8f0">• ক্যালসিয়াম ও আয়রন সাপ্লিমেন্টেশন শুরু</text>

      <rect x="24" y="340" width="302" height="26" rx="6" fill="#8b5cf6" fill-opacity="0.1"/>
      <text x="175" y="358" font-family="'Noto Sans Bengali', sans-serif" font-size="12" font-weight="600" fill="#c4b5fd" text-anchor="middle">অ্যানোমালি স্ক্যানে ১০-৩০% ছাড়</text>
    </g>

    <!-- Card 3: 3rd Trimester -->
    <g transform="translate(850, 240)">
      <rect width="350" height="380" rx="24" fill="url(#cardGrad3)" stroke="#10b981" stroke-opacity="0.3" stroke-width="1.5"/>
      <rect x="24" y="24" width="130" height="32" rx="16" fill="#10b981" fill-opacity="0.25"/>
      <text x="89" y="45" font-family="-apple-system, sans-serif" font-size="14" font-weight="700" fill="#6ee7b7" text-anchor="middle">২৮ - ৪০ সপ্তাহ</text>
      
      <text x="24" y="95" font-family="'Noto Sans Bengali', sans-serif" font-size="24" font-weight="700" fill="#ffffff">৩য় ট্রাইমেস্টার</text>
      <text x="24" y="125" font-family="'Noto Sans Bengali', sans-serif" font-size="16" font-weight="500" fill="#6ee7b7">কিক কাউন্ট ও প্রসব প্রস্তুতি</text>

      <line x1="24" y1="145" x2="326" y2="145" stroke="#10b981" stroke-opacity="0.2"/>

      <text x="24" y="180" font-family="'Noto Sans Bengali', sans-serif" font-size="15" fill="#e2e8f0">• ফিটাল কিক কাউন্ট (২ ঘণ্টায় কমপক্ষে ১০ বার)</text>
      <text x="24" y="215" font-family="'Noto Sans Bengali', sans-serif" font-size="15" fill="#e2e8f0">• প্রি-এক্লাম্পসিয়া রক্তচাপ ও প্রস্রাব অ্যালবুমিন</text>
      <text x="24" y="250" font-family="'Noto Sans Bengali', sans-serif" font-size="15" fill="#e2e8f0">• গ্রোথ স্ক্যান ও কালার ডপলার আল্ট্রাসাউন্ড</text>
      <text x="24" y="285" font-family="'Noto Sans Bengali', sans-serif" font-size="15" fill="#e2e8f0">• নরমাল ডেলিভারি প্রস্তুতি ও হাসপাতাল ব্যাগ</text>
      <text x="24" y="320" font-family="'Noto Sans Bengali', sans-serif" font-size="15" fill="#e2e8f0">• ২ জন নির্দিষ্ট রক্তের ডোনার প্রস্তুত রাখা</text>

      <rect x="24" y="340" width="302" height="26" rx="6" fill="#10b981" fill-opacity="0.1"/>
      <text x="175" y="358" font-family="'Noto Sans Bengali', sans-serif" font-size="12" font-weight="600" fill="#6ee7b7" text-anchor="middle">ফেনী সদর পার্টনার ক্লিনিকে সেবা</text>
    </g>

    <!-- Footer Trust Bar -->
    <g transform="translate(80, 650)">
      <text x="0" y="25" font-family="'Noto Sans Bengali', sans-serif" font-size="15" font-weight="600" fill="#94a3b8">
        তথ্যসূত্র: বিশ্ব স্বাস্থ্য সংস্থা (WHO), ডিজিএইচএস (DGHS) মেটারনাল প্রোটোকল ও রয়েল কলেজ অব অবস্টেট্রিশিয়ান্স
      </text>
      <text x="1120" y="25" font-family="-apple-system, sans-serif" font-size="14" font-weight="700" fill="#38bdf8" text-anchor="end">
        হেলথ ক্লাব ডিজিটাল মেম্বারশিপ
      </text>
    </g>
  </svg>`;

  // 2. Pregnancy Week by Week Development Guide (1280x720)
  const svg2 = `<svg xmlns="http://www.w3.org/2000/svg" width="1280" height="720" viewBox="0 0 1280 720">
    <defs>
      <linearGradient id="bg2" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#090d16"/>
        <stop offset="40%" stop-color="#18182f"/>
        <stop offset="80%" stop-color="#141c2e"/>
        <stop offset="100%" stop-color="#090d16"/>
      </linearGradient>
      <linearGradient id="phaseGrad1" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#38bdf8" stop-opacity="0.15"/>
        <stop offset="100%" stop-color="#0284c7" stop-opacity="0.05"/>
      </linearGradient>
      <linearGradient id="phaseGrad2" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#ec4899" stop-opacity="0.15"/>
        <stop offset="100%" stop-color="#be185d" stop-opacity="0.05"/>
      </linearGradient>
      <linearGradient id="phaseGrad3" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#a855f7" stop-opacity="0.15"/>
        <stop offset="100%" stop-color="#7e22ce" stop-opacity="0.05"/>
      </linearGradient>
      <linearGradient id="phaseGrad4" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#10b981" stop-opacity="0.15"/>
        <stop offset="100%" stop-color="#047857" stop-opacity="0.05"/>
      </linearGradient>
      <linearGradient id="accentLine2" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stop-color="#38bdf8"/>
        <stop offset="35%" stop-color="#ec4899"/>
        <stop offset="70%" stop-color="#a855f7"/>
        <stop offset="100%" stop-color="#10b981"/>
      </linearGradient>
    </defs>

    <!-- Background -->
    <rect width="1280" height="720" fill="url(#bg2)"/>
    
    <!-- Ambient glow circles -->
    <circle cx="200" cy="150" r="240" fill="#ec4899" opacity="0.08" filter="blur(70px)"/>
    <circle cx="1100" cy="550" r="260" fill="#38bdf8" opacity="0.08" filter="blur(70px)"/>

    <!-- Decorative Top Line -->
    <rect x="0" y="0" width="1280" height="6" fill="url(#accentLine2)"/>

    <!-- Top Navigation / Brand Pill -->
    <g transform="translate(80, 50)">
      <rect width="380" height="42" rx="21" fill="#ec4899" fill-opacity="0.2" stroke="#f472b6" stroke-width="1.5"/>
      <circle cx="24" cy="21" r="7" fill="#f472b6"/>
      <text x="42" y="27" font-family="-apple-system, sans-serif" font-size="16" font-weight="700" fill="#fbcfe8">HEALTH CLUB • ফেটাল ডেভেলপমেন্ট গাইডলাইন</text>
    </g>

    <g transform="translate(970, 50)">
      <rect width="230" height="42" rx="21" fill="#38bdf8" fill-opacity="0.2" stroke="#38bdf8" stroke-width="1.5"/>
      <text x="115" y="27" font-family="-apple-system, sans-serif" font-size="15" font-weight="700" fill="#bae6fd" text-anchor="middle">প্রেগন্যান্সি ক্যালকুলেটর যুক্ত</text>
    </g>

    <!-- Main Title -->
    <text x="80" y="155" font-family="'Noto Sans Bengali', -apple-system, sans-serif" font-size="44" font-weight="800" fill="#ffffff" letter-spacing="-0.5">
      সপ্তাহভিত্তিক গর্ভকালীন পরিবর্তন ও শিশুর বিকাশ
    </text>

    <!-- Subtitle -->
    <text x="80" y="200" font-family="'Noto Sans Bengali', -apple-system, sans-serif" font-size="22" font-weight="500" fill="#cbd5e1">
      ১ থেকে ৪০ সপ্তাহের পূর্ণাঙ্গ বৃদ্ধি চার্ট • অঙ্গ গঠন • কিক কাউন্ট ও সোনোলজি ক্যালেন্ডার
    </text>

    <!-- 4 Gestational Phase Cards -->
    <!-- Card 1: Weeks 1-8 -->
    <g transform="translate(80, 240)">
      <rect width="265" height="380" rx="20" fill="url(#phaseGrad1)" stroke="#38bdf8" stroke-opacity="0.3" stroke-width="1.5"/>
      <rect x="20" y="20" width="105" height="28" rx="14" fill="#38bdf8" fill-opacity="0.25"/>
      <text x="72" y="39" font-family="-apple-system, sans-serif" font-size="13" font-weight="700" fill="#7dd3fc" text-anchor="middle">১ - ৮ সপ্তাহ</text>
      
      <text x="20" y="85" font-family="'Noto Sans Bengali', sans-serif" font-size="20" font-weight="700" fill="#ffffff">ভ্রূণ ও হৃদস্পন্দন</text>
      <text x="20" y="112" font-family="'Noto Sans Bengali', sans-serif" font-size="14" font-weight="500" fill="#7dd3fc">আকার: পোস্তদানা থেকে শিম</text>

      <line x1="20" y1="130" x2="245" y2="130" stroke="#38bdf8" stroke-opacity="0.2"/>

      <text x="20" y="165" font-family="'Noto Sans Bengali', sans-serif" font-size="14" fill="#e2e8f0">• ব্লাস্টোসিস্ট ইমপ্লান্টেশন</text>
      <text x="20" y="198" font-family="'Noto Sans Bengali', sans-serif" font-size="14" fill="#e2e8f0">• ৫-৬ সপ্তাহে হার্টবিট শুরু</text>
      <text x="20" y="231" font-family="'Noto Sans Bengali', sans-serif" font-size="14" fill="#e2e8f0">• নিউরাল টিউব ও ব্রেন গঠন</text>
      <text x="20" y="264" font-family="'Noto Sans Bengali', sans-serif" font-size="14" fill="#e2e8f0">• হাত-পায়ের কুঁড়ি তৈরি</text>
      <text x="20" y="297" font-family="'Noto Sans Bengali', sans-serif" font-size="14" fill="#e2e8f0">• ডেটিং ইউএসজি পরীক্ষা</text>

      <rect x="20" y="340" width="225" height="24" rx="6" fill="#38bdf8" fill-opacity="0.15"/>
      <text x="132" y="357" font-family="'Noto Sans Bengali', sans-serif" font-size="12" font-weight="600" fill="#7dd3fc" text-anchor="middle">অর্গানোজেনেসিস পর্ব</text>
    </g>

    <!-- Card 2: Weeks 9-16 -->
    <g transform="translate(365, 240)">
      <rect width="265" height="380" rx="20" fill="url(#phaseGrad2)" stroke="#ec4899" stroke-opacity="0.3" stroke-width="1.5"/>
      <rect x="20" y="20" width="105" height="28" rx="14" fill="#ec4899" fill-opacity="0.25"/>
      <text x="72" y="39" font-family="-apple-system, sans-serif" font-size="13" font-weight="700" fill="#f472b6" text-anchor="middle">৯ - ১৬ সপ্তাহ</text>
      
      <text x="20" y="85" font-family="'Noto Sans Bengali', sans-serif" font-size="20" font-weight="700" fill="#ffffff">অবয়ব ও পেশির টান</text>
      <text x="20" y="112" font-family="'Noto Sans Bengali', sans-serif" font-size="14" font-weight="500" fill="#f472b6">আকার: বরই থেকে অ্যাভোকাডো</text>

      <line x1="20" y1="130" x2="245" y2="130" stroke="#ec4899" stroke-opacity="0.2"/>

      <text x="20" y="165" font-family="'Noto Sans Bengali', sans-serif" font-size="14" fill="#e2e8f0">• আঙুল, নখ ও মুখাবয়ব তৈরি</text>
      <text x="20" y="198" font-family="'Noto Sans Bengali', sans-serif" font-size="14" fill="#e2e8f0">• অ্যামনিওটিক ফ্লুইড গিলে ফেলা</text>
      <text x="20" y="231" font-family="'Noto Sans Bengali', sans-serif" font-size="14" fill="#e2e8f0">• জেন্ডার ও বাহ্যিক অঙ্গ গঠন</text>
      <text x="20" y="264" font-family="'Noto Sans Bengali', sans-serif" font-size="14" fill="#e2e8f0">• আঙ্গুল চোষার রিফ্লেক্স</text>
      <text x="20" y="297" font-family="'Noto Sans Bengali', sans-serif" font-size="14" fill="#e2e8f0">• মর্নিং সিকনেস উপশম</text>

      <rect x="20" y="340" width="225" height="24" rx="6" fill="#ec4899" fill-opacity="0.15"/>
      <text x="132" y="357" font-family="'Noto Sans Bengali', sans-serif" font-size="12" font-weight="600" fill="#f472b6" text-anchor="middle">ফেটাল স্টেজ শুরু</text>
    </g>

    <!-- Card 3: Weeks 17-27 -->
    <g transform="translate(650, 240)">
      <rect width="265" height="380" rx="20" fill="url(#phaseGrad3)" stroke="#a855f7" stroke-opacity="0.3" stroke-width="1.5"/>
      <rect x="20" y="20" width="105" height="28" rx="14" fill="#a855f7" fill-opacity="0.25"/>
      <text x="72" y="39" font-family="-apple-system, sans-serif" font-size="13" font-weight="700" fill="#c084fc" text-anchor="middle">১৭ - ২৭ সপ্তাহ</text>
      
      <text x="20" y="85" font-family="'Noto Sans Bengali', sans-serif" font-size="20" font-weight="700" fill="#ffffff">কুইকেনিং ও স্ক্যান</text>
      <text x="20" y="112" font-family="'Noto Sans Bengali', sans-serif" font-size="14" font-weight="500" fill="#c084fc">আকার: কলা থেকে ভুট্টা</text>

      <line x1="20" y1="130" x2="245" y2="130" stroke="#a855f7" stroke-opacity="0.2"/>

      <text x="20" y="165" font-family="'Noto Sans Bengali', sans-serif" font-size="14" fill="#e2e8f0">• ১৮-২০ সপ্তাহে প্রথম নড়াচড়া</text>
      <text x="20" y="198" font-family="'Noto Sans Bengali', sans-serif" font-size="14" fill="#e2e8f0">• ৪ডি অ্যানোমালি স্ক্যান (১৮-২২)</text>
      <text x="20" y="231" font-family="'Noto Sans Bengali', sans-serif" font-size="14" fill="#e2e8f0">• মায়ের কণ্ঠস্বরে সাড়া দেওয়া</text>
      <text x="20" y="264" font-family="'Noto Sans Bengali', sans-serif" font-size="14" fill="#e2e8f0">• ২৪ সপ্তাহে ভায়াবিলিটি মাইলফলক</text>
      <text x="20" y="297" font-family="'Noto Sans Bengali', sans-serif" font-size="14" fill="#e2e8f0">• ওজিটিটি ডায়াবেটিস স্ক্রিনিং</text>

      <rect x="20" y="340" width="225" height="24" rx="6" fill="#a855f7" fill-opacity="0.15"/>
      <text x="132" y="357" font-family="'Noto Sans Bengali', sans-serif" font-size="12" font-weight="600" fill="#c084fc" text-anchor="middle">১০-৩০% মেম্বার ছাড়</text>
    </g>

    <!-- Card 4: Weeks 28-40 -->
    <g transform="translate(935, 240)">
      <rect width="265" height="380" rx="20" fill="url(#phaseGrad4)" stroke="#10b981" stroke-opacity="0.3" stroke-width="1.5"/>
      <rect x="20" y="20" width="105" height="28" rx="14" fill="#10b981" fill-opacity="0.25"/>
      <text x="72" y="39" font-family="-apple-system, sans-serif" font-size="13" font-weight="700" fill="#6ee7b7" text-anchor="middle">২৮ - ৪০ সপ্তাহ</text>
      
      <text x="20" y="85" font-family="'Noto Sans Bengali', sans-serif" font-size="20" font-weight="700" fill="#ffffff">পূর্ণাঙ্গ বিকাশ ও প্রসব</text>
      <text x="20" y="112" font-family="'Noto Sans Bengali', sans-serif" font-size="14" font-weight="500" fill="#6ee7b7">আকার: বেগুন থেকে তরমুজ</text>

      <line x1="20" y1="130" x2="245" y2="130" stroke="#10b981" stroke-opacity="0.2"/>

      <text x="20" y="165" font-family="'Noto Sans Bengali', sans-serif" font-size="14" fill="#e2e8f0">• কিক কাউন্ট (কার্ডিফ টেন চার্ট)</text>
      <text x="20" y="198" font-family="'Noto Sans Bengali', sans-serif" font-size="14" fill="#e2e8f0">• ফুসফুসের সারফ্যাক্ট্যান্ট পরিপক্বতা</text>
      <text x="20" y="231" font-family="'Noto Sans Bengali', sans-serif" font-size="14" fill="#e2e8f0">• ৩৭ সপ্তাহে ফুল-টার্ম ঘোষণা</text>
      <text x="20" y="264" font-family="'Noto Sans Bengali', sans-serif" font-size="14" fill="#e2e8f0">• স্বাভাবিক প্রসব ওটি/কেবিন বুকিং</text>
      <text x="20" y="297" font-family="'Noto Sans Bengali', sans-serif" font-size="14" fill="#e2e8f0">• ফেনী সদর গাইনি পরামর্শ</text>

      <rect x="20" y="340" width="225" height="24" rx="6" fill="#10b981" fill-opacity="0.15"/>
      <text x="132" y="357" font-family="'Noto Sans Bengali', sans-serif" font-size="12" font-weight="600" fill="#6ee7b7" text-anchor="middle">নিরাপদ মাতৃত্ব প্রস্তুতি</text>
    </g>

    <!-- Footer Trust Bar -->
    <g transform="translate(80, 650)">
      <text x="0" y="25" font-family="'Noto Sans Bengali', sans-serif" font-size="15" font-weight="600" fill="#94a3b8">
        ক্লিনিক্যাল গাইডলাইন: আমেরিকান কলেজ অব অবস্টেট্রিশিয়ান্স অ্যান্ড গাইনোকোলজিস্টস (ACOG) ও WHO
      </text>
      <text x="1120" y="25" font-family="-apple-system, sans-serif" font-size="14" font-weight="700" fill="#ec4899" text-anchor="end">
        হেলথ ক্লাব প্রেগন্যান্সি ট্র্যাকার
      </text>
    </g>
  </svg>`;

  const file1 = path.join(outputDir, 'pregnancy-trimester-care-guide.webp');
  const file2 = path.join(outputDir, 'pregnancy-week-by-week-development-guide.webp');

  await sharp(Buffer.from(svg1))
    .webp({ quality: 90, effort: 6 })
    .toFile(file1);
  console.log(`✅ Generated ${file1} (${(fs.statSync(file1).size / 1024).toFixed(1)} KB)`);

  await sharp(Buffer.from(svg2))
    .webp({ quality: 90, effort: 6 })
    .toFile(file2);
  console.log(`✅ Generated ${file2} (${(fs.statSync(file2).size / 1024).toFixed(1)} KB)`);
}

generateImages().catch(err => {
  console.error("Failed to generate blog images:", err);
  process.exit(1);
});

