import { Member, Partner } from "./db";
import { safeStorage, safeIndexedDB } from "@/lib/safeStorage";
import { logoutMemberAction } from "@/app/actions/memberAuthActions";

const isClient = typeof window !== "undefined";

const KEYS = {
  CURRENT_USER: "hc_current_user",
  CURRENT_PARTNER: "hc_current_partner",
  CURRENT_STAFF: "hc_current_staff",
  IMPERSONATOR_ADMIN: "hc_impersonator_admin",
};

export interface StaffSessionUser {
  id: string;
  name: string;
  deskName: string;
  role: string;
  username: string;
}

export const authStore = {
  getCurrentUser(): Member | null {
    return safeStorage.getItem<Member | null>(KEYS.CURRENT_USER, null);
  },

  setCurrentUser(user: Member): void {
    if (isClient) {
      safeStorage.removeItem(KEYS.CURRENT_PARTNER);
      safeStorage.removeItem(KEYS.CURRENT_STAFF);
      safeStorage.setItem(KEYS.CURRENT_USER, user);
      window.dispatchEvent(new Event("auth-change"));
    }
  },

  clearCurrentUser(): void {
    if (isClient) {
      safeStorage.removeItem(KEYS.CURRENT_USER);
      safeIndexedDB.removeItem("hc_offline_member_card").catch(() => {});
      window.dispatchEvent(new Event("auth-change"));
    }
  },

  async logout(): Promise<void> {
    if (isClient) {
      safeStorage.removeItem(KEYS.CURRENT_USER);
      safeIndexedDB.removeItem("hc_offline_member_card").catch(() => {});
      const admin = this.getImpersonatorAdmin();
      if (admin) {
        this.clearImpersonatorAdmin();
        safeStorage.setItem(KEYS.CURRENT_USER, admin);
      }
      window.dispatchEvent(new Event("auth-change"));
    }
    try {
      await logoutMemberAction(); // Clear server cookie session (or revert if impersonating)
    } catch {
      // Ignore client-side cookie clearance errors
    }
  },

  getCurrentPartner(): Partner | null {
    return safeStorage.getItem<Partner | null>(KEYS.CURRENT_PARTNER, null);
  },

  saveImpersonatorAdmin(admin: Member): void {
    if (isClient) {
      safeStorage.setItem(KEYS.IMPERSONATOR_ADMIN, admin);
    }
  },

  getImpersonatorAdmin(): Member | null {
    return safeStorage.getItem<Member | null>(KEYS.IMPERSONATOR_ADMIN, null);
  },

  clearImpersonatorAdmin(): void {
    if (isClient) {
      safeStorage.removeItem(KEYS.IMPERSONATOR_ADMIN);
    }
  },

  clearCurrentPartner(): void {
    if (isClient) {
      safeStorage.removeItem(KEYS.CURRENT_PARTNER);
      safeStorage.removeItem(KEYS.CURRENT_STAFF);
      window.dispatchEvent(new Event("auth-change"));
    }
  },

  setCurrentPartner(partner: Partner): void {
    if (isClient) {
      safeStorage.removeItem(KEYS.CURRENT_USER);
      safeStorage.setItem(KEYS.CURRENT_PARTNER, partner);
      window.dispatchEvent(new Event("auth-change"));
    }
  },

  getCurrentStaff(): StaffSessionUser | null {
    return safeStorage.getItem<StaffSessionUser | null>(KEYS.CURRENT_STAFF, null);
  },

  setCurrentStaff(staff: StaffSessionUser | null): void {
    if (isClient) {
      if (staff) {
        safeStorage.setItem(KEYS.CURRENT_STAFF, staff);
      } else {
        safeStorage.removeItem(KEYS.CURRENT_STAFF);
      }
      window.dispatchEvent(new Event("auth-change"));
    }
  },

  async logoutPartner(): Promise<void> {
    if (isClient) {
      safeStorage.removeItem(KEYS.CURRENT_PARTNER);
      safeStorage.removeItem(KEYS.CURRENT_STAFF);
      const admin = this.getImpersonatorAdmin();
      if (admin) {
        this.clearImpersonatorAdmin();
        safeStorage.setItem(KEYS.CURRENT_USER, admin);
      }
      window.dispatchEvent(new Event("auth-change"));
    }
    try {
      await logoutMemberAction(); // Clear server cookie session (or revert if impersonating)
    } catch {
      // Ignore client-side cookie clearance errors
    }
  },
};
