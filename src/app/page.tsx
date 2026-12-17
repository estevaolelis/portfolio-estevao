import About from "@/components/About";
import ExperienceSection from "@/components/experience/ExperienceSection";
import Hero from "@/components/Hero";
import ProjectsSection from "@/components/projects/ProjectSection";
import SkillsSection from "@/components/skills/SkillsSection";

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <ProjectsSection />
      <ExperienceSection />
      <SkillsSection />
    </>
  );
}
