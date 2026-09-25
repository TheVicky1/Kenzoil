import Link from "next/link";
import Container from "./Container";
import KenzoilLogo from "./KenzoilLogo";

const links = [
  { href: "/", label: "Home" },
  { href: "/products", label: "Products" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export default function Nav() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-white/[0.06] bg-[#060709]/85 backdrop-blur-md transition-colors">
      <Container className="flex items-center justify-between py-3 sm:py-3.5">
        {/* Brand Identity with Authentic Emblem */}
        <Link
          href="/"
          className="group flex items-center gap-2.5 transition-opacity hover:opacity-90"
        >
          <KenzoilLogo size={28} className="transition-transform duration-300 group-hover:scale-105 shrink-0" />
          <div className="flex flex-col">
            <span className="font-semibold text-sm tracking-[0.22em] text-offwhite uppercase">
              Kenzoil
            </span>
            <span className="font-mono text-[9px] tracking-[0.25em] text-oil-gold/80 uppercase -mt-0.5">
              Lubricants
            </span>
          </div>
        </Link>

        {/* Navigation Links & Action */}
        <div className="flex items-center gap-6 sm:gap-8">
          <nav>
            <ul className="flex items-center gap-5 text-xs sm:gap-7 sm:text-sm">
              {links.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="font-medium text-offwhite/75 transition-colors hover:text-oil-gold-light"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <Link
            href="/contact"
            className="hidden sm:inline-flex items-center gap-1.5 rounded-xs border border-white/12 bg-white/[0.03] px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-wider text-offwhite/90 backdrop-blur-xs transition-all hover:border-oil-gold/50 hover:bg-oil-gold/10 hover:text-oil-gold-light"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-oil-gold" />
            <span>Request Quote</span>
          </Link>
        </div>
      </Container>
    </header>
  );
}
