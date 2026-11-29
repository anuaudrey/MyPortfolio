
/*
 * Author: Audrey Anulegeh
 * lastly modified: November 28 2026
 *
 * Description:
 * This is the services page component that displays a list of services offered. It fetches service data from the portfolio API and handles loading states and errors gracefully. The component uses reusable components such as PageTransition, SectionHeading, and ServiceCard to create a visually appealing and responsive layout.
 */

import PageTransition from "../components/PageTransition";
import SectionHeading from "../components/SectionHeading";
import { usePortfolio } from "../data/PortfolioData";
import ImageWithFallback from "../components/ImageWithFallback";

export default function Services() {
  const { services, loading, errors, fetchResource } = usePortfolio();

  return (
    <PageTransition>
      <main className="bg-[#f7f4f0]">
        <div className="mx-auto max-w-7xl px-6 py-20 lg:px-8 lg:py-24">

          <SectionHeading title="What I Do" intro="I create thoughtful digital solutions that combine clean development, intuitive design, and purposeful technology." />

          {loading.services ? (
            <div className="mt-16 grid gap-6 md:grid-cols-2">
              {[1, 2, 3, 4].map(index => (
                <div key={index} className="overflow-hidden rounded-3xl border border-[#ded7d0] bg-[#efeae4] animate-pulse">
                  <div className="h-56 bg-[#ded7d0]" />

                  <div className="p-7">
                    <div className="mb-4 h-4 w-16 rounded bg-[#ded7d0]" />
                    <div className="h-7 w-2/3 rounded bg-[#ded7d0]" />
                    <div className="mt-4 h-4 w-full rounded bg-[#ded7d0]" />
                    <div className="mt-3 h-4 w-3/4 rounded bg-[#ded7d0]" />
                  </div>
                </div>
              ))}
            </div>

          ) : errors.services ? (
            <div className="mt-16 py-12 text-center">
              <p className="text-[#77716b]">
                Unable to load services at the moment.
              </p>

              <button type="button" onClick={() => fetchResource("services").catch(() => {})} className="mt-4 text-[#b68f86] underline">
                Try again
              </button>
            </div>

          ) : services.length === 0 ? (
            <p className="mt-16 py-12 text-center text-[#77716b]">
              No services available yet.
            </p>

          ) : (
            <div className="mt-16 grid gap-6 md:grid-cols-2">

              {services.map((service, index) => (
                <article key={service.id || service._id} className="group overflow-hidden rounded-3xl border border-[#ded7d0] bg-[#efeae4] transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">

                  <div className="h-56 overflow-hidden">
                    <ImageWithFallback src={service.image} alt={service.title} className="h-full w-full transition-transform duration-500 group-hover:scale-105" />
                  </div>

                  <div className="p-7">
                    <div className="mb-4 flex items-center gap-3">
                      <span className="text-sm font-medium tracking-[0.2em] text-[#b68f86]">
                        {String(index + 1).padStart(2, "0")}
                      </span>

                      <div className="h-px w-8 bg-[#ded7d0]" />
                    </div>

                    <h2 className="text-2xl font-semibold text-[#292624]">
                      {service.title}
                    </h2>

                    <p className="mt-4 leading-7 text-[#77716b] whitespace-pre-line">
                      {service.description}
                    </p>
                  </div>
                </article>
              ))}

            </div>
          )}

        </div>
      </main>
    </PageTransition>
  );
}