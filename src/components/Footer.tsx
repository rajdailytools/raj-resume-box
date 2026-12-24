import { Link } from 'react-router-dom';
import { ExternalLink, Mail } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { PARENT_NETWORK } from '../data/network';
import { TOOLS } from '../data/tools';

export function Footer() {
  return (
    <footer className="bg-[#151238] text-violet-100/90 border-t border-violet-900/60 no-print">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-9 lg:gap-6">
          {/* Brand Summary */}
          <div className="sm:col-span-2 lg:col-span-3 space-y-4">
            <Link to="/" className="inline-flex items-center">
              <BrandLogo inverted />
            </Link>
            <p className="text-sm font-semibold text-[#FDBA74]">
              Build Your Resume. Showcase Your Skills. Advance Your Career.
            </p>
            <p className="text-xs sm:text-sm text-violet-200/80 leading-relaxed">
              Practical resume builders, CV makers, cover letters, and career tools running privately in your browser — part of the {PARENT_NETWORK.name}.
            </p>
          </div>

          {/* Platform */}
          <div className="lg:col-span-2">
            <h3 className="text-sm font-bold text-white mb-4">Platform</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/" className="text-violet-200/85 hover:text-[#FDBA74] transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/tools" className="text-violet-200/85 hover:text-[#FDBA74] transition-colors">
                  Tools ({TOOLS.length})
                </Link>
              </li>
              <li>
                <Link to="/categories" className="text-violet-200/85 hover:text-[#FDBA74] transition-colors">
                  Categories
                </Link>
              </li>
              <li>
                <Link to="/guides" className="text-violet-200/85 hover:text-[#FDBA74] transition-colors">
                  Guides
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-violet-200/85 hover:text-[#FDBA74] transition-colors">
                  About RajResumeBox
                </Link>
              </li>
            </ul>
          </div>

          {/* Founder */}
          <div className="lg:col-span-2">
            <h3 className="text-sm font-bold text-white mb-4">Founder</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/about-founder/" className="text-violet-200/85 hover:text-[#FDBA74] transition-colors">
                  Raj Singh Sengar
                </Link>
              </li>
              <li>
                <Link to="/about-founder/" className="text-violet-200/85 hover:text-[#FDBA74] transition-colors">
                  About the Founder
                </Link>
              </li>
              <li>
                <Link to="/about-founder/#network" className="text-violet-200/85 hover:text-[#FDBA74] transition-colors">
                  RajToolBox Network
                </Link>
              </li>
            </ul>
          </div>

          {/* Our Network */}
          <div className="lg:col-span-2">
            <h3 className="text-sm font-bold text-white mb-4">Our Network</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/about-founder/#network" className="text-violet-200/85 hover:text-[#FDBA74] transition-colors">
                  View All 26 Websites
                </Link>
              </li>
              <li>
                <a
                  href={PARENT_NETWORK.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-violet-200/85 hover:text-[#FDBA74] transition-colors"
                >
                  <span>Visit {PARENT_NETWORK.websiteName}</span>
                  <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                </a>
              </li>
            </ul>
          </div>

          {/* Contact & Legal */}
          <div className="lg:col-span-3 space-y-5">
            <div>
              <h3 className="text-sm font-bold text-white mb-3">Contact</h3>
              <a
                href={`mailto:${PARENT_NETWORK.contactEmail}`}
                className="inline-flex items-center gap-2 text-sm text-[#FDBA74] hover:text-white transition-colors break-all"
              >
                <Mail className="w-4 h-4 shrink-0" />
                <span>{PARENT_NETWORK.contactEmail}</span>
              </a>
            </div>
            <div>
              <h3 className="text-sm font-bold text-white mb-3">Legal</h3>
              <ul className="space-y-1.5 text-sm">
                <li>
                  <Link to="/privacy-policy" className="text-violet-200/85 hover:text-[#FDBA74] transition-colors">
                    Privacy Policy
                  </Link>
                </li>
                <li>
                  <Link to="/terms-and-conditions" className="text-violet-200/85 hover:text-[#FDBA74] transition-colors">
                    Terms &amp; Conditions
                  </Link>
                </li>
                <li>
                  <Link to="/disclaimer" className="text-violet-200/85 hover:text-[#FDBA74] transition-colors">
                    Disclaimer
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-violet-900/70 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-violet-300/75">
          <p>
            &copy; 2026 RajResumeBox. Part of RajToolBox Network. All Rights Reserved.
          </p>
          <p>
            Official Domain: <span className="text-violet-100">www.rajresumebox.online</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
