import type { Metadata } from "next";
import { FaLaptopCode, FaLightbulb, FaChartLine } from "react-icons/fa";
import { ComingSoonBlock } from "@/components/ComingSoonBlock";

export const metadata: Metadata = {
  title: "Digital Skills",
  description:
    "Master the skills of tomorrow — coding, product, data, and AI. A world-class digital skills hub is coming soon.",
};

export default function DigitalSkillPage() {
  return (
    <ComingSoonBlock
      eyebrow="Digital Skills · Coming Soon"
      title={
        <>
          Master the skills{" "}
          <span className="text-gradient-brand">of tomorrow</span>
        </>
      }
      tagline="A world-class digital skills hub — learn, grow, and thrive."
      description="We're building hands-on tracks in coding, product, data, and AI — designed for entrepreneurs, professionals, and young talents who want to lead in the digital economy."
      accentIcon={<FaLaptopCode />}
      features={[
        { icon: <FaLaptopCode />, label: "Coding & Dev" },
        { icon: <FaLightbulb />, label: "Innovation" },
        { icon: <FaChartLine />, label: "Data Skills" },
      ]}
    />
  );
}
