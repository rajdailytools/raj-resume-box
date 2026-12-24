import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ChevronRight,
  Code2,
  Compass,
  Cpu,
  ExternalLink,
  FileText,
  Globe,
  GraduationCap,
  Layers,
  Layout,
  Mail,
  Sparkles,
  Target,
  Zap,
} from 'lucide-react';
import { NetworkDirectory } from '../components/NetworkDirectory';
import { PARENT_NETWORK } from '../data/network';
import { useSeo } from '../hooks/useSeo';

const FOUNDER_PHOTO = '/assets/aistudio/1798105788942_f4e31304.jpg';

const AREAS_OF_INTEREST = [
  {
    title: 'Website Development',
    description: 'Building clean, responsive, and accessible websites focused on speed and clarity.',
    icon: Code2,
    gradient: 'from-[#6D28D9] to-[#A78BFA]',
  },
  {
    title: 'Web Technologies',
    description: 'Exploring modern frontend architectures, standards, and browser-based utilities.',
    icon: Cpu,
    gradient: 'from-[#2563EB] to-[#3B82F6]',
  },
  {
    title: 'Resume & Career Tools',
    description: 'Designing practical resume builders, CV tools, and structured document helpers.',
    icon: FileText,
    gradient: 'from-[#7C3AED] to-[#C026D3]',
  },
  {
    title: 'Digital Platform Development',
    description: 'Creating focused platforms organized together under the RajToolBox Network.',
    icon: Layers,
    gradient: 'from-[#0EA5E9] to-[#2563EB]',
  },
  {
    title: 'User Experience Design',
    description: 'Making workflows intuitive, readable, and easy to navigate across mobile and desktop.',
    icon: Layout,
    gradient: 'from-[#F97316] to-[#EA580C]',
  },
  {
    title: 'Technology Innovation',
    description: 'Continuously learning new tools and turning everyday digital friction into solutions.',
    icon: Sparkles,
    gradient: 'from-[#10B981] to-[#059669]',
  },
  {
    title: 'Online Productivity Tools',
    description: 'Helping students, job seekers, and professionals work faster directly in the browser.',
    icon: Zap,
    gradient: 'from-[#EC4899] to-[#9333EA]',
  },
];

