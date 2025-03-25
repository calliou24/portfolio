import ExperienceSection from "./components/ExperienceSection";
import FloatingMenu from "./components/FloatingMenu";
import ProfileDetails from "./components/ProfileDetails";
import ProjectsSection from "./components/ProjectsSection";
import TechStackSection from "./components/TechStackSection";

export default function Home() {
  return (
    <main className="max-w-screen min-h-screen h-auto flex justify-center ">
      <section className="inset-0 w-10/12 max-w-6xl flex flex-col">
        <FloatingMenu />
        <article className="h-screen">
          <ProfileDetails />
        </article>
        <article className="flex flex-col gap-30 pb-10 ">
          <ExperienceSection />
          <ProjectsSection />
          <TechStackSection />
        </article>
      </section>
    </main>
  );
}
