import { Instagram, MapPin, Phone } from "lucide-react";
import { navLinks, siteConfig } from "@/data/site";
import { Wordmark } from "./Wordmark";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-sand/80 bg-cream-dark/70 text-espresso">
      <div className="mx-auto max-w-[1360px] px-5 py-16 sm:px-8 lg:px-12 lg:py-20">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-12 lg:gap-10">
          {/* Brand column */}
          <div className="lg:col-span-5">
            <a href="#home" aria-label="Torna in cima — Localino Bistrot">
              <Wordmark tone="dark" size="lg" />
            </a>
            <p className="mt-5 max-w-sm text-sm leading-relaxed font-light text-espresso-muted">
              Un bistrot raccolto nel centro storico di Ferrara, dedicato alla
              buona cucina, alla cura dei dettagli e al piacere autentico di
              stare a tavola.
            </p>
          </div>

          {/* Navigation column */}
          <div className="lg:col-span-3">
            <h2 className="text-[0.7rem] font-semibold uppercase tracking-[0.24em] text-olive">
              Esplora
            </h2>
            <ul className="mt-5 space-y-3">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm font-light text-espresso-muted transition-colors hover:text-terracotta"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact column */}
          <div className="lg:col-span-4">
            <h2 className="text-[0.7rem] font-semibold uppercase tracking-[0.24em] text-olive">
              Contatti
            </h2>
            <ul className="mt-5 space-y-3.5 text-sm font-light text-espresso-muted">
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-terracotta" />
                <a
                  href={siteConfig.address.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-espresso"
                >
                  {siteConfig.address.full}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-4 w-4 shrink-0 text-terracotta" />
                <a
                  href={siteConfig.contact.phoneHref}
                  className="transition-colors hover:text-espresso"
                >
                  {siteConfig.contact.phoneDisplay}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Instagram className="h-4 w-4 shrink-0 text-terracotta" />
                <a
                  href={siteConfig.social.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-espresso"
                >
                  {siteConfig.social.instagramHandle}
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-sand/80 pt-7 text-xs text-espresso-muted sm:flex-row sm:items-center">
          <p>
            &copy; {currentYear} {siteConfig.name} · Ferrara.
          </p>

          {(siteConfig.legal.privacyPolicyUrl ||
            siteConfig.legal.cookiePolicyUrl) && (
            <div className="flex items-center gap-6">
              {siteConfig.legal.privacyPolicyUrl && (
                <a
                  href={siteConfig.legal.privacyPolicyUrl}
                  className="transition-colors hover:text-espresso"
                >
                  Privacy Policy
                </a>
              )}
              {siteConfig.legal.cookiePolicyUrl && (
                <a
                  href={siteConfig.legal.cookiePolicyUrl}
                  className="transition-colors hover:text-espresso"
                >
                  Cookie Policy
                </a>
              )}
            </div>
          )}
        </div>
      </div>
    </footer>
  );
}
