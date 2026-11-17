import { BlogPost } from "@/types/blog";
import { BlogTocItem, BlogTocDoctorGroup } from "../components/BlogTableOfContents";

export interface BlogTocExtractedData {
  hospitals?: BlogTocItem[];
  doctorGroups?: BlogTocDoctorGroup[];
  diagnosticCenters?: BlogTocItem[];
  dentalClinics?: BlogTocItem[];
  physiotherapyCenters?: BlogTocItem[];
  pharmacies?: BlogTocItem[];
  bloodBanks?: BlogTocItem[];
  ambulances?: BlogTocItem[];
}

/**
 * Lightweight TOC projection for blog detail views.
 * Strips heavy prose paragraphs, hospital facilities, reviews, and test tables from client flight payloads.
 */
export function extractBlogTocData(post: BlogPost): BlogTocExtractedData {
  return {
    hospitals: post.hospitals?.map((h) => ({ rank: h.rank, nameBn: h.nameBn })),
    doctorGroups: post.doctorGroups?.map((g) => ({
      department: g.department,
      departmentNameBn: g.departmentNameBn,
      categoryTitleBn: (g as { categoryTitleBn?: string }).categoryTitleBn,
      titleBn: (g as { titleBn?: string }).titleBn,
      specialtyNameBn: (g as { specialtyNameBn?: string }).specialtyNameBn,
      specialtyId: (g as { specialtyId?: string }).specialtyId,
      doctors: g.doctors ? Array.from({ length: g.doctors.length }) : [],
    })),
    diagnosticCenters: post.diagnosticCenters?.map((d) => ({ rank: d.rank, nameBn: d.nameBn })),
    dentalClinics: post.dentalClinics?.map((c) => ({ rank: c.rank, nameBn: c.nameBn })),
    physiotherapyCenters: post.physiotherapyCenters?.map((c) => ({ rank: c.rank, nameBn: c.nameBn })),
    pharmacies: post.pharmacies?.map((p) => ({ rank: p.rank, nameBn: p.nameBn })),
    bloodBanks: post.bloodBanks?.map((b) => ({ rank: b.rank, nameBn: b.nameBn })),
    ambulances: post.ambulances?.map((a) => ({ rank: a.rank, nameBn: a.nameBn })),
  };
}
