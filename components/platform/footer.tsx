import Link from "next/link";

const libraryLinks = [
  { href: "/components", label: "Components" },
  { href: "/sections", label: "Sections" },
  { href: "/pages", label: "Pages" },
  { href: "/templates", label: "Templates" },
];

const resourceLinks = [
  { href: "/docs", label: "Documentation" },
  { href: "https://github.com/hardikkanajariya-in/hui", label: "GitHub" },
  { href: "/changelog", label: "Changelog" },
];

const communityLinks = [
  { href: "/community", label: "Discord" },
  { href: "/community", label: "Twitter" },
  { href: "/community", label: "Discussions" },
];

export function Footer() {
  return (
    <footer className="bg-[var(--hui-muted)] border-t border-[var(--hui-border)]">
      {/* Top section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link href="/" aria-label="Home" className="inline-block min-h-[44px] flex items-center">
              <span className="text-xl font-bold bg-gradient-to-r from-primary to-accent-section bg-clip-text text-transparent">
                HUI
              </span>
            </Link>
            <p className="mt-3 text-sm text-[var(--hui-muted-fg)] leading-relaxed max-w-xs">
              Creative, modern, fully customizable React UI library
            </p>
          </div>

          {/* Library */}
          <div>
            <h3 className="text-sm font-semibold text-[var(--hui-fg)] mb-4">Library</h3>
            <ul className="space-y-1">
              {libraryLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="inline-flex items-center min-h-[44px] text-sm text-[var(--hui-muted-fg)] hover:text-[var(--hui-fg)] transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h3 className="text-sm font-semibold text-[var(--hui-fg)] mb-4">Resources</h3>
            <ul className="space-y-1">
              {resourceLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="inline-flex items-center min-h-[44px] text-sm text-[var(--hui-muted-fg)] hover:text-[var(--hui-fg)] transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Community */}
          <div>
            <h3 className="text-sm font-semibold text-[var(--hui-fg)] mb-4">Community</h3>
            <ul className="space-y-1">
              {communityLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="inline-flex items-center min-h-[44px] text-sm text-[var(--hui-muted-fg)] hover:text-[var(--hui-fg)] transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-[var(--hui-border)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-[var(--hui-muted-fg)]">
          <p>&copy; 2026 HUI. Open source under MIT.</p>
          <p>Built with Next.js</p>
        </div>
      </div>
    </footer>
  );
}
