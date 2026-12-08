"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { X } from "lucide-react";
import { useCookieConsent } from "./CookieConsentProvider";

export function CookieBanner() {
  const {
    consent,
    isBannerVisible,
    isPreferencesOpen,
    acceptAll,
    rejectNonEssential,
    savePreferences,
    openPreferences,
    closePreferences,
  } = useCookieConsent();

  const [mapsEnabled, setMapsEnabled] = useState(false);

  useEffect(() => {
    if (isPreferencesOpen) {
      setMapsEnabled(Boolean(consent?.externalMaps));
    }
  }, [isPreferencesOpen, consent]);

  useEffect(() => {
    if (!isPreferencesOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closePreferences();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isPreferencesOpen, closePreferences]);

  if (!isBannerVisible && !isPreferencesOpen) {
    return null;
  }

  return (
    <>
      {/* Banner iniziale conforme alle Linee Guida Garante Privacy 10 giugno 2021 */}
      {isBannerVisible && (
        <aside
          role="region"
          aria-label="Informativa sui cookie"
          className="fixed inset-x-4 bottom-4 z-[60] mx-auto max-w-[820px] border border-sand bg-cream p-5 text-espresso shadow-[0_12px_40px_rgba(41,35,31,0.16)] sm:inset-x-6 sm:bottom-6 sm:p-6"
        >
          <div className="flex items-start justify-between gap-4">
            <div className="space-y-2">
              <p className="font-serif text-xl text-espresso">
                Preferenze sulla privacy
              </p>
              <p className="text-sm leading-relaxed font-light text-espresso-muted">
                Questo sito utilizza cookie tecnici necessari al funzionamento e,
                solo previo tuo consenso, contenuti esterni di Google Maps per
                mostrare la mappa interattiva. Non utilizziamo cookie di
                profilazione pubblicitaria. Puoi consultare la{" "}
                <Link
                  href="/cookie-policy"
                  className="font-normal text-espresso underline decoration-sand underline-offset-4 hover:text-terracotta"
                >
                  Cookie Policy
                </Link>{" "}
                e la{" "}
                <Link
                  href="/privacy-policy"
                  className="font-normal text-espresso underline decoration-sand underline-offset-4 hover:text-terracotta"
                >
                  Privacy Policy
                </Link>
                .
              </p>
            </div>

            {/* Chiusura con X = mantiene le impostazioni di default (solo cookie necessari) */}
            <button
              type="button"
              onClick={rejectNonEssential}
              aria-label="Chiudi mantenendo solo i cookie tecnici necessari"
              className="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center border border-sand text-espresso-muted transition-colors hover:border-espresso hover:text-espresso"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="mt-5 flex flex-col gap-2.5 sm:flex-row sm:items-center sm:justify-end">
            <button
              type="button"
              onClick={openPreferences}
              className="cursor-pointer px-4 py-2.5 text-xs font-medium uppercase tracking-[0.14em] text-espresso-muted underline decoration-sand underline-offset-4 transition-colors hover:text-espresso sm:mr-auto sm:px-0"
            >
              Personalizza
            </button>

            <button
              type="button"
              onClick={rejectNonEssential}
              className="cursor-pointer border border-espresso bg-cream px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-espresso transition-colors hover:bg-cream-dark"
            >
              Rifiuta
            </button>

            <button
              type="button"
              onClick={acceptAll}
              className="cursor-pointer border border-espresso bg-espresso px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-cream transition-colors hover:border-terracotta hover:bg-terracotta"
            >
              Accetta
            </button>
          </div>
        </aside>
      )}

      {/* Pannello granulare di personalizzazione */}
      {isPreferencesOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="cookie-preferences-title"
          className="fixed inset-0 z-[70] flex items-center justify-center bg-espresso/60 p-4 backdrop-blur-xs"
          onClick={(e) => {
            if (e.target === e.currentTarget) closePreferences();
          }}
        >
          <div className="w-full max-w-lg border border-sand bg-cream p-6 text-espresso shadow-2xl sm:p-8">
            <div className="flex items-start justify-between gap-4 border-b border-sand pb-4">
              <div>
                <h2
                  id="cookie-preferences-title"
                  className="font-serif text-2xl text-espresso"
                >
                  Preferenze cookie
                </h2>
                <p className="mt-1 text-xs text-espresso-muted">
                  Scegli quali categorie autorizzare. Puoi modificare la scelta
                  in qualsiasi momento dal footer.
                </p>
              </div>
              <button
                type="button"
                onClick={closePreferences}
                aria-label="Chiudi preferenze cookie"
                className="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center border border-sand text-espresso-muted transition-colors hover:border-espresso hover:text-espresso"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="divide-y divide-sand py-2">
              {/* Necessari */}
              <div className="flex items-start justify-between gap-4 py-4">
                <div>
                  <p className="text-sm font-medium text-espresso">
                    Cookie tecnici necessari
                  </p>
                  <p className="mt-1 text-xs leading-relaxed font-light text-espresso-muted">
                    Indispensabili per il corretto funzionamento del sito e per
                    memorizzare le tue preferenze di consenso (durata 180
                    giorni). Non richiedono consenso.
                  </p>
                </div>
                <span className="shrink-0 text-[0.7rem] font-medium uppercase tracking-[0.14em] text-olive">
                  Sempre attivi
                </span>
              </div>

              {/* Google Maps */}
              <div className="flex items-start justify-between gap-4 py-4">
                <div>
                  <label
                    htmlFor="toggle-google-maps"
                    className="cursor-pointer text-sm font-medium text-espresso"
                  >
                    Contenuti esterni (Google Maps)
                  </label>
                  <p className="mt-1 text-xs leading-relaxed font-light text-espresso-muted">
                    Consente il caricamento della mappa interattiva di Google
                    Maps nella sezione Dove siamo. L&apos;attivazione comporta
                    la trasmissione dell&apos;indirizzo IP ai server di Google.
                  </p>
                </div>
                <input
                  id="toggle-google-maps"
                  type="checkbox"
                  checked={mapsEnabled}
                  onChange={(e) => setMapsEnabled(e.target.checked)}
                  className="mt-1 h-5 w-5 shrink-0 cursor-pointer accent-terracotta"
                />
              </div>
            </div>

            <div className="mt-5 flex flex-col gap-2.5 border-t border-sand pt-5 sm:flex-row sm:justify-end">
              <button
                type="button"
                onClick={rejectNonEssential}
                className="cursor-pointer border border-espresso bg-cream px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-espresso transition-colors hover:bg-cream-dark"
              >
                Solo necessari
              </button>
              <button
                type="button"
                onClick={() => savePreferences(mapsEnabled)}
                className="cursor-pointer border border-espresso bg-espresso px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-cream transition-colors hover:border-terracotta hover:bg-terracotta"
              >
                Salva preferenze
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
