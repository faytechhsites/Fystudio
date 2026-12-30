import ThemeToggle from "./ThemeToggle";
import { getNav, profile } from "@/data/content";

export default function Header() {
  return (
    <header className="sticky top-0 z-20 border-b border-line bg-bg">
      <div className="wrap flex h-14 items-center justify-between gap-4">
        <a href="/" className="font-serif text-xl">{profile.short}</a>
        <nav aria-label="Primary" className="hidden lg:block">
          <ul className="flex gap-6 text-sm text-mute">
            {getNav().map((n) => (
              <li key={n.href}><a href={n.href} className="transition-colors hover:text-fg">{n.label}</a></li>
            ))}
          </ul>
        </nav>
        <div className="flex items-center gap-3">
          <a href="/#contact" className="border border-fg px-4 py-1.5 text-sm font-medium transition-colors hover:bg-fg hover:text-bg">Get in touch</a>
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
