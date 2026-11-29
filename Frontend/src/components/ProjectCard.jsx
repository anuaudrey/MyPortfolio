/*
 * Author: Audrey Anulegeh
 * lastly modified: November 28 2026
 *
 * Description:
 * This is a reusable project card component that displays information about a project, including its title, description, role, outcome, image, completion date, and technologies used. The component is designed to be visually appealing and responsive, providing a consistent layout for showcasing projects in a portfolio.
*  
*/
import ImageWithFallback from "./ImageWithFallback";

function formatCompletionDate(value) {
  if (!value) return "";

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) return "";

  return date.toLocaleDateString("en-US", {
    month: "long",
    year: "numeric",
    timeZone: "UTC"
  });
}

export default function ProjectCard({ title, description, role, outcome, image, completion, completionDate, technologies = [] }) {
  const formattedDate = formatCompletionDate(completion) || completionDate || "";
  const technologyList = Array.isArray(technologies) ? technologies : [];

  return (
    <article className="overflow-hidden rounded-3xl bg-[#efeae4]">
      <ImageWithFallback src={image} alt={`${title} screenshot`} className="h-56 w-full" />

      <div className="p-6">
        <div className="flex items-baseline justify-between gap-4">
          <h2 className="text-[#292624] text-3xl">{title}</h2>

          {formattedDate && (
            <time className="text-sm text-[#b68f86]">{formattedDate}</time>
          )}
        </div>

        <p className="mt-2 text-[#77716b]">{description}</p>

        {role && (
          <p className="mt-4 text-sm text-[#b68f86]">
            <strong className="font-medium text-[#292624]">My role:</strong> {role}
          </p>
        )}

        {outcome && (
          <p className="mt-1 text-sm text-[#b68f86]">
            <strong className="font-medium text-[#292624]">Outcome:</strong> {outcome}
          </p>
        )}

        {technologyList.length > 0 && (
          <div className="mt-4 flex flex-wrap gap-2">
            {technologyList.map((tech, index) => (
              <span key={index} className="bg-[#292624]/10 text-[#292624]/80 hover:bg-[#292624]/20 text-sm font-medium px-3 py-1 rounded-full">
                {tech}
              </span>
            ))}
          </div>
        )}
      </div>
    </article>
  );
}