import HeroSection from "@/components/sections/HeroSection";
import { Wrapper } from "@/components/sections/Wrapper";
import { ChoosePath } from "@/components/sections/ChoosePath";
import { Whathappening } from "@/components/sections/Whathappening";
import Partners from "@/components/sections/Partners";
import { JoinSection } from "@/components/sections/JoinSection";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <Wrapper />
      <ChoosePath />
      <Whathappening />
      <Partners />
      <JoinSection />
    </>
  );
}
