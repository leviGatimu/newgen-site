import type { Metadata } from "next";
import { BookOpen, Calculator, Microscope, Puzzle } from "lucide-react";
import { StagePage } from "@/components/sections/academics/stage-page";

export const metadata: Metadata = {
  title: "Primary",
  description:
    "Cambridge Primary at New Generation Academy (ages 6–11): strong foundations in English, Mathematics and Science, with coding and making from the earliest years.",
};

export default function PrimaryPage() {
  return (
    <StagePage
      stage="Primary"
      ages="Ages 6–11"
      title="Strong foundations, curious minds"
      description="Cambridge Primary builds the literacy, numeracy and habits of inquiry every later stage depends on — in a warm, Christ-centred classroom."
      hero={{
        src: "/images/assets/asset11.jpg",
        alt: "A young NGA pupil working at a computer with a teacher",
      }}
      intro={{
        heading: "The years when a love of learning is set",
        paragraphs: [
          "Primary is where children learn to read for meaning, reason with numbers and ask good questions about the world. We follow the Cambridge Primary curriculum, which sets clear learning objectives for each stage so progress is steady and visible.",
          "Alongside it, NGA pupils meet technology early: logic, sequence and cause-and-effect through coding and making — long before they write a line of syntax.",
        ],
      }}
      photo={{
        src: "/images/showcase/school-community.jpg",
        alt: "NGA primary pupils standing with the wider school community outside the school",
        label: "Our pupils",
      }}
      focus={[
        { icon: BookOpen, title: "Literacy", body: "Reading, writing, speaking and listening with confidence — the gateway to every other subject." },
        { icon: Calculator, title: "Numeracy", body: "A secure grasp of number, shape and measure, built through reasoning rather than rote." },
        { icon: Microscope, title: "Inquiry", body: "Asking questions, testing ideas and explaining what they found — the habits of a young scientist." },
        { icon: Puzzle, title: "Making & code", body: "Early coding and hands-on making that turn curiosity into something they built themselves." },
      ]}
      subjects={{
        heading: "The Cambridge Primary framework",
        note: "English, Mathematics and Science sit at the core. The Cambridge Primary framework also includes a broad set of subjects that schools draw on, including:",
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
        heading: "Progress you can see",
        body: "Teachers check understanding every day in class. Cambridge also provides Primary Progression Tests and the Cambridge Primary Checkpoint at the end of the stage, which give an external benchmark of where each child stands.",
      }}
      innovation={{
        heading: "Coding begins in Primary, not Secondary",
        body: "From block-based coding to simple robots, our youngest learners discover that technology is something they can shape — not just something they use.",
        href: "/innovation/programming",
        cta: "See how we teach coding",
      }}
      next={{ label: "Lower Secondary", href: "/academics/lower-secondary" }}
    />
  );
}
