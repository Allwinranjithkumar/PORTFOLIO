import { CTA, Marquee, Skills, Timeline } from "@/components/BelowFold";
import Hero from "@/components/Hero";
import ProjectsSection from "@/components/ProjectsSection";
import SectionWheel from "@/components/SectionWheel";
import Statement from "@/components/Statement";
import { getProjectMedia } from "@/lib/media";

export default function Home() {
  return (
    <>
      <Hero />
      <Statement />
      <SectionWheel />
      <ProjectsSection media={getProjectMedia()} />
      <Marquee />
      <Skills />
      <Timeline />
      <CTA />
    </>
  );
}
