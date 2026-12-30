import Image from "next/image";
import Link from "next/link";
import { ArrowRight, GraduationCap, User } from "lucide-react";
import ContactForm from "@/components/ContactForm";
import SkillCard from "@/components/SkillCard";
import { Reveal } from "@/components/motion";
import { ResumeButton, SocialLinks } from "@/components/ui";
import { profile } from "@/data/profile";
import { skillGroups } from "@/data/skills";
import { profilePhoto, resumeUrl } from "@/lib/assets";

const h2 = "mb-6 font-display text-3xl font-bold";

export default function Home() {
  const photo = profilePhoto();

  return (
    <div className="container-x">
      <section className="grid items-center gap-10 py-16 md:grid-cols-[1.4fr_1fr] md:py-24">
        <Reveal>
          {profile.openToInternship && (
            <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-line px-3 py-1 text-sm">
              <span className="h-2 w-2 rounded-full bg-emerald-400" aria-hidden /> Open to Internship Opportunities
            </p>
          )}
          <h1 className="font-display text-4xl font-bold tracking-tight sm:text-6xl">Hi, I&apos;m {profile.name}.</h1>
          <p className="mt-3 text-xl text-accent">{profile.title}</p>
          <p className="mt-5 max-w-xl leading-relaxed text-muted">{profile.intro}</p>
          <div className="mb-3 mt-8 flex flex-wrap gap-3">
            <Link href="/projects" className="btn btn-primary">View My Projects <ArrowRight size={16} aria-hidden /></Link>
            <ResumeButton href={resumeUrl()} />
          </div>
          <SocialLinks />
        </Reveal>
        <div className="relative mx-auto grid aspect-square w-full max-w-xs place-items-center overflow-hidden rounded-2xl border border-line bg-panel">
          {photo ? (
            <Image src={photo} alt={profile.name} fill priority sizes="320px" className="object-cover" />
          ) : (
            <User size={72} className="text-muted" aria-label="Profile photo placeholder" />
          )}
        </div>
      </section>

      <section id="about" className="border-t border-line py-16">
        <Reveal>
          <h2 className={h2}>About Me</h2>
          <div className="max-w-2xl space-y-4 leading-relaxed text-muted">
            <p>I&apos;m an IT student interested in software development, web development, database management, and technology.</p>
            <p>I enjoy learning new things and solving problems, and I want to develop practical applications that people can use.</p>
          </div>
        </Reveal>
      </section>

      <section id="education" className="border-t border-line py-16">
        <Reveal>
          <h2 className={h2}>Education</h2>
          <div className="card flex flex-col gap-4 sm:flex-row">
            <GraduationCap className="shrink-0 text-accent" size={32} aria-hidden />
            <div>
              <h3 className="font-display text-lg font-semibold">{profile.school}</h3>
              <p className="mt-1">{profile.course}</p>
              <p className="mt-2 text-sm text-muted">{profile.academicInfo || "Academic details to be added"}</p>
            </div>
          </div>
        </Reveal>
      </section>

      <section id="skills" className="border-t border-line py-16">
        <Reveal>
          <h2 className="mb-2 font-display text-3xl font-bold">Technical Skills</h2>
          <p className="mb-6 text-muted">Technologies and tools in my development journey.</p>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {skillGroups.map((g) => <SkillCard key={g.title} group={g} />)}
          </div>
        </Reveal>
      </section>

      <section id="contact" className="border-t border-line py-16">
        <Reveal className="grid gap-8 md:grid-cols-2">
          <div>
            <h2 className={h2}>Contact</h2>
            <p className="mb-6 text-muted">Have an internship opening or a question? Get in touch.</p>
            <p className="mb-4 break-all">{profile.email || "Email to be added"}</p>
            <SocialLinks withEmail />
          </div>
          <ContactForm />
        </Reveal>
      </section>
    </div>
  );
}
