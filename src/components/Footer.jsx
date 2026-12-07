import { clientConfig } from "../data/clientConfig";
import { buildWhatsAppUrl } from "../utils/whatsapp";

export function Footer() {
  const { professional, contact, navigation, footer } = clientConfig;
  const currentYear = new Date().getFullYear();

  const footerWhatsAppUrl = buildWhatsAppUrl({
    source: "footer_contact",
  });

  return (
    <footer className="border-t border-[var(--theme-text-primary)]/12 bg-[var(--theme-bg-secondary)]/50 pt-14 pb-12">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-10 pb-10 md:grid-cols-12 md:justify-between">
          <div className="md:col-span-5">
            <p className="font-serif text-xl font-medium text-[var(--theme-text-primary)]">
              {professional.fullName}
            </p>
            <p className="mt-1.5 text-sm text-[var(--theme-text-muted)]">
              {professional.degree} · {professional.license}
            </p>
            <p className="mt-1 text-sm text-[var(--theme-text-muted)]">
              {professional.modalitySummary}
            </p>
          </div>

          <div className="md:col-span-3">
            <p className="text-xs font-medium tracking-widest uppercase text-[var(--theme-text-muted)]">
              Secciones
            </p>
            <ul className="mt-3 space-y-2.5 text-sm">
              {navigation.links.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-[var(--theme-text-primary)]/85 transition-colors hover:text-[var(--theme-accent)]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <p className="text-xs font-medium tracking-widest uppercase text-[var(--theme-text-muted)]">
              Contacto
            </p>
            <ul className="mt-3 space-y-2.5 text-sm">
              <li>
                <a
                  href={footerWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-[var(--theme-accent)] underline-offset-4 hover:underline"
                >
                  Consultar por WhatsApp
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${contact.email}`}
                  className="text-[var(--theme-text-primary)]/85 transition-colors hover:text-[var(--theme-accent)]"
                >
                  {contact.email}
                </a>
              </li>
              <li className="text-[var(--theme-text-muted)]">
                {professional.city}
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-[var(--theme-text-primary)]/10 pt-8">
          <p className="max-w-4xl text-xs leading-relaxed text-[var(--theme-text-muted)]">
            {footer.ethicalDisclaimer}
          </p>
          <p className="mt-4 text-xs text-[var(--theme-text-muted)]/80">
            © {currentYear} {professional.fullName}. {footer.copyrightSuffix}
          </p>
        </div>
      </div>
    </footer>
  );
}
