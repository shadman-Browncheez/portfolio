import Image from "next/image";
import { figures } from "@/content/portfolio";

export function About() {
  return (
    <section id="about">
      <div className="shot">
        <Image
          src="/photos/cafe-work.jpg"
          width={960}
          height={900}
          sizes="(max-width: 820px) 100vw, 560px"
          alt="Sadab working on his laptop at a cafe table"
        />
        <div className="dock" id="orbB" />
      </div>
      <div>
        <h2>From the database to the screen</h2>
        <p>
          I work at ForeverIT, building full-stack apps with React, Next.js, Node.js and NestJS. Before that I
          studied Computer Science and Engineering at AIUB, majoring in software engineering, where I built
          role-based web apps in plain PHP and desktop systems in C# and Java.
        </p>
        <p>
          I was also a video editor at Studio Megher Dhakka. It taught me to care about pacing, detail and what
          an audience actually sees, and I bring that habit to interfaces. Outside work I explore machine
          learning: classification, deep learning and NLP.
        </p>
        <div className="figs">
          {figures.map((f) => (
            <div key={f.label}>
              <b>
                {f.prefix}
                <i data-n={f.value} style={{ fontStyle: "normal" }}>
                  {f.value.toLocaleString("en")}
                </i>
              </b>
              <span>{f.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
