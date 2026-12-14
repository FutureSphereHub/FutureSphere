import type { Metadata } from "next";
import { FaLaptop, FaChartBar, FaHandshake } from "react-icons/fa";
import { ComingSoonBlock } from "@/components/ComingSoonBlock";

export const metadata: Metadata = {
  title: "MSME Digitalisation",
  description:
    "Take your business fully digital — modern tools, smarter operations, bigger reach.",
};

export default function MsmeDigitalPage() {
  return (
    <ComingSoonBlock
      eyebrow="MSME Digitalisation · Coming Soon"
      title={
        <>
          Take your business{" "}
          <span className="text-gradient-brand">fully digital</span>
        </>
      }
      tagline="Modern tools. Smarter operations. Bigger reach."
      description="We're preparing a digital transformation hub for Micro, Small, and Medium Enterprises — learn how to digitalize operations, reach new customers, and scale sustainably."
      accentIcon={<FaLaptop />}
      features={[
        { icon: <FaLaptop />, label: "Tech Solutions" },
        { icon: <FaChartBar />, label: "Data & Insights" },
        { icon: <FaHandshake />, label: "Business Growth" },
      ]}
    />
  );
}
