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

// In-memory session store (Deprecating persistent localStorage for sensitive auth data to prevent XSS & state drift)
let _currentUser: Member | null = null;
let _currentPartner: Partner | null = null;
let _currentStaff: StaffSessionUser | null = null;
let _impersonatorAdmin: Member | null = null;
let _hasPurgedLegacyStorage = false;

function purgeLegacyStorageOnce(): void {
  if (!isClient || _hasPurgedLegacyStorage) return;
  _hasPurgedLegacyStorage = true;
  try {
    // Purge plain localStorage objects to eliminate XSS surface area and sync drift
    safeStorage.removeItem(KEYS.CURRENT_USER);
    safeStorage.removeItem(KEYS.CURRENT_PARTNER);
    safeStorage.removeItem(KEYS.CURRENT_STAFF);
    safeStorage.removeItem(KEYS.IMPERSONATOR_ADMIN);
  } catch {
    // Ignore storage clearance errors
  }
}

export const authStore = {
  getCurrentUser(): Member | null {
    purgeLegacyStorageOnce();
    return _currentUser;
  },

  setCurrentUser(user: Member): void {
    _currentUser = user;
    _currentPartner = null;
    _currentStaff = null;
    if (isClient) {
      purgeLegacyStorageOnce();
      try {
        document.cookie = "hc_session_hint=1; path=/; max-age=604800; SameSite=Lax";
        safeStorage.setItem("hc_has_session", "1");
      } catch {}
      window.dispatchEvent(new Event("auth-change"));
    }
  },

  clearCurrentUser(): void {
    _currentUser = null;
    if (isClient) {
      purgeLegacyStorageOnce();
      try {
        document.cookie = "hc_session_hint=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT; SameSite=Lax";
        safeStorage.removeItem("hc_has_session");
      } catch {}
      safeIndexedDB.removeItem("hc_offline_member_card").catch(() => {});
      window.dispatchEvent(new Event("auth-change"));
    }
  },

  async logout(): Promise<void> {
    _currentUser = null;
    if (isClient) {
      purgeLegacyStorageOnce();
      try {
        document.cookie = "hc_session_hint=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT; SameSite=Lax";
        safeStorage.removeItem("hc_has_session");
      } catch {}
      safeIndexedDB.removeItem("hc_offline_member_card").catch(() => {});
      const admin = this.getImpersonatorAdmin();
      if (admin) {
        this.clearImpersonatorAdmin();
        _currentUser = admin;
        try {
          document.cookie = "hc_session_hint=1; path=/; max-age=604800; SameSite=Lax";
          safeStorage.setItem("hc_has_session", "1");
        } catch {}
      }
      window.dispatchEvent(new Event("auth-change"));
    }
    try {
      await logoutMemberAction(); // Clear server cookie session
    } catch {
      // Ignore client-side cookie clearance errors
    }
  },

  getCurrentPartner(): Partner | null {
    purgeLegacyStorageOnce();
    return _currentPartner;
  },

  saveImpersonatorAdmin(admin: Member): void {
    _impersonatorAdmin = admin;
  },

  getImpersonatorAdmin(): Member | null {
    return _impersonatorAdmin;
  },

  clearImpersonatorAdmin(): void {
    _impersonatorAdmin = null;
  },

  clearCurrentPartner(): void {
    _currentPartner = null;
    _currentStaff = null;
    if (isClient) {
      purgeLegacyStorageOnce();
      try {
        document.cookie = "hc_session_hint=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT; SameSite=Lax";
        safeStorage.removeItem("hc_has_session");
      } catch {}
      window.dispatchEvent(new Event("auth-change"));
    }
  },

  setCurrentPartner(partner: Partner): void {
    _currentPartner = partner;
    _currentUser = null;
    if (isClient) {
      purgeLegacyStorageOnce();
      try {
        document.cookie = "hc_session_hint=1; path=/; max-age=604800; SameSite=Lax";
        safeStorage.setItem("hc_has_session", "1");
      } catch {}
      window.dispatchEvent(new Event("auth-change"));
    }
  },

  getCurrentStaff(): StaffSessionUser | null {
    purgeLegacyStorageOnce();
    return _currentStaff;
  },

  setCurrentStaff(staff: StaffSessionUser | null): void {
    _currentStaff = staff;
    if (isClient) {
      purgeLegacyStorageOnce();
      try {
        if (staff) {
          document.cookie = "hc_session_hint=1; path=/; max-age=604800; SameSite=Lax";
          safeStorage.setItem("hc_has_session", "1");
        }
      } catch {}
      window.dispatchEvent(new Event("auth-change"));
    }
  },

  async logoutPartner(): Promise<void> {
    _currentPartner = null;
    _currentStaff = null;
    if (isClient) {
      purgeLegacyStorageOnce();
      try {
        document.cookie = "hc_session_hint=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT; SameSite=Lax";
        safeStorage.removeItem("hc_has_session");
      } catch {}
      const admin = this.getImpersonatorAdmin();
      if (admin) {
        this.clearImpersonatorAdmin();
        _currentUser = admin;
        try {
          document.cookie = "hc_session_hint=1; path=/; max-age=604800; SameSite=Lax";
          safeStorage.setItem("hc_has_session", "1");
        } catch {}
      }
      window.dispatchEvent(new Event("auth-change"));
    }
    try {
      await logoutMemberAction(); // Clear server cookie session
    } catch {
      // Ignore client-side cookie clearance errors
    }
  },
};
