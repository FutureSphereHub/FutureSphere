"use client";

import React from "react";
import { PageHero } from "../../PageHero";

export const WorkspaceHero: React.FC = () => {
  const scrollToSpaces = () =>
    document.getElementById("spaces")?.scrollIntoView({ behavior: "smooth" });

  return (
    <PageHero
      eyebrow="Workspace · Port Harcourt"
      title={
        <>
          Work. Meet.{" "}
          <span className="text-gradient-lime">Collaborate.</span>
        </>
      }
      subtitle="Discover inspiring coworking and meeting spaces designed for founders, creators, and teams shaping the future of business in Port Harcourt."
      backgroundImage="/images/office-space.png"
      primaryCta={{ label: "Book a Space", onClick: scrollToSpaces }}
      secondaryCta={{
        label: "Explore Features",
        onClick: () =>
          document
            .getElementById("features")
            ?.scrollIntoView({ behavior: "smooth" }),
      }}
      stats={[
        { value: "6+", label: "Space types" },
        { value: "24/7", label: "Power" },
        { value: "500+", label: "Members" },
      ]}
    />
  );
};
