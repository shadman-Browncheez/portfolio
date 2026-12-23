import Image from "next/image";
import { ContactForm } from "@/components/contact-form";
import { CopyEmail } from "@/components/copy-email";
import { profile } from "@/content/profile";

export function Contact() {
  return (
    <section id="contact">
      <div>
        <h2>Have a project or a role in mind?</h2>
        <p>Write to me about full-stack work, React and Node.js projects, or machine learning ideas.</p>
        <a className="mail" href={`mailto:${profile.email}`}>
          {profile.email}
        </a>
        <CopyEmail email={profile.email} />
        <ContactForm />
      </div>
      <Image
        className="me"
        src="/photos/portrait.jpg"
        width={960}
        height={1104}
        sizes="(max-width: 820px) 100vw, 570px"
        alt="Sadab in sunglasses and a striped shirt, looking to the side"
      />
    </section>
  );
}
