import { profile, socials } from "@/content/profile";

export function SiteFooter() {
  return (
    <footer>
      <span>© 2026 {profile.name}</span>
      {socials
        .filter((s) => s.href.startsWith("http"))
        .map((s) => (
          <a key={s.label} href={s.href}>
            {s.label}
          </a>
        ))}
      <a href="#home">Back to top</a>
    </footer>
  );
}
