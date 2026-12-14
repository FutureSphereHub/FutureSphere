import type { Metadata } from "next";
import { FaRocket, FaUsers, FaLightbulb } from "react-icons/fa";
import { ComingSoonBlock } from "@/components/ComingSoonBlock";

export const metadata: Metadata = {
  title: "Startup Incubation",
  description:
    "Turn your idea into a thriving startup — mentorship, resources, and a launchpad for founders.",
};

export default function StartupIncubationPage() {
  return (
    <ComingSoonBlock
      eyebrow="Startup Incubation · Coming Soon"
      title={
        <>
          Turn your idea into a{" "}
          <span className="text-gradient-brand">thriving startup</span>
        </>
      }
      tagline="Mentorship, resources, and a launchpad for founders."
      description="We're building a robust incubation program to help founders validate, build, and scale — with mentorship, expert guidance, and a community of builders behind you."
      accentIcon={<FaRocket />}
      features={[
        { icon: <FaRocket />, label: "Launch Support" },
        { icon: <FaUsers />, label: "Mentorship" },
        { icon: <FaLightbulb />, label: "Innovation" },
      ]}
    />
  );
}
