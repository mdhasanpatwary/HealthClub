import dotenv from "dotenv";
dotenv.config();
dotenv.config({ path: ".env.local", override: true });

import fs from "fs";
import path from "path";
import { BLOG_POSTS } from "../src/data/blog/blogPosts";

const TARGET_SLUGS = [
  "feni-urine-re-culture-test-guide",
  "feni-blood-test-cbc-cost-guide",
  "feni-kidney-creatinine-urea-test-guide",
  "feni-thyroid-tsh-test-cost-guide",
  "feni-lipid-profile-cholesterol-test-guide",
  "feni-cataract-phaco-eye-surgery-cost-guide",
  "feni-endoscopy-colonoscopy-test-cost-guide",
  "feni-tonsil-adenoid-surgery-cost-guide",
  "feni-x-ray-digital-dr-cost-guide",
  "feni-cardiac-ecg-echo-ett-test-guide",
  "feni-echocardiogram-color-doppler-heart-test-guide",
];

async function sync() {
  const { prisma } = await import("../src/lib/prisma");
  const backupFile = path.resolve(process.cwd(), "backups/blog_posts_backup_2026-10-18.json");
  const raw = fs.readFileSync(backupFile, "utf-8");
  const posts = JSON.parse(raw) as Array<Record<string, unknown>>;

  console.log(`Loaded ${posts.length} posts from backup.`);

  // Map static posts by slug
  const staticMap = new Map<string, (typeof BLOG_POSTS)[0]>();
  for (const p of BLOG_POSTS) {
    staticMap.set(p.slug.toLowerCase().trim(), p);
  }

  // Define dedicated updates for feni-echocardiogram-color-doppler-heart-test-guide
  const echoDedicated = {
    titleBn: "ফেনীতে ইকো টেস্ট খরচ ও ফি তালিকা ২০২৬: কালার ডপলার ২ডি ইকো ও সেরা হার্ট সেন্টার (১০-৩০% মেম্বার ছাড়)",
    titleEn: "2D Color Doppler Echocardiogram (Echo) Cost in Feni: Heart Labs, EF & Fees 2026",
    excerptBn: "ফেনী সদরে কালার ডপলার ২ডি ইকো টেস্ট খরচ ৳১,৫০০-৳২,৫০০। হার্টের ভাল্ব ও পাম্পিং (EF%), সেরা কার্ডিওলজিস্ট। হেলথ ক্লাবে ১০-৩০% মেম্বার ছাড় ও দ্রুত সিরিয়াল: 01886-763849।",
    excerptEn: "2D Color Doppler Echocardiogram (Echo) cost in Feni Sadar (৳1,500-৳2,500): heart valve evaluation, EF%, top cardiologists, and 10-30% Health Club member discounts: 01886-763849.",
    modifiedDate: "2026-10-21",
    geoAnswerCapsule: {
      directAnswerBn:
        "ফেনী সদর শহরের শীর্ষ কার্ডিয়াক ডায়াগনস্টিক সেন্টারে অ্যাডাল্ট ২ডি কালার ডপলার ইকোকার্ডিওগ্রাফি (Echo) পরীক্ষার নিয়মিত ফি সাধারণত ১,৫০০ থেকে ২,৫০০ টাকার মধ্যে হয়ে থাকে। ফেনী ২৫০ শয্যা জেনারেল হাসপাতালে সরকারি সাবসিডি মূল্যে মাত্র ২৫০ থেকে ৪০০ টাকার টিকিটে ইকো টেস্ট করানো সম্ভব। হৃদযন্ত্রের পেশির পাম্পিং সক্ষমতা (Ejection Fraction - EF) এবং হার্টের ভাল্বের লিকেজ বা সংকীর্ণতা নির্ণয়ে ইকো অপরিহার্য। হেলথ ক্লাবের নিবন্ধিত কার্ডধারীরা ফেনী সদরের অনুমোদিত পার্টনার কার্ডিয়াক সেন্টারে কালার ডপলার ইকোসহ সকল পরীক্ষায় সরাসরি ১০% থেকে ৩০% মেম্বার ছাড় সুবিধা পান (হটলাইন: 01886-763849)।",
      directAnswerEn:
        "2D Color Doppler Echocardiogram (Echo) in Feni Sadar typically costs ৳1,500 - ৳2,500 across private heart centers. Feni Sadar Hospital offers government subsidized Echo testing at ৳250 - ৳400. Health Club verified members receive 10-30% direct discounts across contracted partner labs in Feni Sadar.",
      quickTakeawaysBn: [
        "কালার ডপলার ২ডি ইকো টেস্ট ফি: ১,৫০০ - ২,৫০০ টাকা (রিপোর্ট পেতে সময় লাগে ৩০-৪৫ মিনিট)।",
        "সরকারি হাসপাতালে ইকো ফি: ২৫০ - ৪০০ টাকা (ফেনী ২৫০ শয্যা জেনারেল হাসপাতাল)।",
        "ইকো কেন জরুরি: হার্টের পাম্পিং ক্ষমতা (EF%) এবং ভাল্বের লিকেজ/সংকীর্ণতা সুনির্দিষ্টভাবে পরিমাপে।",
        "ফেনী সদরের পার্টনার ল্যাবগুলোতে হেলথ ক্লাব মেম্বারদের জন্য ১০-৩০% সরাসরি ছাড় প্রযোজ্য (হটলাইন: 01886-763849)।",
      ],
      referenceFees: [
        {
          serviceNameBn: "2D Color Doppler Echocardiogram",
          regularPriceRangeBn: "৳১,৫০০ - ৳২,৫০০",
          discountBadgeBn: "১০-৩০% মেম্বার ছাড়",
        },
        {
          serviceNameBn: "Government Hospital 2D Echo",
          regularPriceRangeBn: "৳২৫০ - ৳৪০০",
          discountBadgeBn: "১০-৩০% মেম্বার ছাড়",
        },
        {
          serviceNameBn: "12-Lead Digital ECG",
          regularPriceRangeBn: "৳৩০০ - ৳৫০০",
          discountBadgeBn: "১০-৩০% মেম্বার ছাড়",
        },
        {
          serviceNameBn: "Treadmill ETT Test",
          regularPriceRangeBn: "৳২,৫০০ - ৳৪,০০০",
          discountBadgeBn: "১০-৩০% মেম্বার ছাড়",
        },
      ],
      verifiedNoteBn:
        "ফেনী সদরে স্বাস্থ্যসেবা গ্রহণে হেলথ ক্লাব কার্ড প্রদর্শন করে পার্টনার ল্যাবে ১০-৩০% মেম্বার ছাড় এবং দ্রুত সিরিয়াল নিশ্চিত করতে ডায়াল করুন 01886-763849।",
    },
    introFirstParagraph:
      "ফেনী সদর শহরের শীর্ষ কার্ডিয়াক ডায়াগনস্টিক সেন্টারে অ্যাডাল্ট ২ডি কালার ডপলার ইকোকার্ডিওগ্রাফি (Echo) পরীক্ষার নিয়মিত ফি সাধারণত ১,৫০০ থেকে ২,৫০০ টাকার মধ্যে হয়ে থাকে এবং ফেনী ২৫০ শয্যা জেনারেল হাসপাতালে সরকারি সাবসিডি মূল্যে মাত্র ২৫০ থেকে ৪০০ টাকার টিকিটে ইকো টেস্ট করানো সম্ভব। ইকোকার্ডিওগ্রাফি হলো উচ্চ-কম্পাঙ্কের শব্দতরঙ্গ (Ultrasound) ব্যবহার করে মানবদেহের হৃদপিণ্ডের জীবন্ত ছবি এবং রক্তপ্রবাহ প্রত্যক্ষ করার একটি সম্পূর্ণ ব্যথাহীন পরীক্ষা। সাধারণ ইসিজি যেখানে শুধুমাত্র হার্টের বৈদ্যুতিক রিদম প্রদর্শন করে, সেখানে কালার ডপলার ২ডি ইকো হার্টের চেম্বারের গঠন ও পাম্পিং ক্ষমতা (EF%) নিখুঁতভাবে তুলে ধরে। হেলথ ক্লাবের মেম্বার কার্ডে পার্টনার ল্যাবে ১০-৩০% মেম্বার ছাড় পাওয়া যায় (হটলাইন: 01886-763849)।",
  };

  let updatedCount = 0;
  for (const post of posts) {
    const slug = (post.slug as string)?.toLowerCase().trim();
    if (!TARGET_SLUGS.includes(slug)) continue;

    if (slug === "feni-echocardiogram-color-doppler-heart-test-guide") {
      post.titleBn = echoDedicated.titleBn;
      post.titleEn = echoDedicated.titleEn;
      post.excerptBn = echoDedicated.excerptBn;
      post.excerptEn = echoDedicated.excerptEn;
      post.modifiedDate = echoDedicated.modifiedDate;
      post.geoAnswerCapsule = echoDedicated.geoAnswerCapsule;
      if (Array.isArray(post.introParagraphsBn) && post.introParagraphsBn.length > 0) {
        post.introParagraphsBn[0] = echoDedicated.introFirstParagraph;
      }
      updatedCount++;
      console.log(`Updated dedicated echo post: ${slug}`);
      continue;
    }

    const staticPost = staticMap.get(slug);
    if (!staticPost) {
      console.warn(`Static post not found for slug: ${slug}`);
      continue;
    }

    post.titleBn = staticPost.titleBn;
    post.titleEn = staticPost.titleEn;
    post.excerptBn = staticPost.excerptBn;
    post.excerptEn = staticPost.excerptEn;
    post.modifiedDate = staticPost.modifiedDate;
    if (staticPost.geoAnswerCapsule) {
      post.geoAnswerCapsule = staticPost.geoAnswerCapsule;
    }
    if (staticPost.diagnosticTestPricingBn) {
      post.diagnosticTestPricingBn = staticPost.diagnosticTestPricingBn;
    }
    if (staticPost.faqs) {
      post.faqs = staticPost.faqs;
    }
    if (staticPost.introParagraphsBn && staticPost.introParagraphsBn.length > 0) {
      if (Array.isArray(post.introParagraphsBn) && post.introParagraphsBn.length > 0) {
        post.introParagraphsBn[0] = staticPost.introParagraphsBn[0];
      } else {
        post.introParagraphsBn = staticPost.introParagraphsBn;
      }
    }

    updatedCount++;
    console.log(`Updated from static: ${slug}`);
  }

  console.log(`Writing back ${updatedCount} updated target posts to backup file...`);
  for (const post of posts) {
    const slug = (post.slug as string)?.toLowerCase().trim();
    if (!TARGET_SLUGS.includes(slug)) continue;

    const contentPayloadObj =
      typeof post.contentPayload === "object" && post.contentPayload !== null
        ? (post.contentPayload as Record<string, unknown>)
        : {};

    post.contentPayload = {
      ...contentPayloadObj,
      titleBn: post.titleBn,
      titleEn: post.titleEn,
      excerptBn: post.excerptBn,
      excerptEn: post.excerptEn,
      modifiedDate: post.modifiedDate,
      introParagraphsBn: post.introParagraphsBn,
      geoAnswerCapsule: post.geoAnswerCapsule,
      diagnosticTestPricingBn: post.diagnosticTestPricingBn,
      faqs: post.faqs,
    };
  }

  fs.writeFileSync(backupFile, JSON.stringify(posts, null, 2), "utf-8");

  console.log("Syncing updated target posts directly to PostgreSQL database via Prisma...");
  const ALLOWED_COLUMNS = [
    "slug",
    "titleBn",
    "titleEn",
    "excerptBn",
    "excerptEn",
    "category",
    "categoryNameBn",
    "categoryNameEn",
    "publishedDate",
    "modifiedDate",
    "readTimeBn",
    "readTimeEn",
    "coverImage",
    "coverImageAlt",
    "author",
    "hospitalCount",
    "facilityCount",
    "facilityLabelBn",
    "facilityLabelEn",
    "keyHighlightsBn",
    "introParagraphsBn",
    "diagnosticComparisonTable",
    "diagnosticCenters",
    "diagnosticTestPricingBn",
    "bookingGuideBn",
    "selectionGuideBn",
    "faqs",
    "relatedSlugs",
    "metaKeywords",
    "tags",
    "contentPayload",
  ];

  for (const slug of TARGET_SLUGS) {
    const postObj = posts.find((p) => (p.slug as string)?.toLowerCase().trim() === slug);
    if (!postObj) continue;

    const dataToSave: Record<string, unknown> = {};
    for (const col of ALLOWED_COLUMNS) {
      if (col in postObj) {
        dataToSave[col] = postObj[col];
      }
    }
    dataToSave.slug = slug;

    await prisma.blogPost.upsert({
      where: { slug },
      update: dataToSave,
      create: dataToSave as never,
    });
    console.log(`Synced DB record for: ${slug}`);
  }

  console.log("All target posts synchronized successfully!");
  await prisma.$disconnect();
}

sync()
  .catch((err) => {
    console.error("Sync error:", err);
    process.exit(1);
  });
