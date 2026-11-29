
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { usePortfolio } from "../data/PortfolioData";
import SectionHeading from "./SectionHeading";

function Intro() {
  const { profile, loading, errors } = usePortfolio();

  return (
    <section className="bg-white px-6 py-24 lg:px-8 lg:py-32">
      <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.7fr_1.3fr]">

        <SectionHeading
          number="01"
          eyebrow="About"
          title="Technology with intention."
        />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-2xl"
        >

          {loading.profile ? (
            <div className="animate-pulse space-y-4">
              <div className="h-8 w-full rounded bg-[#e9e2dc]" />
              <div className="h-8 w-3/4 rounded bg-[#e9e2dc]" />
              <div className="mt-7 h-4 w-full rounded bg-[#f0ebe7]" />
              <div className="h-4 w-full rounded bg-[#f0ebe7]" />
              <div className="h-4 w-2/3 rounded bg-[#f0ebe7]" />
            </div>
          ) : errors.profile ? (
            <p className="text-base text-[#77716b]">
              Profile information is temporarily unavailable.
            </p>
          ) : (
            <>
              {profile.mission && (
                <p className="font-serif text-3xl leading-tight text-[#292624] md:text-4xl whitespace-pre-line">
                  {profile.mission}
                </p>
              )}

              {profile.about && (
                <p className="mt-7 text-base leading-7 text-[#77716b] whitespace-pre-line">
                  {profile.about}
                </p>
              )}
            </>
          )}

          <Link
            to="/about"
            className="mt-8 inline-flex border-b border-[#292624] pb-1 text-sm font-medium text-[#292624]"
          >
            Discover more about me →
          </Link>

        </motion.div>
      </div>
    </section>
  );
}

export default Intro;