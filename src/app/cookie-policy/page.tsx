import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { siteConfig } from "@/data/site";
import { Wordmark } from "@/components/Wordmark";
import { Footer } from "@/components/Footer";
import { CookiePreferencesButton } from "@/components/CookiePreferencesButton";

export const metadata: Metadata = {
  title: "Cookie Policy — Localino Bistrot Ferrara",
  description:
    "Informativa estesa sui cookie e sugli strumenti di tracciamento di Localino Bistrot ai sensi delle Linee Guida del Garante Privacy.",
  robots: {
    index: true,
    follow: true,
  },
};

export default function CookiePolicyPage() {
  return (
    <div className="min-h-screen bg-cream text-espresso">
      <header className="border-b border-sand bg-cream py-5">
        <div className="mx-auto flex max-w-[1320px] items-center justify-between px-5 sm:px-8 lg:px-12">
          <Link href="/" aria-label="Torna alla homepage — Localino Bistrot">
            <Wordmark tone="dark" size="md" />
          </Link>
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.14em] text-espresso-muted transition-colors hover:text-espresso"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Torna al sito
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-[820px] px-5 py-16 sm:px-8 sm:py-24">
        <p className="text-xs uppercase tracking-[0.18em] text-olive">
          Informativa estesa ai sensi delle Linee Guida Garante Privacy
        </p>
        <h1 className="mt-3 font-serif text-4xl leading-[1.08] font-normal text-espresso sm:text-5xl">
          Cookie Policy
        </h1>
        <p className="mt-4 text-sm text-espresso-muted">
          Ultimo aggiornamento: {siteConfig.legal.lastUpdated}
        </p>

        <div className="mt-12 space-y-10 text-[0.95rem] leading-[1.85] font-light text-espresso-muted">
          <section className="space-y-3">
            <h2 className="font-serif text-2xl font-normal text-espresso">
              1. Cosa sono i cookie
            </h2>
            <p>
              I cookie sono piccoli file di testo che i siti web inviano al
              dispositivo dell&apos;utente (computer, smartphone o tablet), dove
              vengono memorizzati per poi essere ritrasmessi agli stessi siti
              alla visita successiva. Strumenti analoghi, come il{" "}
              <code className="text-xs text-espresso">localStorage</code> del
              browser, possono svolgere funzioni tecniche simili.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="font-serif text-2xl font-normal text-espresso">
              2. Tipologie di cookie utilizzati da questo sito
            </h2>
            <p>
              Questo sito{" "}
              <strong className="font-medium text-espresso">
                non utilizza cookie di profilazione pubblicitaria né sistemi di
                analisi statistica di terze parti
              </strong>{" "}
              (come Google Analytics o pixel pubblicitari). I font tipografici
              sono ospitati localmente e non comportano richieste a server
              esterni.
            </p>

            <div className="overflow-x-auto border border-sand">
              <table className="w-full border-collapse text-left text-sm">
                <thead className="border-b border-sand bg-cream-dark/70 text-xs uppercase tracking-[0.12em] text-espresso">
                  <tr>
                    <th className="p-3.5 font-medium">Nome / Servizio</th>
                    <th className="p-3.5 font-medium">Categoria</th>
                    <th className="p-3.5 font-medium">Finalità</th>
                    <th className="p-3.5 font-medium">Durata</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-sand bg-cream">
                  <tr>
                    <td className="p-3.5 font-normal text-espresso">
                      localino_cookie_consent
                    </td>
                    <td className="p-3.5">Tecnico (prima parte)</td>
                    <td className="p-3.5">
                      Memorizza la scelta di consenso dell&apos;utente per non
                      riproporre il banner ad ogni visita.
                    </td>
                    <td className="p-3.5">180 giorni</td>
                  </tr>
                  <tr>
                    <td className="p-3.5 font-normal text-espresso">
                      Google Maps (embed)
                    </td>
                    <td className="p-3.5">Contenuto esterno (terza parte)</td>
                    <td className="p-3.5">
                      Visualizzazione della mappa interattiva nella sezione Dove
                      siamo. Bloccato per impostazione predefinita; attivo solo
                      previo consenso esplicito.
                    </td>
                    <td className="p-3.5">Secondo policy Google</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          <section className="space-y-4">
            <h2 className="font-serif text-2xl font-normal text-espresso">
              3. Gestione e revoca del consenso
            </h2>
            <p>
              Puoi modificare o revocare in qualsiasi momento le tue preferenze
              relative ai contenuti esterni di Google Maps cliccando sul
              pulsante qui sotto oppure sul link{" "}
              <strong className="font-medium text-espresso">
                Preferenze cookie
              </strong>{" "}
              presente nel footer di ogni pagina.
            </p>
            <div>
              <CookiePreferencesButton
                label="Apri preferenze cookie"
                className="cursor-pointer bg-espresso px-6 py-3 text-xs font-semibold uppercase tracking-[0.15em] text-cream transition-colors hover:bg-terracotta"
              />
            </div>
          </section>

          <section className="space-y-3">
            <h2 className="font-serif text-2xl font-normal text-espresso">
              4. Gestione dei cookie tramite browser
            </h2>
            <p>
              L&apos;utente può inoltre disabilitare o cancellare i cookie in
              qualsiasi momento dalle impostazioni del proprio browser (Chrome,
              Safari, Firefox, Edge). Per informazioni sui trattamenti
              effettuati da Google Maps si rimanda alla documentazione ufficiale
              di Google:{" "}
              <a
                href="https://policies.google.com/technologies/cookies"
                target="_blank"
                rel="noopener noreferrer"
                className="font-normal text-espresso underline decoration-sand underline-offset-4 hover:text-terracotta"
              >
                policies.google.com/technologies/cookies
              </a>
              .
            </p>
          </section>

          <section className="space-y-3 border-t border-sand pt-8">
            <p className="text-sm">
              Per ulteriori informazioni sul Titolare del trattamento e sui tuoi
              diritti ai sensi del GDPR, consulta la{" "}
              <Link
                href="/privacy-policy"
                className="font-normal text-espresso underline decoration-sand underline-offset-4 hover:text-terracotta"
              >
                Privacy Policy
              </Link>
              .
            </p>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
}
