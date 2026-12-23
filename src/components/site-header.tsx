import { profile } from "@/content/profile";

const links = ["About", "Skills", "Projects", "Experience"];

export function SiteHeader() {
  return (
    <>
      <div id="bar" />
      <header>
        <div className="in">
          <b>
            <a href="#home">{profile.name}</a>
          </b>
          <nav aria-label="Main">
            {links.map((l) => (
              <a key={l} href={`#${l.toLowerCase()}`}>
                {l}
              </a>
            ))}
          </nav>
          <a className="btn" href="#contact">
            Contact
          </a>
        </div>
      </header>
    </>
  );
}
