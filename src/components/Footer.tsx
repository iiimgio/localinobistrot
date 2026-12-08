import Link from "next/link";
import { navLinks, siteConfig } from "@/data/site";
import { Wordmark } from "./Wordmark";
import { CookiePreferencesButton } from "./CookiePreferencesButton";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-sand bg-cream-dark/65 text-espresso">
      <div className="mx-auto max-w-[1320px] px-5 py-16 sm:px-8 lg:px-12 lg:py-20">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Link href="/#home" aria-label="Torna in cima — Localino Bistrot">
              <Wordmark tone="dark" size="lg" />
            </Link>
            <p className="mt-5 max-w-sm text-sm leading-relaxed font-light text-espresso-muted">
              Bistrot in Piazza Torquato Tasso 4, nel centro storico di Ferrara.
            </p>
          </div>

          <div className="lg:col-span-3">
            <h2 className="text-xs uppercase tracking-[0.18em] text-olive">
              Navigazione
            </h2>
            <ul className="mt-4 space-y-2.5">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={`/${link.href}`}
                    className="text-sm font-light text-espresso-muted transition-colors hover:text-espresso"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-4">
            <h2 className="text-xs uppercase tracking-[0.18em] text-olive">
              Contatti
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm font-light text-espresso-muted">
              <li>
                <a
                  href={siteConfig.address.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-espresso"
                >
                  {siteConfig.address.full}
                </a>
              </li>
              <li>
                <a
                  href={siteConfig.contact.phoneHref}
                  className="transition-colors hover:text-espresso"
                >
                  {siteConfig.contact.phoneDisplay}
                </a>
              </li>
              <li>
                <a
                  href={siteConfig.social.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-espresso"
                >
                  Instagram {siteConfig.social.instagramHandle}
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Barra legale obbligatoria: Art. 35 DPR 633/72, Art. 2250 c.c., GDPR e Garante Privacy */}
        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-sand pt-6 text-xs text-espresso-muted lg:flex-row lg:items-center">
          <p className="leading-relaxed">
            &copy; {currentYear} {siteConfig.legal.ragioneSociale} · Sede
            legale: {siteConfig.legal.sedeLegale} · P.IVA / C.F.{" "}
            {siteConfig.legal.partitaIva}
            {siteConfig.legal.rea ? ` · REA ${siteConfig.legal.rea}` : ""}
          </p>

          <nav
            aria-label="Informative legali"
            className="flex flex-wrap items-center gap-x-6 gap-y-2"
          >
            <Link
              href={siteConfig.legal.privacyPolicyUrl}
              className="transition-colors hover:text-espresso"
            >
              Privacy Policy
            </Link>
            <Link
              href={siteConfig.legal.cookiePolicyUrl}
              className="transition-colors hover:text-espresso"
            >
              Cookie Policy
            </Link>
            <CookiePreferencesButton />
          </nav>
        </div>
      </div>
    </footer>
  );
}
