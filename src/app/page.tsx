import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import ExperienceSection from "@/components/ExperienceSection";
import ProjectsSection from "@/components/ProjectsSection";
import EducationSection from "@/components/EducationSection";
import SkillsSection from "@/components/SkillsSection";
import ReviewWall from "@/components/ReviewWall";
import Terminal from "@/components/Terminal";
import ContactSection from "@/components/ContactSection";
import Background3DLogo from "@/components/Background3DLogo";

export default function Home() {
  return (
    <>
      <Background3DLogo />
      <Navbar />
      <main className="relative z-10 flex-1 w-full flex flex-col items-stretch overflow-hidden">
        <HeroSection />
        <AboutSection />
        <ExperienceSection />
        <ProjectsSection />
        <SkillsSection />
        <EducationSection />
        <ReviewWall />
        <Terminal />
        <ContactSection />
      </main>
    </>
  );
}
