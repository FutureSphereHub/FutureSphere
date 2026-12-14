import type { Metadata } from "next";
import { WorkspaceHero } from "@/components/sections/office-space/WorkspaceHero";
import { HubFeatures } from "@/components/sections/office-space/HubFeatures";
import { SpaceCategory } from "@/components/sections/office-space/SpaceCategory";
import { Faq } from "@/components/sections/office-space/Faq";

export const metadata: Metadata = {
  title: "Office Space",
  description:
    "Discover inspiring coworking and meeting spaces in Port Harcourt — hotdesks, dedicated desks, private rooms, training and conference rooms.",
};

export default function OfficeSpacePage() {
  return (
    <div className="bg-[var(--color-surface)]">
      <WorkspaceHero />
      <HubFeatures />
      <SpaceCategory />
      <Faq />
    </div>
  );
}
