import CommandBar from "@/components/CommandBar";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import StartupSection from "@/components/StartupSection";
import ProjectsSection from "@/components/ProjectsSection";
import SkillsSection from "@/components/SkillsSection";
import ResearchSection from "@/components/ResearchSection";
import AchievementsSection from "@/components/AchievementsSection";
import CertificatesSection from "@/components/CertificatesSection";
import HackathonGallery from "@/components/HackathonGallery";
import GitHubSection from "@/components/GitHubSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";
import ThemeToggle from "@/components/ThemeToggle";
import Chatbot from "@/components/Chatbot";

const Index = () => {
  return (
    <div className="flex min-h-screen bg-background">
      <CommandBar />
      <ThemeToggle />
      <main className="flex-1 lg:ml-[18vw] lg:min-w-0">
        <div className="max-w-4xl mx-auto px-6 lg:px-12">
          <HeroSection />
          <AboutSection />
          <StartupSection />
          <ProjectsSection />
          <SkillsSection />
          <CertificatesSection />
          <HackathonGallery />
          <ResearchSection />
          <AchievementsSection />
          <GitHubSection />
          <ContactSection />
        </div>
        <Footer />
      </main>
      <Chatbot />
    </div>
  );
};

export default Index;
