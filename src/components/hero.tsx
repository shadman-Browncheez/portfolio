import Image from "next/image";
import { profile, socials } from "@/content/profile";

export function Hero() {
  return (
    <section id="home">
      <div className="stage">
        <Image
          src="/photos/night.webp"
          width={1458}
          height={1260}
          preload
          sizes="(max-width: 820px) 100vw, 700px"
          alt="Sadab Shadman on a rooftop at night, the skill globe floating over the city behind him"
        />
        <div className="orb" id="orbA" />
      </div>
      <div>
        <h1>{profile.name}</h1>
        <p className="role">{profile.role}</p>
        <p className="lead">
          I build web apps with React, Next.js, Node.js and NestJS on PostgreSQL and MySQL. I care about the
          parts people touch: clear flows, fast pages and data that stays correct.
        </p>
        <div className="row">
          <a className="btn go" href="#projects" data-open-projects>
            See my projects
          </a>
          <a className="btn" href="#contact">
            Contact me
          </a>
        </div>
        <div className="soc">
          <span style={{ padding: "8px 0" }}>{profile.location}</span>
          {socials
            .filter((s) => s.href.startsWith("http"))
            .map((s) => (
              <a key={s.label} href={s.href}>
                {s.label}
              </a>
            ))}
        </div>
      </div>
    </section>
  );
}
