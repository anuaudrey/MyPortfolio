/*
 * Author: Audrey Anulegeh
 * lastly modified: November 28 2026
 *
 * Description:
 * This is a footer component that displays contact information and social media links. It provides users with ways to reach out and connect with the portfolio owner.
 */
import { Link } from "react-router-dom";
import { usePortfolio } from "../data/PortfolioData";
import github from "../assets/images/github.png";
import linkedin from "../assets/images/linkedin.png";

function Footer() {
  const { profile, loading } = usePortfolio();

  return (
    <footer className="border-t border-[#ded7d0] bg-[#f7f4f0] mt-60">
      <div className="mx-auto flex min-h-[150px] max-w-7xl flex-col items-center justify-between gap-6 px-6 py-8 text-center md:flex-row md:text-left lg:px-8">

        <div className="flex items-center gap-4">
          <Link to="/">
            <img src={profile.logo} alt="Logo" className="h-12 w-12 rounded-full object-cover" />
          </Link>

          <p className="max-w-[200px] text-xs leading-5 text-[#77716b]">
            Designing thoughtful digital experiences through creativity and technology.
          </p>
        </div>

        <div className="flex flex-col gap-1 text-xs text-[#77716b]">

          {loading.profile ? (
            <p>Loading contact information...</p>
          ) : (
            <>
              {profile.email && (
                <a href={`mailto:${profile.email}`} className="transition-colors hover:text-[#292624]">
                  {profile.email}
                </a>
              )}

              {profile.location && (
                <p>{profile.location}</p>
              )}
            </>
          )}

          {profile.phone && (
            <a href={`tel:${profile.phone.replace(/[^\d+]/g, "")}`} className="transition-colors hover:text-[#292624]">
              {profile.phone}
            </a>
          )}

        </div>

        <div className="flex items-center gap-4">

          {profile.githubUrl && (
            <a target="_blank" rel="noopener noreferrer" href={profile.githubUrl} aria-label="GitHub profile">
              <img src={github} alt="GitHub" className="h-5 w-5" />
            </a>
          )}

          {profile.linkedinUrl && (
            <a target="_blank" rel="noopener noreferrer" href={profile.linkedinUrl} aria-label="LinkedIn profile">
              <img src={linkedin} alt="LinkedIn" className="h-5 w-5" />
            </a>
          )}

        </div>
      </div>
    </footer>
  );
}

export default Footer;