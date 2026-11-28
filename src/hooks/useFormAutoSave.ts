"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import type { UseFormReset, UseFormWatch, FieldValues, DefaultValues } from "react-hook-form";
import { safeStorage } from "@/lib/safeStorage";
import { toast } from "sonner";

export interface UseFormAutoSaveOptions<T extends FieldValues> {
  formKey: string;
  watch: UseFormWatch<T>;
  reset: UseFormReset<T>;
  defaultValues?: DefaultValues<T>;
  debounceMs?: number;
  notifyOnRestore?: boolean;
}

export interface UseFormAutoSaveReturn {
  clearDraft: () => void;
  isDraftSaved: boolean;
  hasRestoredDraft: boolean;
}

/**
 * Custom hook to automatically save form state into safe sessionStorage
 * and restore it seamlessly on page reload, browser back, or network drop.
 */
export function useFormAutoSave<T extends FieldValues>({
  formKey,
  watch,
  reset,
  defaultValues,
  debounceMs = 800,
  notifyOnRestore = true,
}: UseFormAutoSaveOptions<T>): UseFormAutoSaveReturn {
  const [isDraftSaved, setIsDraftSaved] = useState(false);
  const [hasRestoredDraft, setHasRestoredDraft] = useState(false);
  const storageKey = `draft_form_${formKey}`;
  const isInitialMount = useRef(true);

  // 1. Restore draft on mount
  useEffect(() => {
    if (typeof window === "undefined") return;

    try {
      const savedDraft = safeStorage.getSessionItem<Partial<T> | null>(storageKey, null);
      if (savedDraft && typeof savedDraft === "object") {
        // Verify if draft contains meaningful filled values (e.g. non-empty strings or non-empty arrays)
        const hasMeaningfulContent = Object.entries(savedDraft).some(([key, val]) => {
          if (typeof val === "string" && val.trim().length > 0) {
            const def = defaultValues ? (defaultValues as Record<string, unknown>)[key] : undefined;
            return val !== def;
          }
          if (Array.isArray(val) && val.length > 0) return true;
          return false;
        });

        if (hasMeaningfulContent) {
          reset({
            ...(defaultValues as T),
            ...savedDraft,
          });
          queueMicrotask(() => {
            setHasRestoredDraft(true);
            setIsDraftSaved(true);
          });

          if (notifyOnRestore) {
            toast.info("পূর্বের ড্রাফট থেকে ফর্মের তথ্য পুনরুদ্ধার করা হয়েছে।", {
              id: `draft-restore-${formKey}`,
              duration: 4000,
            });
          }
        }
      }
    } catch {
      // Storage parsing errors ignored
    }
  }, [storageKey, reset, defaultValues, notifyOnRestore, formKey]);

  // 2. Debounced auto-save on form change
  useEffect(() => {
    let timeoutId: NodeJS.Timeout | null = null;

    const subscription = watch((values) => {
      // Skip the immediate initial mount render
      if (isInitialMount.current) {
        isInitialMount.current = false;
        return;
      }

      if (timeoutId) {
        clearTimeout(timeoutId);
      }

      timeoutId = setTimeout(() => {
        try {
          safeStorage.setSessionItem(storageKey, values);
          setIsDraftSaved(true);
        } catch {
          // Ignore quota/sessionStorage errors
        }
      }, debounceMs);
    });

    return () => {
      subscription.unsubscribe();
      if (timeoutId) clearTimeout(timeoutId);
    };
  }, [watch, storageKey, debounceMs]);

  // 3. Clear draft helper (e.g. on successful submission)
  const clearDraft = useCallback(() => {
    safeStorage.removeSessionItem(storageKey);
    setIsDraftSaved(false);
  }, [storageKey]);

  return {
    clearDraft,
    isDraftSaved,
    hasRestoredDraft,
  };
}
