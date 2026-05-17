import Link from "next/link";
import { TrendingUp } from "lucide-react";

const FOOTER_LINKS = {
  Product: [
    { href: "/features",  label: "Features" },
    { href: "/pricing",   label: "Pricing" },
    { href: "/changelog", label: "Changelog" },
    { href: "/academy",   label: "Academy" },
  ],
  Resources: [
    { href: "/blog",            label: "Blog" },
    { href: "/docs",            label: "Documentation" },
    { href: "/academy",         label: "Education" },
    { href: "/api/v1",          label: "API" },
  ],
  Company: [
    { href: "/about",           label: "About" },
    { href: "/contact",         label: "Contact" },
    { href: "/privacy",         label: "Privacy Policy" },
    { href: "/terms",           label: "Terms of Service" },
  ],
};

export function Footer() {
  return (
    <footer className="border-t border-border bg-bg-base">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 lg:gap-12">

          {/* Brand */}
          <div className="col-span-2 md:col-span-1 flex flex-col gap-4">
            <Link href="/" className="flex items-center gap-2.5 w-fit">
              <div className="flex items-center justify-center w-7 h-7 rounded-lg bg-accent-green/10 border border-accent-green/20">
                <TrendingUp size={14} className="text-accent-green" />
              </div>
              <span className="font-display font-semibold text-text-primary text-sm">
                Trade<span className="text-accent-green">Market</span>
              </span>
            </Link>
            <p className="text-xs text-text-muted leading-relaxed max-w-[200px]">
              Professional trading intelligence for serious market participants.
            </p>
            <div className="flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-accent-green animate-pulse-dot" />
              <span className="text-xs font-mono text-accent-green">All systems operational</span>
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(FOOTER_LINKS).map(([section, links]) => (
            <div key={section} className="flex flex-col gap-3">
              <span className="text-xs font-semibold text-text-primary tracking-wider uppercase">
                {section}
              </span>
              <ul className="flex flex-col gap-2">
                {links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-text-muted hover:text-text-secondary transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-10 pt-6 border-t border-border flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <p className="text-xs text-text-muted">
            © {new Date().getFullYear()} TradeMarket. All rights reserved.
          </p>
          <p className="text-xs text-text-muted font-mono">
            Not financial advice. Trade at your own risk.
          </p>
        </div>
      </div>
    </footer>
  );
}
