import type { Metadata } from "next";
import { Award, Globe, Target, Rocket } from "lucide-react";
import { StagePage } from "@/components/sections/academics/stage-page";

export const metadata: Metadata = {
  title: "Upper Secondary (IGCSE)",
  description:
    "Cambridge IGCSE at New Generation Academy (ages 14–16): internationally recognised qualifications, focused academic mastery and a path into the NGA Coding Academy.",
};

export default function UpperSecondaryPage() {
  return (
    <StagePage
      stage="Upper Secondary"
      ages="Ages 14–16"
      title="IGCSE: qualifications the world recognises"
      description="Cambridge IGCSE sharpens academic mastery and gives students qualifications recognised by universities and employers around the world."
      hero={{
        src: "/images/assets/asset21.jpg",
        alt: "NGA students programming robots at a competition table",
      }}
      intro={{
        heading: "Focus, mastery and the first big choices",
        paragraphs: [
          "Cambridge IGCSE is one of the world's most widely taken international qualifications for this age group. Courses typically run over two years, and students study a set of subjects in depth, building towards external examinations.",
          "For many students this is also the stage where a direction starts to emerge. For those drawn to technology, the NGA Coding Academy offers specialised training after O-Level in software programming and embedded systems.",
        ],
      }}
      photo={{
        src: "/images/showcase/drone-team.jpg",
        alt: "Three NGA secondary students presenting their drone project with a microphone",
        label: "Secondary students",
      }}
      focus={[
        { icon: Target, title: "Mastery", body: "Depth of understanding in each subject, built for rigorous external examination." },
        { icon: Globe, title: "Recognition", body: "IGCSE qualifications are recognised by universities and employers worldwide." },
        { icon: Award, title: "Discipline", body: "Managing a two-year course well: revision, deadlines and steady effort." },
        { icon: Rocket, title: "Direction", body: "Guidance on next steps — including specialist pathways such as the Coding Academy." },
      ]}
      subjects={{
        heading: "Cambridge IGCSE",
        note: "Cambridge offers IGCSE across languages, mathematics, sciences, humanities and creative and technical areas. Typical areas of study include the following — admissions can confirm the subjects offered for each intake:",
        items: [
          "English",
          "Mathematics",
          "Biology, Chemistry & Physics",
          "Computer Science",
          "Information & Communication Technology",
          "Humanities & social sciences",
          "Languages",
          "Creative & technical subjects",
        ],
      }}
      assessment={{
        heading: "External examinations",
        body: "IGCSE subjects are assessed by Cambridge through externally set examinations, with some subjects also including coursework or practical components.",
      }}
      innovation={{
        heading: "Next: the NGA Coding Academy",
        body: "Rwanda's first accredited private coding academy — specialised, trade-level training in software programming, embedded systems and robotics for students after O-Level.",
        href: "/codingacademy",
        cta: "Discover the Coding Academy",
      }}
      prev={{ label: "Lower Secondary", href: "/academics/lower-secondary" }}
    />
  );
}
