"use client";

import { useCookieConsent } from "./CookieConsentProvider";

interface CookiePreferencesButtonProps {
  className?: string;
  label?: string;
}

export function CookiePreferencesButton({
  className = "cursor-pointer transition-colors hover:text-espresso",
  label = "Preferenze cookie",
}: CookiePreferencesButtonProps) {
  const { openPreferences } = useCookieConsent();

  return (
    <button type="button" onClick={openPreferences} className={className}>
      {label}
    </button>
  );
}
