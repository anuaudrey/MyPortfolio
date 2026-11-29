/*
 * Author: Audrey Anulegeh
 * lastly modified: November 28 2026
 *
 * Description:
 * This is the references page component that displays testimonials from clients and colleagues. It fetches reference data from the portfolio API and handles loading states and errors gracefully. The component uses reusable components such as PageTransition, SectionHeading, and ReferenceCard to create a visually appealing and responsive layout.
 */

import PageTransition from "../components/PageTransition";
import SectionHeading from "../components/SectionHeading";
import ReferenceCard from "../components/ReferenceCard";
import { usePortfolio } from "../data/PortfolioData";

export default function References() {
  const { references, loading, errors, fetchResource } = usePortfolio();

  return (
    <PageTransition>
      <SectionHeading title="References" intro="Kind words from people I have worked with." />

      {loading.references ? (
        <div className="grid gap-6 md:grid-cols-2">
          {[1, 2].map(index => (
            <div key={index} className="rounded-3xl bg-[#E8C7C8]/60 p-7 animate-pulse">
              <div className="h-6 w-full rounded bg-[#ded7d0]" />
              <div className="mt-3 h-6 w-3/4 rounded bg-[#ded7d0]" />
              <div className="mt-5 h-4 w-1/2 rounded bg-[#ded7d0]" />
            </div>
          ))}
        </div>

      ) : errors.references ? (
        <div className="py-12 text-center">
          <p className="text-[#77716b]">Unable to load references at the moment.</p>
          <button type="button" onClick={() => fetchResource("references").catch(() => {})} className="mt-4 text-[#b68f86] underline">
            Try again
          </button>
        </div>

      ) : references.length === 0 ? (
        <p className="py-12 text-center text-[#77716b]">
          No references available yet.
        </p>

      ) : (
        <div className="grid gap-6 md:grid-cols-2">
          {references.map(reference => (
            <ReferenceCard key={reference.id || reference._id} {...reference} />
          ))}
        </div>
      )}
    </PageTransition>
  );
}