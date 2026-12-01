import type { Metadata } from "next";
import { Compass, Cpu, Layers, MessagesSquare } from "lucide-react";
import { StagePage } from "@/components/sections/academics/stage-page";

export const metadata: Metadata = {
  title: "Lower Secondary",
  description:
    "Cambridge Lower Secondary at New Generation Academy (ages 11–14): breadth and depth across the curriculum, with robotics and engineering in the Innovation Hub.",
};

export default function LowerSecondaryPage() {
  return (
    <StagePage
      stage="Lower Secondary"
      ages="Ages 11–14"
      title="Breadth, depth and growing independence"
      description="Cambridge Lower Secondary deepens every subject and asks more of students as thinkers — while the Innovation Hub turns ideas into working machines."
      hero={{
        src: "/images/assets/asset20.jpg",
        alt: "NGA students gathered around a robotics competition table",
      }}
      intro={{
        heading: "The bridge between foundations and specialism",
        paragraphs: [
          "Lower Secondary is when students move from learning the basics to using them: writing extended arguments, handling abstract ideas in mathematics and designing their own scientific investigations.",
          "It is also when the Innovation Hub becomes a second home. Robotics, electronics and engineering projects give students a reason to apply what they learn in class — and the satisfaction of seeing it work.",
        ],
      }}
      photo={{
        src: "/images/showcase/smart-city-lab.jpg",
        alt: "NGA students presenting a smart-city project to visitors in the Innovation Hub",
        label: "In the Innovation Hub",
      }}
      focus={[
        { icon: Layers, title: "Depth", body: "Subjects become more demanding, with greater emphasis on reasoning, evidence and explanation." },
        { icon: Compass, title: "Independence", body: "Students take more ownership of their learning, planning and organising their own work." },
        { icon: MessagesSquare, title: "Communication", body: "Presenting, debating and writing for real audiences — skills that matter in every field." },
        { icon: Cpu, title: "Building", body: "Robotics and engineering projects that connect theory to things that move, light up and respond." },
      ]}
      subjects={{
        heading: "The Cambridge Lower Secondary framework",
        note: "Cambridge Lower Secondary continues the breadth of Primary with greater depth. The framework includes subjects such as:",
        items: [
          "English",
          "Mathematics",
          "Science",
          "Computing",
          "Digital Literacy",
          "Global Perspectives",
          "Art & Design",
          "Music",
          "Physical Education",
          "Wellbeing",
        ],
      }}
      assessment={{
        heading: "Knowing where students stand",
        body: "Ongoing classroom assessment guides teaching week to week. Cambridge provides Lower Secondary Progression Tests and the Cambridge Lower Secondary Checkpoint at the end of the stage as an external benchmark before IGCSE.",
      }}
      innovation={{
        heading: "Where the Innovation Hub comes alive",
        body: "Robotics, electronics, 3D printing and engineering — students design, build and test real projects, and present them to teachers, peers and visitors.",
        href: "/innovation",
        cta: "Explore the Innovation Hub",
      }}
      prev={{ label: "Primary", href: "/academics/primary" }}
      next={{ label: "Upper Secondary", href: "/academics/upper-secondary" }}
    />
  );
}
