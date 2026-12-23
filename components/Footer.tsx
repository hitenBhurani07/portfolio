const FOOTER_LINKS = [
  {
    label: "GitHub",
    href: "https://github.com/hitenBhurani07",
    external: true,
  },
  {
    label: "LeetCode",
    href: "https://leetcode.com/u/YOUR_LEETCODE_USERNAME",
    external: true,
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/hitenbhurani/",
    external: true,
  },
] as const;

/**
 * Minimalist footer with copyright and external utility links.
 */
export function Footer() {
  return (
    <footer className="relative z-10 border-t border-white/[0.08] bg-[#050507]">
      <div className="mx-auto flex w-full max-w-6xl flex-col items-center justify-between gap-4 px-6 py-8 sm:flex-row sm:px-10 lg:px-12">
        <p className="font-mono text-xs text-muted">
          &copy; 2026 Hiten Bhurani. Engineered in Mumbai.
        </p>

        <nav aria-label="Footer Links" className="flex items-center gap-6">
          {FOOTER_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target={link.external ? "_blank" : undefined}
              rel={link.external ? "noopener noreferrer" : undefined}
              className="font-mono text-xs text-zinc-500 transition-colors duration-200 hover:text-zinc-300"
            >
              {link.label}
            </a>
          ))}
        </nav>
      </div>
    </footer>
  );
}
