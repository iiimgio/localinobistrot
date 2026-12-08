import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { siteConfig } from "@/data/site";
import { Wordmark } from "@/components/Wordmark";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = {
  title: "Privacy Policy — Localino Bistrot Ferrara",
  description:
    "Informativa sul trattamento dei dati personali ai sensi dell'art. 13 del Regolamento (UE) 2016/679 (GDPR) per il sito di Localino Bistrot.",
  robots: {
    index: true,
    follow: true,
  },
};

export default function PrivacyPolicyPage() {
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
          Informativa ex art. 13 Reg. (UE) 2016/679 (GDPR)
        </p>
        <h1 className="mt-3 font-serif text-4xl leading-[1.08] font-normal text-espresso sm:text-5xl">
          Privacy Policy
        </h1>
        <p className="mt-4 text-sm text-espresso-muted">
          Ultimo aggiornamento: {siteConfig.legal.lastUpdated}
        </p>

        <div className="mt-12 space-y-10 text-[0.95rem] leading-[1.85] font-light text-espresso-muted">
          <section className="space-y-3">
            <h2 className="font-serif text-2xl font-normal text-espresso">
              1. Titolare del trattamento
            </h2>
            <p>
              Il Titolare del trattamento dei dati personali raccolti tramite
              questo sito è{" "}
              <strong className="font-medium text-espresso">
                {siteConfig.legal.ragioneSociale}
              </strong>{" "}
              ({siteConfig.name}), con sede legale in{" "}
              {siteConfig.legal.sedeLegale}, P.IVA / C.F.{" "}
              {siteConfig.legal.partitaIva}.
            </p>
            <p>
              Recapiti del Titolare: telefono{" "}
              <a
                href={siteConfig.contact.phoneHref}
                className="font-normal text-espresso underline decoration-sand underline-offset-4 hover:text-terracotta"
              >
                {siteConfig.contact.phoneDisplay}
              </a>
              {siteConfig.legal.email ? (
                <>
                  , email{" "}
                  <a
                    href={`mailto:${siteConfig.legal.email}`}
                    className="font-normal text-espresso underline decoration-sand underline-offset-4 hover:text-terracotta"
                  >
                    {siteConfig.legal.email}
                  </a>
                </>
              ) : null}
              {siteConfig.legal.pec ? <>, PEC {siteConfig.legal.pec}</> : null}.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-serif text-2xl font-normal text-espresso">
              2. Tipologia di dati trattati
            </h2>
            <p>
              Questo sito ha natura esclusivamente informativa e non prevede
              registrazione di account, moduli di contatto online, newsletter né
              sistemi di pagamento o prenotazione integrati. Durante la
              navigazione possono essere trattati:
            </p>
            <ul className="list-disc space-y-2 pl-5">
              <li>
                <strong className="font-medium text-espresso">
                  Dati tecnici di navigazione:
                </strong>{" "}
                i sistemi informatici e l&apos;infrastruttura di hosting
                acquisiscono nel corso del normale esercizio alcuni dati
                tecnici (come indirizzo IP, data e ora della richiesta, tipo di
                browser) la cui trasmissione è implicita nell&apos;uso dei
                protocolli Internet.
              </li>
              <li>
                <strong className="font-medium text-espresso">
                  Preferenze sui cookie:
                </strong>{" "}
                la scelta espressa tramite il banner cookie viene salvata
                localmente sul dispositivo dell&apos;utente mediante un cookie
                tecnico di prima parte.
              </li>
              <li>
                <strong className="font-medium text-espresso">
                  Contenuti esterni (Google Maps):
                </strong>{" "}
                solo previo consenso esplicito dell&apos;utente, il caricamento
                della mappa interattiva comporta la trasmissione di dati tecnici
                (incluso l&apos;indirizzo IP) a Google Ireland Limited / Google
                LLC.
              </li>
              <li>
                <strong className="font-medium text-espresso">
                  Contatti diretti volontari:
                </strong>{" "}
                eventuali chiamate telefoniche o messaggi inviati sui profili
                social del locale comportano il trattamento dei dati forniti
                spontaneamente dall&apos;utente per rispondere alla richiesta o
                gestire una prenotazione.
              </li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="font-serif text-2xl font-normal text-espresso">
              3. Finalità e basi giuridiche del trattamento
            </h2>
            <ul className="list-disc space-y-2 pl-5">
              <li>
                <strong className="font-medium text-espresso">
                  Erogazione del sito e sicurezza tecnica:
                </strong>{" "}
                legittimo interesse del Titolare (art. 6, par. 1, lett. f, GDPR)
                a garantire il corretto funzionamento e la sicurezza della
                piattaforma.
              </li>
              <li>
                <strong className="font-medium text-espresso">
                  Riscontro a richieste e prenotazioni telefoniche:
                </strong>{" "}
                esecuzione di misure precontrattuali o contrattuali adottate su
                richiesta dell&apos;interessato (art. 6, par. 1, lett. b, GDPR).
              </li>
              <li>
                <strong className="font-medium text-espresso">
                  Visualizzazione della mappa interattiva di Google Maps:
                </strong>{" "}
                consenso esplicito e revocabile dell&apos;utente (art. 6, par.
                1, lett. a, GDPR).
              </li>
              <li>
                <strong className="font-medium text-espresso">
                  Adempimento di obblighi di legge:
                </strong>{" "}
                obbligo legale cui è soggetto il Titolare (art. 6, par. 1, lett.
                c, GDPR).
              </li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="font-serif text-2xl font-normal text-espresso">
              4. Destinatari dei dati e trasferimenti extra-UE
            </h2>
            <p>
              I dati tecnici necessari all&apos;erogazione del sito sono
              trattati dal fornitore di hosting (Vercel Inc.), nominato
              responsabile del trattamento ove applicabile, sulla base di
              garanzie adeguate previste dal Capo V del GDPR (Decisioni di
              adeguatezza / EU-U.S. Data Privacy Framework e Clausole
              Contrattuali Standard).
            </p>
            <p>
              Qualora l&apos;utente decida di attivare la mappa interattiva di
              Google Maps, i relativi dati tecnici saranno trattati da Google
              Ireland Limited / Google LLC in qualità di autonomo titolare del
              trattamento secondo la propria informativa privacy (
              <a
                href="https://policies.google.com/privacy"
                target="_blank"
                rel="noopener noreferrer"
                className="font-normal text-espresso underline decoration-sand underline-offset-4 hover:text-terracotta"
              >
                policies.google.com/privacy
              </a>
              ). I dati non sono oggetto di diffusione né di cessione a terzi
              per finalità commerciali.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-serif text-2xl font-normal text-espresso">
              5. Periodo di conservazione
            </h2>
            <p>
              I log tecnici di navigazione sono conservati per il tempo
              strettamente necessario a garantire la sicurezza e il corretto
              funzionamento dei sistemi. La preferenza sui cookie è memorizzata
              per 180 giorni, salvo modifica o cancellazione anticipata da parte
              dell&apos;utente. I dati forniti telefonicamente per prenotazioni
              vengono conservati solo per il tempo necessario alla gestione del
              servizio richiesto.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-serif text-2xl font-normal text-espresso">
              6. Diritti dell&apos;interessato
            </h2>
            <p>
              Ai sensi degli artt. 15–22 del Regolamento (UE) 2016/679,
              l&apos;utente ha il diritto di chiedere al Titolare l&apos;accesso
              ai propri dati personali, la rettifica, la cancellazione, la
              limitazione del trattamento, l&apos;opposizione al trattamento,
              nonché la portabilità dei dati nei casi previsti. Quando il
              trattamento è basato sul consenso, l&apos;utente può revocarlo in
              qualsiasi momento senza pregiudicare la liceità del trattamento
              basata sul consenso prestato prima della revoca.
            </p>
            <p>
              È inoltre sempre riconosciuto il diritto di proporre reclamo
              all&apos;Autorità di controllo competente:{" "}
              <strong className="font-medium text-espresso">
                Garante per la protezione dei dati personali
              </strong>{" "}
              (
              <a
                href="https://www.garanteprivacy.it"
                target="_blank"
                rel="noopener noreferrer"
                className="font-normal text-espresso underline decoration-sand underline-offset-4 hover:text-terracotta"
              >
                www.garanteprivacy.it
              </a>
              ).
            </p>
          </section>

          <section className="space-y-3 border-t border-sand pt-8">
            <p className="text-sm">
              Per maggiori informazioni sugli strumenti di tracciamento e per
              gestire il consenso ai contenuti esterni, consulta la{" "}
              <Link
                href="/cookie-policy"
                className="font-normal text-espresso underline decoration-sand underline-offset-4 hover:text-terracotta"
              >
                Cookie Policy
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
