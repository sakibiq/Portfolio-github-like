import ProfileSidebar from "@/components/ProfileSidebar";
import HeroBanner from "@/components/HeroBanner";
import AboutSection from "@/components/AboutSection";
import GithubStats from "@/components/GithubStats";
import ToolsGrid from "@/components/ToolsGrid";
import RepoCards from "@/components/RepoCards";
import BadgeRow from "@/components/BadgeRow";
import SupportSection from "@/components/SupportSection";
import FooterScene from "@/components/FooterScene";

export default function Home() {
  return (
    <div className="portfolio-layout relative z-10 max-w-[1200px] mx-auto px-4 py-6">
      <ProfileSidebar />
      <main className="flex flex-col gap-5 min-w-0">
        <HeroBanner />
        <AboutSection />
        <GithubStats />
        <ToolsGrid />
        <RepoCards />
        <BadgeRow />
        <SupportSection />
        <FooterScene />
      </main>
    </div>
  );
}
