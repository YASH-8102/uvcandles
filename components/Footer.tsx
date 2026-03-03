import Link from "next/link";
import { HeartFlameLogo } from "./Logo";

const quickLinks = [
  { href: "/shop", label: "Shop" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

const policies = [
  { href: "#", label: "Shipping Policy" },
  { href: "#", label: "Return Policy" },
  { href: "#", label: "Privacy Policy" },
];

export default function Footer() {
  return (
    <footer className="bg-charcoal text-white/80">
      <div
        className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16"
        style={{
          paddingBottom: "max(5rem, calc(4rem + env(safe-area-inset-bottom)))",
        }}
      >
        <div className="grid gap-10 md:grid-cols-2 md:gap-12 lg:grid-cols-4">
          {/* Brand */}
          <div>
            <div className="mb-4 brightness-0 invert">
              <HeartFlameLogo size="small" />
            </div>
            <p className="text-sm leading-relaxed text-white/60">
              Handcrafted Scented Soy Wax Candles.
              <br />
              Little Joys, Handcrafted.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white">
              Quick Links
            </h4>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm transition-colors hover:text-blush-pink"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Policies */}
          <div>
            <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white">
              Policies
            </h4>
            <ul className="space-y-2">
              {policies.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm transition-colors hover:text-blush-pink"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect */}
          <div>
            <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white">
              Connect
            </h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a
                  href="https://instagram.com/uvcandles.in"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-blush-pink"
                >
                  Instagram
                </a>
              </li>
              <li>
                <a
                  href="https://wa.me/919999999999"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-blush-pink"
                >
                  WhatsApp
                </a>
              </li>
              <li>
                <a
                  href="mailto:hello@uvcandles.in"
                  className="transition-colors hover:text-blush-pink"
                >
                  hello@uvcandles.in
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-10 border-t border-white/10 pt-6 text-center text-sm text-white/40 sm:mt-12 sm:pt-8">
          <p>© 2026 UV Candles. Made with ♥ by Urvashi & Vani</p>
        </div>
      </div>
    </footer>
  );
}
