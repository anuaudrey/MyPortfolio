/*
 * Author: Audrey Anulegeh
 * lastly modified: November 28 2026
 *
 * Description:
 * This is the contact page component that allows visitors to get in touch with the portfolio owner. It includes a contact form and displays available contact methods. The component fetches data from the portfolio API and handles loading states and errors gracefully.

*/

import PageTransition from "../components/PageTransition";
import ContactForm from "../components/ContactForm";
import SectionHeading from "../components/SectionHeading";
import { usePortfolio } from "../data/PortfolioData";

function Contact() {
  const { profile, loading, errors, fetchResource } = usePortfolio();

  return (
    <PageTransition>
      <div className="mx-auto max-w-7xl px-6 py-20 lg:px-8 lg:py-24">
        <div className="grid gap-12 md:grid-cols-[1fr_1.5fr]">
          <div>
            <SectionHeading title="Contact me" intro="Send a message and I will reply as soon as I can." />

            <aside className="mt-8 rounded-3xl bg-[#E8C7C8]/60 p-7">
              <dl className="space-y-6">
                <div>
                  <dt className="text-sm text-[#77716b]">Email</dt>
                  <dd className="mt-1">
                    {loading.profile ? (
                      <div className="h-5 w-48 animate-pulse rounded bg-[#ded7d0]" />
                    ) : profile.email ? (
                      <a href={`mailto:${profile.email}`} className="break-all text-[#292624] underline underline-offset-4 transition-colors hover:text-[#b68f86]">
                        {profile.email}
                      </a>
                    ) : (
                      <span className="text-[#77716b]">Not available</span>
                    )}
                  </dd>
                </div>

                <div>
                  <dt className="text-sm text-[#77716b]">Phone</dt>
                  <dd className="mt-1 text-[#292624]">
                    {profile.phone ? (
                      <a href={`tel:${profile.phone.replace(/[^\d+]/g, "")}`}>
                        {profile.phone}
                      </a>
                    ) : (
                      <span className="text-[#77716b]">Not available</span>
                    )}
                  </dd>
                </div>

                <div>
                  <dt className="text-sm text-[#77716b]">Location</dt>
                  <dd className="mt-1 text-[#292624]">
                    {loading.profile ? (
                      <div className="h-5 w-32 animate-pulse rounded bg-[#ded7d0]" />
                    ) : (
                      profile.location || "Not available"
                    )}
                  </dd>
                </div>
              </dl>

              {errors.profile && (
                <div className="mt-6">
                  <p className="text-sm text-[#77716b]">Unable to load contact information.</p>
                  <button type="button" onClick={() => fetchResource("profile").catch(() => {})} className="mt-2 text-sm text-[#b68f86] underline">
                    Try again
                  </button>
                </div>
              )}
            </aside>
          </div>

          <ContactForm />
        </div>
      </div>
    </PageTransition>
  );
}

export default Contact;