/*
 * Author: Audrey Anulegeh
 * lastly modified: 3 October 2026
 *
 * Description:
 * This is the Projects page of the portfolio website. It showcases a collection of projects that i have worked on, providing details such as the project title, description, role, outcome, image, completion date, and technologies used. The page utilizes reusable components like PageTransition, SectionHeading, and ProjectCard to create a visually appealing and responsive layout.  
 */
import PageTransition from "../components/PageTransition";
import SectionHeading from "../components/SectionHeading";
import ProjectCard from "../components/ProjectCard";
import { usePortfolio } from "../data/PortfolioData";

function Projects() {
  const { projects, loading, errors, fetchResource } = usePortfolio();

  return (
    <PageTransition>
      <SectionHeading title="Projects" intro="A few things I have built, and what I did on each." />

      {loading.projects ? (
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3].map(item => (
            <div key={item} className="overflow-hidden rounded-3xl bg-[#efeae4] animate-pulse">
              <div className="h-56 w-full bg-[#292624]/10" />

              <div className="p-6 space-y-4">
                <div className="h-8 w-2/3 rounded bg-[#292624]/10" />
                <div className="h-4 w-full rounded bg-[#292624]/10" />
                <div className="h-4 w-4/5 rounded bg-[#292624]/10" />
                <div className="h-4 w-1/2 rounded bg-[#292624]/10" />

                <div className="flex gap-2">
                  <div className="h-7 w-16 rounded-full bg-[#292624]/10" />
                  <div className="h-7 w-20 rounded-full bg-[#292624]/10" />
                  <div className="h-7 w-16 rounded-full bg-[#292624]/10" />
                </div>
              </div>
            </div>
          ))}
        </div>

      ) : errors.projects ? (
        <div className="py-16 text-center">
          <p className="text-[#77716b]">Unable to load projects at the moment.</p>

          <button type="button" onClick={() => fetchResource("projects").catch(() => {})} className="mt-4 text-[#b68f86] font-medium hover:underline">
            Try again
          </button>
        </div>

      ) : projects.length === 0 ? (
        <div className="py-16 text-center">
          <p className="text-[#77716b]">No projects available yet.</p>
        </div>

      ) : (
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {projects.map(project => (
            <ProjectCard key={project.id || project._id} {...project} />
          ))}
        </div>
      )}
    </PageTransition>
  );
}

export default Projects;