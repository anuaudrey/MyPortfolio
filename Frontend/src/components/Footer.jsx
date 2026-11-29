/*
 * Author: Audrey Anulegeh
 * lastly modified: 3 October 2026
 *
 * Description:
 * This is a modular footer component that displays the logo, a brief message, personal contact information, and social media links. 
 * It is designed to be responsive and visually consistent with the overall portfolio design.
 * 
 * Image/Icons credits:
 * Logo: Created by Audrey Anulegeh
 * icons: gotten from https://www.flaticon.com/free-icons/github and https://www.flaticon.com/free-icons/linkedin
 */
import { Link } from "react-router-dom";
import { usePortfolio } from "../data/PortfolioData";
import logo from "../assets/images/logo.png";
import github from "../assets/images/github.png";
import linkedin from "../assets/images/linkedin.png";

function Footer() {
  const { profile, loading } = usePortfolio();

  return (
    <footer className="border-t border-[#ded7d0] bg-[#f7f4f0] mt-60">
      <div className="mx-auto flex min-h-[150px] max-w-7xl flex-col items-center justify-between gap-6 px-6 py-8 text-center md:flex-row md:text-left lg:px-8">

        <div className="flex items-center gap-4">
          <Link to="/">
            <img
              src={logo}
              alt="Logo"
              className="h-12 w-12 rounded-full object-cover"
            />
          </Link>

          <p className="max-w-[200px] text-xs leading-5 text-[#77716b]">
            Designing thoughtful digital experiences through creativity and
            technology.
          </p>
        </div>

        <div className="flex flex-col gap-1 text-xs text-[#77716b]">

          {loading.profile ? (
            <p>Loading contact information...</p>
          ) : (
            <>
              {profile.email && (
                <a
                  href={`mailto:${profile.email}`}
                  className="transition-colors hover:text-[#292624]"
                >
                  {profile.email}
                </a>
              )}

              {personal.phone && (
                <a
                  href={`tel:${personal.phone}`}
                  className="transition-colors hover:text-[#292624]"
                >
                  {personal.phone}
                </a>
              )}

              {profile.location && (
                <p>{profile.location}</p>
              )}
            </>
          )}

        </div>

        <div className="flex items-center gap-4">

          {profile.githubUrl && (
            <a
              target="_blank"
              rel="noopener noreferrer"
              href={profile.githubUrl}
              aria-label="GitHub profile"
            >
              <img
                src={github}
                alt="GitHub"
                className="h-5 w-5"
              />
            </a>
          )}

          {profile.linkedinUrl && (
            <a
              target="_blank"
              rel="noopener noreferrer"
              href={profile.linkedinUrl}
              aria-label="LinkedIn profile"
            >
              <img
                src={linkedin}
                alt="LinkedIn"
                className="h-5 w-5"
              />
            </a>
          )}

        </div>
      </div>
    </footer>
  );
}

export default Footer;