"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";

export interface CookieConsentState {
  necessary: true;
  externalMaps: boolean;
  decidedAt: string;
}

interface CookieConsentContextValue {
  consent: CookieConsentState | null;
  hasMounted: boolean;
  isBannerVisible: boolean;
  isPreferencesOpen: boolean;
  acceptAll: () => void;
  rejectNonEssential: () => void;
  savePreferences: (externalMaps: boolean) => void;
  openPreferences: () => void;
  closePreferences: () => void;
}

const STORAGE_KEY = "localino_cookie_consent_v1";
const COOKIE_NAME = "localino_cookie_consent";
const MAX_AGE_SECONDS = 60 * 60 * 24 * 180; // 180 giorni (Linee Guida Garante Privacy)

const CookieConsentContext = createContext<CookieConsentContextValue | null>(
  null
);

function persistConsent(state: CookieConsentState) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignora errori in modalità navigazione privata restrittiva
  }

  try {
    const encoded = encodeURIComponent(
      JSON.stringify({
        necessary: true,
        externalMaps: state.externalMaps,
      })
    );
    document.cookie = `${COOKIE_NAME}=${encoded}; Max-Age=${MAX_AGE_SECONDS}; Path=/; SameSite=Lax`;
  } catch {
    // Fallback silenzioso
  }
}

function readStoredConsent(): CookieConsentState | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<CookieConsentState>;
    if (typeof parsed.externalMaps === "boolean") {
      return {
        necessary: true,
        externalMaps: parsed.externalMaps,
        decidedAt:
          typeof parsed.decidedAt === "string"
            ? parsed.decidedAt
            : new Date().toISOString(),
      };
    }
  } catch {
    return null;
  }
  return null;
}

export function CookieConsentProvider({ children }: { children: ReactNode }) {
  const [hasMounted, setHasMounted] = useState(false);
  const [consent, setConsent] = useState<CookieConsentState | null>(null);
  const [isPreferencesOpen, setIsPreferencesOpen] = useState(false);

  useEffect(() => {
    setConsent(readStoredConsent());
    setHasMounted(true);
  }, []);

  const savePreferences = useCallback((externalMaps: boolean) => {
    const next: CookieConsentState = {
      necessary: true,
      externalMaps,
      decidedAt: new Date().toISOString(),
    };
    setConsent(next);
    persistConsent(next);
    setIsPreferencesOpen(false);
  }, []);

  const acceptAll = useCallback(() => {
    savePreferences(true);
  }, [savePreferences]);

  const rejectNonEssential = useCallback(() => {
    savePreferences(false);
  }, [savePreferences]);

  const openPreferences = useCallback(() => {
    setIsPreferencesOpen(true);
  }, []);

  const closePreferences = useCallback(() => {
    setIsPreferencesOpen(false);
  }, []);

  const isBannerVisible = hasMounted && consent === null && !isPreferencesOpen;

  return (
    <CookieConsentContext.Provider
      value={{
        consent,
        hasMounted,
        isBannerVisible,
        isPreferencesOpen,
        acceptAll,
        rejectNonEssential,
        savePreferences,
        openPreferences,
        closePreferences,
      }}
    >
      {children}
    </CookieConsentContext.Provider>
  );
}

export function useCookieConsent() {
  const ctx = useContext(CookieConsentContext);
  if (!ctx) {
    throw new Error(
      "useCookieConsent deve essere usato dentro CookieConsentProvider"
    );
  }
  return ctx;
}
