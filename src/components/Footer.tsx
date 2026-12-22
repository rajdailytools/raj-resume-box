import { Link } from 'react-router-dom';
import { BrandLogo } from './BrandLogo';
import { CATEGORIES } from '../data/categories';
import { COUNTRIES } from '../data/countries';
import { getPopularTools, TOOLS } from '../data/tools';

export function Footer() {
  const popularTools = getPopularTools().slice(0, 7);
  const topCategories = CATEGORIES.slice(0, 8);
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#151238] text-violet-100/90 border-t border-violet-900/60 no-print">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          <div className="space-y-4">
            <Link to="/" className="inline-flex items-center">
              <BrandLogo inverted />
            </Link>
            <p className="text-sm font-semibold text-[#FDBA74]">
              Build Your Resume. Shape Your Future.
            </p>
            <p className="text-sm text-violet-200/80 leading-relaxed">
              Free, privacy-focused online resume, CV, cover letter, and career document tools
              designed to run directly in your browser.
            </p>
            <div className="text-xs text-violet-300/75 space-y-1">
              <p>Part of the RajToolBox Network</p>
              <p>Owner / Founder: Raj Singh Sengar</p>
            </div>
          </div>

          <div>
            <h3 className="text-sm font-bold text-white mb-4">Popular Tools</h3>
            <ul className="space-y-2 text-sm">
              {popularTools.map((tool) => (
                <li key={tool.slug}>
                  <Link
                    to={`/tools/${tool.slug}`}
                    className="text-violet-200/85 hover:text-[#FDBA74] transition-colors"
                  >
                    {tool.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-bold text-white mb-4">Top Categories</h3>
            <ul className="space-y-2 text-sm">
              {topCategories.map((cat) => (
                <li key={cat.slug}>
                  <Link
                    to={`/category/${cat.slug}`}
                    className="text-violet-200/85 hover:text-[#FDBA74] transition-colors"
                  >
                    {cat.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  to="/categories"
                  className="text-[#A78BFA] font-semibold hover:text-white transition-colors"
                >
                  View all 15 categories &rarr;
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-bold text-white mb-4">Platform &amp; Legal</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/tools" className="text-violet-200/85 hover:text-[#FDBA74] transition-colors">
                  All {TOOLS.length} Career Tools
                </Link>
              </li>
              <li>
                <Link to="/countries" className="text-violet-200/85 hover:text-[#FDBA74] transition-colors">
                  Tools by Country ({COUNTRIES.length})
                </Link>
              </li>
              <li>
                <Link to="/saved" className="text-violet-200/85 hover:text-[#FDBA74] transition-colors">
                  Saved Tools
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-violet-200/85 hover:text-[#FDBA74] transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-violet-200/85 hover:text-[#FDBA74] transition-colors">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link to="/privacy-policy" className="text-violet-200/85 hover:text-[#FDBA74] transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link to="/disclaimer" className="text-violet-200/85 hover:text-[#FDBA74] transition-colors">
                  Disclaimer
                </Link>
              </li>
              <li>
                <Link to="/terms-and-conditions" className="text-violet-200/85 hover:text-[#FDBA74] transition-colors">
                  Terms &amp; Conditions
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-violet-900/70 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-violet-300/75">
          <span className="font-semibold text-violet-200">Country Pages:</span>
          {COUNTRIES.map((country) => (
            <Link
              key={country.slug}
              to={`/country/${country.slug}/`}
              className="hover:text-[#FDBA74] transition-colors"
            >
              {country.shortName}
            </Link>
          ))}
        </div>

        <div className="mt-6 pt-6 border-t border-violet-900/70 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-violet-300/70">
          <p>
            &copy; {currentYear} RajResumeBox &middot; RajToolBox Network &middot; Raj Singh Sengar. All rights reserved.
          </p>
          <p>
            Domain: <span className="text-violet-100">rajresumebox.online</span> &middot; Client-side
            browser processing
          </p>
        </div>
      </div>
    </footer>
  );
}
