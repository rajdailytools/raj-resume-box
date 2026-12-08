import { Link } from 'react-router-dom';
import { BrandLogo } from './BrandLogo';
import { CATEGORIES } from '../data/categories';
import { getPopularTools } from '../data/tools';

export function Footer() {
  const popularTools = getPopularTools().slice(0, 6);
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#0B1535] text-slate-300 border-t border-slate-800 no-print">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          <div className="space-y-4">
            <Link to="/" className="inline-flex items-center">
              <span className="inline-flex items-center gap-2.5">
                <BrandLogo compact />
                <span className="text-lg font-extrabold tracking-tight text-white">
                  Raj<span className="text-[#A78BFA]">Resume</span>Box
                </span>
              </span>
            </Link>
            <p className="text-sm text-slate-300/90 leading-relaxed">
              Free, privacy-focused online resume, CV, cover letter, and career document tools
              designed to run directly in your browser.
            </p>
            <div className="text-xs text-slate-400 space-y-1">
              <p>Part of the RajToolBox Network</p>
              <p>Founded by Raj Singh Sengar</p>
            </div>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-white mb-4">Popular Tools</h3>
            <ul className="space-y-2.5 text-sm">
              {popularTools.map((tool) => (
                <li key={tool.slug}>
                  <Link
                    to={`/tools/${tool.slug}`}
                    className="text-slate-300 hover:text-[#A78BFA] transition-colors"
                  >
                    {tool.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-white mb-4">Tool Categories</h3>
            <ul className="space-y-2.5 text-sm">
              {CATEGORIES.map((cat) => (
                <li key={cat.slug}>
                  <Link
                    to={`/category/${cat.slug}`}
                    className="text-slate-300 hover:text-[#A78BFA] transition-colors"
                  >
                    {cat.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-white mb-4">Company & Legal</h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/tools" className="text-slate-300 hover:text-[#A78BFA] transition-colors">
                  All 18 Career Tools
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-slate-300 hover:text-[#A78BFA] transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-slate-300 hover:text-[#A78BFA] transition-colors">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link to="/privacy-policy" className="text-slate-300 hover:text-[#A78BFA] transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link to="/disclaimer" className="text-slate-300 hover:text-[#A78BFA] transition-colors">
                  Disclaimer
                </Link>
              </li>
              <li>
                <Link to="/terms-and-conditions" className="text-slate-300 hover:text-[#A78BFA] transition-colors">
                  Terms &amp; Conditions
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-slate-800/90 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>
            &copy; {currentYear} RajResumeBox &middot; RajToolBox Network. All rights reserved.
          </p>
          <p>
            Domain: <span className="text-slate-300">rajresumebox.online</span> &middot; Client-side
            browser processing
          </p>
        </div>
      </div>
    </footer>
  );
}