export function AboutFounderPage() {
  useSeo({
    title: 'Raj Singh Sengar – Founder of RajToolBox Network | B.Sc. Physics',
    description:
      'Meet Raj Singh Sengar, Founder of RajToolBox Network. Explore his educational background, interest in website development, technology, digital platforms, and professional tools.',
    canonicalPath: '/about-founder/',
    ogType: 'profile',
    ogImage: FOUNDER_PHOTO,
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'About', path: '/about' },
      { name: 'About the Founder', path: '/about-founder/' },
    ],
    founderSchema: {
      name: 'Raj Singh Sengar',
      jobTitle: 'Founder of RajToolBox Network',
      education: 'Bachelor of Science (B.Sc.) in Physics',
      description:
        'Raj Singh Sengar is the founder of RajToolBox Network, a digital ecosystem of 26 specialized platforms focused on technology, education, productivity, and career tools.',
      imagePath: FOUNDER_PHOTO,
      email: PARENT_NETWORK.contactEmail,
      parentOrgName: PARENT_NETWORK.name,
      parentOrgUrl: PARENT_NETWORK.url,
      sameAs: [PARENT_NETWORK.url, 'https://www.rajresumebox.online/'],
    },
  });

  return (
    <div className="pb-24 lg:pb-16 animate-page-enter">
      {/* Hero Section with Real Uploaded Founder Photograph */}
      <section className="hero-lavender-bg border-b border-violet-100/90 dark:border-violet-900/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-1.5 text-xs font-medium text-[#64748B] dark:text-violet-300/80 mb-6"
          >
            <Link to="/" className="hover:text-[#6D28D9] dark:hover:text-[#A78BFA]">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <Link to="/about" className="hover:text-[#6D28D9] dark:hover:text-[#A78BFA]">
              About
            </Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="font-bold text-[#1E1B4B] dark:text-white">Raj Singh Sengar</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Real Uploaded Portrait */}
            <div className="lg:col-span-4 flex justify-center lg:justify-start">
              <div className="relative w-64 sm:w-72 rounded-3xl p-2.5 bg-white dark:bg-[#191638] border border-violet-200/90 dark:border-violet-800 shadow-[0_24px_50px_-20px_rgba(109,40,217,0.42)]">
                <div className="aspect-[4/5] w-full overflow-hidden rounded-2xl bg-[#F8F7FF] dark:bg-[#0F0D24]">
                  <img
                    src={FOUNDER_PHOTO}
                    alt="Raj Singh Sengar — Founder of RajToolBox Network"
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <div className="pt-3 pb-1 text-center">
                  <p className="text-base font-extrabold text-[#1E1B4B] dark:text-white">
                    Raj Singh Sengar
                  </p>
                  <p className="text-xs font-semibold text-[#6D28D9] dark:text-[#C4B5FD]">
                    Founder &middot; RajToolBox Network
                  </p>
                </div>
              </div>
            </div>

            {/* Primary Identity Copy */}
            <div className="lg:col-span-8 space-y-5 text-center lg:text-left">
              <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/90 dark:bg-[#191638] border border-violet-200/80 dark:border-violet-800 shadow-sm text-xs font-extrabold text-[#6D28D9] dark:text-[#C4B5FD]">
                <GraduationCap className="w-4 h-4 text-[#F97316]" />
                <span>Bachelor of Science (B.Sc.) in Physics</span>
              </span>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#1E1B4B] dark:text-white leading-tight">
                Raj Singh Sengar &ndash; Founder of RajToolBox Network
              </h1>

              <p className="text-sm sm:text-base text-[#475569] dark:text-violet-200/85 leading-relaxed max-w-2xl mx-auto lg:mx-0">
                Building practical, accessible online platforms across career development, education, productivity, and everyday digital workflows under the{' '}
                <strong className="text-[#1E1B4B] dark:text-white">RajToolBox Network</strong>.
              </p>

              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 pt-1">
                <a
                  href={PARENT_NETWORK.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-extrabold text-white bg-gradient-to-r from-[#FB923C] to-[#EA580C] shadow-orange-cta hover:brightness-105 transition whitespace-nowrap"
                >
                  <span>Visit RajToolBox.com</span>
                  <ExternalLink className="w-4 h-4" />
                </a>
                <a
                  href="#network"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-full text-sm font-bold border border-violet-200 dark:border-violet-700 bg-white dark:bg-[#191638] text-[#1E1B4B] dark:text-white hover:border-[#6D28D9] transition whitespace-nowrap"
                >
                  <Globe className="w-4 h-4 text-[#6D28D9] dark:text-[#A78BFA]" />
                  <span>Explore 26 Platforms</span>
                </a>
                <a
                  href={`mailto:${PARENT_NETWORK.contactEmail}`}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-full text-sm font-bold border border-violet-200 dark:border-violet-700 bg-white dark:bg-[#191638] text-[#1E1B4B] dark:text-white hover:border-[#6D28D9] transition whitespace-nowrap"
                >
                  <Mail className="w-4 h-4 text-[#F97316]" />
                  <span>Email</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 space-y-12">
        {/* Who Is Raj Singh Sengar? & About the Founder */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-7 rounded-3xl bg-white dark:bg-[#191638] border border-violet-100 dark:border-violet-800/60 p-6 sm:p-8 shadow-soft-purple space-y-4">
            <h2 className="text-2xl font-extrabold text-[#1E1B4B] dark:text-white">
              Who Is Raj Singh Sengar?
            </h2>
            <p className="text-sm sm:text-base text-[#475569] dark:text-violet-200/85 leading-relaxed">
              Raj Singh Sengar is the founder of RajToolBox Network, a growing digital ecosystem of specialized websites designed to make technology, education, productivity, professional development, and everyday digital tasks more accessible.
            </p>
            <p className="text-sm sm:text-base text-[#475569] dark:text-violet-200/85 leading-relaxed">
              With an academic background in B.Sc. Physics and a strong interest in website development and technology, Raj is passionate about exploring modern web technologies, creating useful digital tools, and developing practical online solutions.
            </p>

            <h2 className="pt-3 text-xl font-extrabold text-[#1E1B4B] dark:text-white">
              About the Founder
            </h2>
            <p className="text-sm sm:text-base text-[#475569] dark:text-violet-200/85 leading-relaxed">
              He is particularly interested in building digital platforms that simplify everyday tasks and help people access useful resources.
            </p>
            <p className="text-sm sm:text-base text-[#475569] dark:text-violet-200/85 leading-relaxed">
              Through RajToolBox Network, he aims to develop a connected ecosystem of specialized websites, each serving a distinct purpose and providing meaningful value to users.
            </p>
            <p className="text-sm sm:text-base text-[#475569] dark:text-violet-200/85 leading-relaxed">
              His long-term vision is to continue learning, innovating, and expanding the network into a trusted international digital platform ecosystem.
            </p>
          </div>

          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-3xl bg-white dark:bg-[#191638] border border-violet-100 dark:border-violet-800/60 p-6 sm:p-7 shadow-soft-purple space-y-3">
              <div className="w-11 h-11 rounded-2xl bg-[#EDE9FE] dark:bg-[#6D28D9]/25 text-[#6D28D9] dark:text-[#C4B5FD] flex items-center justify-center">
                <GraduationCap className="w-5 h-5" />
              </div>
              <h2 className="text-xl font-extrabold text-[#1E1B4B] dark:text-white">
                Educational Background
              </h2>
              <p className="text-sm font-bold text-[#6D28D9] dark:text-[#C4B5FD]">
                Bachelor of Science (B.Sc.) in Physics
              </p>
              <p className="text-sm text-[#64748B] dark:text-violet-200/80 leading-relaxed">
                Grounded in analytical reasoning, structured problem solving, and scientific curiosity — principles carried directly into designing clear calculators, resume utilities, and web platforms.
              </p>
            </div>

            <div className="rounded-3xl bg-white dark:bg-[#191638] border border-violet-100 dark:border-violet-800/60 p-6 sm:p-7 shadow-soft-purple space-y-3">
              <div className="w-11 h-11 rounded-2xl bg-[#FFF7ED] dark:bg-[#F97316]/20 text-[#F97316] flex items-center justify-center">
                <Code2 className="w-5 h-5" />
              </div>
              <h2 className="text-xl font-extrabold text-[#1E1B4B] dark:text-white">
                Interest in Website Development
              </h2>
              <p className="text-sm text-[#64748B] dark:text-violet-200/80 leading-relaxed">
                Focused on modern web technologies, responsive interface design, client-side productivity utilities, and digital platform architecture that keeps tools fast and straightforward for every visitor.
              </p>
            </div>
          </div>
        </section>

        {/* Vision & Mission */}
        <section className="rounded-3xl bg-gradient-to-br from-[#5B21B6] via-[#6D28D9] to-[#9333EA] p-6 sm:p-10 text-white shadow-[0_20px_42px_-16px_rgba(109,40,217,0.48)] space-y-6">
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            Vision and Mission
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="rounded-2xl bg-white/12 backdrop-blur-xs border border-white/20 p-6 space-y-2.5">
              <div className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#FDBA74]">
                <Target className="w-4 h-4" />
                <span>Founder Vision</span>
              </div>
              <p className="text-sm sm:text-base text-white/95 leading-relaxed">
                &ldquo;To build an interconnected ecosystem of useful digital platforms that helps people improve their professional lives, productivity, learning, and everyday use of technology.&rdquo;
              </p>
            </div>

            <div className="rounded-2xl bg-white/12 backdrop-blur-xs border border-white/20 p-6 space-y-2.5">
              <div className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#FDBA74]">
                <Compass className="w-4 h-4" />
                <span>Founder Mission</span>
              </div>
              <p className="text-sm sm:text-base text-white/95 leading-relaxed">
                &ldquo;To continuously learn, explore web technologies, and develop practical online solutions that deliver meaningful value to people around the world.&rdquo;
              </p>
            </div>
          </div>
        </section>

        {/* Areas of Interest (7 Icon Cards) */}
        <section className="space-y-6">
          <div className="max-w-2xl">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#1E1B4B] dark:text-white">
              RajToolBox Network &amp; Areas of Focus
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[#64748B] dark:text-violet-200/80">
              Core interests guiding the development of RajResumeBox and every specialized platform across the ecosystem.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {AREAS_OF_INTEREST.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-2xl bg-white dark:bg-[#191638] border border-violet-100 dark:border-violet-800/60 p-5 shadow-soft-purple space-y-3 hover:-translate-y-0.5 hover:border-[#A78BFA] transition-all"
                >
                  <span
                    className={`w-11 h-11 rounded-2xl bg-gradient-to-br ${item.gradient} text-white flex items-center justify-center`}
                  >
                    <Icon className="w-5 h-5" />
                  </span>
                  <h3 className="text-sm font-extrabold text-[#1E1B4B] dark:text-white">
                    {item.title}
                  </h3>
                  <p className="text-xs text-[#64748B] dark:text-violet-200/80 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        {/* 26 Specialized Digital Platforms — Founder Portfolio */}
        <NetworkDirectory
          id="network"
          heading="26 Specialized Digital Platforms"
          subtitle="RajToolBox.com is the parent network hub connecting every specialized platform below."
          showViewAllLink={false}
        />

        {/* Contact Raj Singh Sengar */}
        <section className="rounded-3xl bg-white dark:bg-[#191638] border border-violet-100 dark:border-violet-800/60 p-6 sm:p-8 shadow-soft-purple flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <h2 className="text-2xl font-extrabold text-[#1E1B4B] dark:text-white">
              Contact Raj Singh Sengar
            </h2>
            <p className="text-sm sm:text-base text-[#64748B] dark:text-violet-200/85 leading-relaxed">
              Have feedback, a tool suggestion, or a collaboration inquiry regarding RajResumeBox or the RajToolBox Network? Reach out directly by email.
            </p>
            <a
              href={`mailto:${PARENT_NETWORK.contactEmail}`}
              className="inline-flex items-center gap-2 text-sm font-extrabold text-[#6D28D9] dark:text-[#C4B5FD] hover:underline"
            >
              <Mail className="w-4 h-4 text-[#F97316]" />
              <span>{PARENT_NETWORK.contactEmail}</span>
            </a>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-extrabold text-white bg-gradient-to-r from-[#FB923C] to-[#EA580C] shadow-orange-cta hover:brightness-105 transition whitespace-nowrap"
            >
              <span>Open Contact Form</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/about"
              className="inline-flex items-center gap-1.5 px-5 py-3 rounded-full text-sm font-bold border border-violet-200 dark:border-violet-700 bg-[#F8F7FF] dark:bg-[#0F0D24] text-[#1E1B4B] dark:text-white hover:border-[#6D28D9] whitespace-nowrap"
            >
              <span>About RajResumeBox</span>
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
