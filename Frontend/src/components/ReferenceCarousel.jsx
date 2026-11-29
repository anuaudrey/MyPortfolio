/*
 * Author: Audrey Anulegeh
 * lastly modified: 3 October 2026
 *
 * Description:
 * This is a reusable reference carousel component that displays a testimonial(reference) from a client or colleague. It includes the person's name, company, position, and their quote. The carousel allows users to navigate through multiple testimonials using previous and next buttons, as well as indicators for each testimonial.
 */
/*
 * Author: Audrey Anulegeh
 * lastly modified: 3 October 2026
 *
 * Description:
 * This is a reusable technology carousel component that displays a horizontal scrolling list of technologies I work with. Each technology is represented by its icon and name.
 */
import { useState, useEffect } from "react";
import { usePortfolio } from "../data/PortfolioData";

export default function ReferenceCarousel() {
  const { references, loading, errors, fetchResource } = usePortfolio();
  const [currentIndex, setCurrentIndex] = useState(0);

  const referenceCount = references.length;
  const activeIndex = referenceCount > 0 ? Math.min(currentIndex, referenceCount - 1) : 0;
  const currentReference = references[activeIndex];

  useEffect(() => {
    setCurrentIndex(previousIndex => Math.min(previousIndex, Math.max(referenceCount - 1, 0)));
  }, [referenceCount]);

  function showPrevious() {
    if (!referenceCount) return;

    setCurrentIndex(previousIndex => (previousIndex - 1 + referenceCount) % referenceCount);
  }

  function showNext() {
    if (!referenceCount) return;

    setCurrentIndex(previousIndex => (previousIndex + 1) % referenceCount);
  }

  return (
    <section className="bg-[#f7f4f0] px-6 py-20">
      <div className="mx-auto max-w-4xl">

        <div className="text-center">
          <p className="text-xs font-medium uppercase tracking-[0.25em] text-[#b68f86]">
            References
          </p>

          <h2 className="mt-3 text-4xl text-[#292624]">
            Kind words from others
          </h2>
        </div>

        <div className="relative mt-12 rounded-3xl border border-[#ded7d0] bg-[#efeae4] px-8 py-10 text-center shadow-sm sm:px-14">

          {loading.references ? (
            <div className="animate-pulse">
              <div className="mx-auto h-6 w-full rounded bg-[#ded7d0]" />
              <div className="mx-auto mt-3 h-6 w-3/4 rounded bg-[#ded7d0]" />
              <div className="mx-auto mt-8 h-4 w-32 rounded bg-[#ded7d0]" />
              <div className="mx-auto mt-3 h-4 w-40 rounded bg-[#ded7d0]" />
            </div>

          ) : errors.references ? (
            <div className="py-8">
              <p className="text-[#77716b]">
                Unable to load references at the moment.
              </p>

              <button type="button" onClick={() => fetchResource("references").catch(() => {})} className="mt-4 text-[#b68f86] underline">
                Try again
              </button>
            </div>

          ) : !currentReference ? (
            <p className="py-8 text-[#77716b]">
              No references available yet.
            </p>

          ) : (
            <>
              <p className="text-2xl leading-9 text-[#292624] whitespace-pre-line">
                “{currentReference.testimonial}”
              </p>

              <div className="mt-8">
                <p className="font-medium text-[#292624]">
                  {currentReference.name}
                </p>

                <p className="mt-1 text-sm text-[#77716b]">
                  {currentReference.position}
                </p>

                <p className="text-sm text-[#b68f86]">
                  {currentReference.company}
                </p>
              </div>

              {referenceCount > 1 && (
                <div className="mt-8 flex items-center justify-center gap-3">
                  <button type="button" onClick={showPrevious} aria-label="Previous reference" className="flex h-10 w-10 items-center justify-center rounded-full border border-[#ded7d0] text-[#292624] transition-colors hover:bg-[#292624] hover:text-white">
                    ←
                  </button>

                  <button type="button" onClick={showNext} aria-label="Next reference" className="flex h-10 w-10 items-center justify-center rounded-full border border-[#ded7d0] text-[#292624] transition-colors hover:bg-[#292624] hover:text-white">
                    →
                  </button>
                </div>
              )}
            </>
          )}
        </div>

        {!loading.references && !errors.references && referenceCount > 1 && (
          <div className="mt-6 flex justify-center gap-2">
            {references.map((reference, index) => (
              <button key={reference.id || reference._id} type="button" onClick={() => setCurrentIndex(index)} aria-label={`Show reference ${index + 1}`} aria-current={index === activeIndex ? "true" : undefined} className={`h-2 rounded-full transition-all ${index === activeIndex ? "w-8 bg-[#b68f86]" : "w-2 bg-[#ded7d0]"}`} />
            ))}
          </div>
        )}

      </div>
    </section>
  );
}