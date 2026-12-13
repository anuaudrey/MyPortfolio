import { Link } from "react-router-dom";
import { ArrowLeft, Sparkles } from "lucide-react";
import PageTransition from "./PageTransition";
import Logo from "../assets/images/logo.png";

export default function AuthLayout({ title, subtitle, children }) {
  return (
    <PageTransition>
      <div className="grid min-h-screen bg-[#f7f4f0] lg:grid-cols-[0.9fr_1.1fr]">
        <div className="relative hidden overflow-hidden bg-[#E8C7C8]/60 lg:flex lg:flex-col lg:justify-between lg:p-12 xl:p-16">
          <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full border border-white/50" />
          <div className="absolute -bottom-40 -left-32 h-[500px] w-[500px] rounded-full border border-white/50" />
          <div className="absolute -bottom-24 -left-16 h-96 w-96 rounded-full border border-white/50" />

          <Link to="/" className="relative z-10 w-fit">
            <img src={Logo} alt="Portfolio logo" className="h-16 w-16 object-contain" />
          </Link>

          <div className="relative z-10 max-w-lg">
            <Sparkles size={32} strokeWidth={1.2} className="mb-6 text-[#b68f86]" />

            <p className="mb-5 text-xs uppercase tracking-[0.3em] text-[#77716b]">
              Creativity meets technology
            </p>

            <h2 className="font-display text-5xl leading-tight text-[#292624] xl:text-6xl">
              Thoughtfully designed. Purposefully built.
            </h2>

            <p className="mt-6 max-w-sm text-base leading-7 text-[#77716b]">
              A space where creativity, technology and meaningful digital experiences come together.
            </p>
          </div>

          <p className="relative z-10 text-xs tracking-widest text-[#77716b]">
            {new Date().getFullYear()}
          </p>
        </div>

        <div className="flex min-w-0 flex-col px-6 py-8 sm:px-12 lg:px-16">
          <Link to="/" className="flex w-fit items-center gap-2 text-sm text-[#77716b] transition-colors hover:text-[#b68f86]">
            <ArrowLeft size={17} />
            Back to portfolio
          </Link>

          <div className="flex flex-1 items-center justify-center py-12">
            <div className="w-full max-w-md">
              <img src={Logo} alt="Portfolio logo" className="mb-8 h-16 w-16 object-contain lg:hidden" />

              <div className="mb-9">
                <p className="mb-3 text-xs uppercase tracking-[0.25em] text-[#b68f86]">
                  Your account
                </p>

                <h1 className="font-display text-4xl leading-tight text-[#292624] sm:text-5xl">
                  {title}
                </h1>

                <p className="mt-3 text-sm leading-6 text-[#77716b]">
                  {subtitle}
                </p>
              </div>

              {children}
            </div>
          </div>
        </div>
      </div>
    </PageTransition>
  );
}