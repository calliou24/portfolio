import ExperienceSection from "./components/ExperienceSection";
import FloatingMenu from "./components/FloatingMenu";
import ProfileDetails from "./components/ProfileDetails";
import ProjectsSection from "./components/ProjectsSection";
import ServicesSection from "./components/ServicesSection";
import TechStackSection from "./components/TechStackSection";

export default function Home() {
  return (
    <main className="max-w-screen min-h-screen flex justify-center scroll-smooth">
      <section className="w-11/12 max-w-8xl">
        <FloatingMenu />
        <article className="h-screen">
          <ProfileDetails />
        </article>
        <section className="flex flex-col gap-60 pb-60">
          <article>
            <ServicesSection />
          </article>
          <article>
            <ExperienceSection />
          </article>
          <article>
            <ProjectsSection />
          </article>
          <article>
            <TechStackSection />
          </article>
        </section>
      </section>
    </main>
  );
}
