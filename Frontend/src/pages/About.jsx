/*
 * Author: Audrey Anulegeh
 * lastly modified: November 28 2026
 *
 * Description:
  * This is the about page component that displays information about the portfolio owner, including their profile picture, name, title, biography, and a link to view their resume. It fetches data from the portfolio API and handles loading states and errors gracefully.
*/
import Button from "../components/Button";
import ImageWithFallback from "../components/ImageWithFallback";
import PageTransition from "../components/PageTransition";
import SectionHeading from "../components/SectionHeading";
import { usePortfolio } from "../data/PortfolioData";

export default function About() {
  const { profile, biography, loading, errors, fetchResource } = usePortfolio();

  return (
    <PageTransition>
      <SectionHeading title="About me" />

      <div className="grid items-start gap-12 md:grid-cols-[1fr_1.4fr]">
        {loading.profile ? (
          <div className="aspect-square w-full rounded-t-[10rem] rounded-b-3xl bg-[#e8dfd8] animate-pulse" />
        ) : (
          <ImageWithFallback src={profile.picture} alt={`Headshot of ${profile.name || "portfolio owner"}`} className="aspect-square w-full rounded-t-[10rem] rounded-b-3xl" />
        )}

        <div>
          {loading.profile ? (
            <div className="animate-pulse">
              <div className="h-10 w-3/4 rounded-lg bg-[#e8dfd8]" />
              <div className="mt-3 h-5 w-1/2 rounded-lg bg-[#e8dfd8]" />
            </div>
          ) : (
            <>
              <h2 className="font-display text-4xl">{profile.name}</h2>
              <p className="mt-1 text-[#77716b]">{profile.title}</p>
            </>
          )}

          {errors.profile && (
            <div className="mt-4">
              <p className="text-sm text-[#77716b]">Unable to load profile information.</p>
              <button type="button" onClick={() => fetchResource("profile").catch(() => {})} className="mt-2 text-sm text-[#b68f86] underline">
                Try again
              </button>
            </div>
          )}

          <div className="space-y-5 mt-7">
            {biography.map((paragraph, index) => (
              <p key={index} className="text-base leading-7 text-[#77716b]">
                {paragraph}
              </p>
            ))}
          </div>

          {!loading.profile && profile.resumeUrl && (
            <div className="mt-8">
              <Button href={profile.resumeUrl}>
                View Resume
              </Button>
            </div>
          )}
        </div>
      </div>
    </PageTransition>
  );
}