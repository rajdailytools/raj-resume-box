import { Check } from 'lucide-react';

export function HeroIllustration3D() {
  return (
    <div
      className="relative mx-auto w-full max-w-[580px] aspect-[16/11] sm:aspect-[16/10] select-none"
      aria-label="Illustrated 3D workspace showing a laptop with a live Raj Singh Sengar Software Developer resume preview, Resume Templates gallery card, checklist card, and briefcase"
    >
      {/* Ambient Lavender Halo */}
      <div
        aria-hidden="true"
        className="absolute inset-4 rounded-full bg-gradient-to-tr from-[#A78BFA]/35 via-[#EDE9FE]/70 to-[#FDBA74]/25 blur-2xl animate-subtle-glow"
      />

      {/* Desk Ground Shadow */}
      <div
        aria-hidden="true"
        className="absolute bottom-[6%] left-[6%] right-[6%] h-8 rounded-[100%] bg-[#4C1D95]/15 dark:bg-black/45 blur-xl"
      />

      {/* Pencil Cup (Left Background) */}
      <div className="hidden sm:flex flex-col items-center absolute left-[1%] bottom-[16%] z-10">
        <div className="flex items-end gap-1 -mb-1">
          <span className="w-1.5 h-8 bg-[#F97316] rounded-t-sm -rotate-12 block" />
          <span className="w-1.5 h-9 bg-[#6D28D9] rounded-t-sm rotate-6 block" />
          <span className="w-1.5 h-7 bg-[#FACC15] rounded-t-sm rotate-12 block" />
        </div>
        <div className="w-9 h-11 rounded-b-xl rounded-t-sm bg-gradient-to-b from-[#8B5CF6] to-[#5B21B6] border border-white/40 shadow-md" />
      </div>

      {/* Stacked Books (Left Foreground) */}
      <div className="hidden sm:block absolute left-[3%] bottom-[9%] z-30 animate-float-reverse">
        <div className="w-20 h-4 rounded-md bg-gradient-to-r from-[#A855F7] to-[#7C3AED] border-b-2 border-[#4C1D95] shadow-md -rotate-3" />
        <div className="w-24 h-4.5 -mt-0.5 ml-1 rounded-md bg-gradient-to-r from-[#FB923C] to-[#EA580C] border-b-2 border-[#9A3412] shadow-lg -rotate-1" />
      </div>

      {/* Leather Briefcase (Right Background) */}
      <div className="hidden sm:block absolute right-[1%] bottom-[14%] z-10 w-[118px] h-[88px] rounded-xl bg-gradient-to-br from-[#A16207] via-[#854D0E] to-[#5C2D12] border border-[#FDBA74]/30 shadow-[0_18px_32px_-12px_rgba(30,27,75,0.45)] rotate-3">
        <div className="mx-auto -mt-3 w-11 h-4 rounded-t-lg border-[4px] border-b-0 border-[#713F12]" />
        <div className="absolute inset-x-0 top-7 h-[2px] bg-[#451A03]/60" />
        <div className="mx-auto mt-6 w-5 h-3.5 rounded-sm bg-[#FBBF24] border border-[#92400E]" />
      </div>

      {/* Floating Resume Templates Preview Card (Back Right) */}
      <div className="absolute right-[2%] sm:right-[7%] top-[2%] z-10 w-[44%] sm:w-[39%] rounded-2xl bg-white/95 dark:bg-[#191638] border border-violet-200/90 dark:border-violet-700/60 shadow-[0_20px_40px_-14px_rgba(109,40,217,0.32)] p-2.5 sm:p-3 rotate-2 animate-float-reverse">
        <div className="text-center text-[10px] sm:text-[11px] font-extrabold text-[#1E1B4B] dark:text-violet-100 mb-2">
          Resume Templates
        </div>
        <div className="grid grid-cols-2 gap-1.5 sm:gap-2">
          {[
            { top: 'bg-[#6D28D9]', bar: 'bg-[#A78BFA]' },
            { top: 'bg-[#1E1B4B]', bar: 'bg-[#F97316]' },
            { top: 'bg-[#2563EB]', bar: 'bg-[#60A5FA]' },
            { top: 'bg-[#F97316]', bar: 'bg-[#FDBA74]' },
          ].map((tpl, i) => (
            <div
              key={i}
              className="rounded-lg bg-[#F8F7FF] dark:bg-[#0F0D24] border border-violet-100 dark:border-violet-800/60 p-1.5 space-y-1"
            >
              <div className={`h-2.5 w-full rounded-sm ${tpl.top}`} />
              <div className="flex items-center gap-1">
                <div className={`w-2.5 h-2.5 rounded-full ${tpl.bar} shrink-0`} />
                <div className="h-1 flex-1 rounded bg-slate-300 dark:bg-slate-600" />
              </div>
              <div className="h-1 w-full rounded bg-slate-200 dark:bg-slate-700" />
              <div className="h-1 w-4/5 rounded bg-slate-200 dark:bg-slate-700" />
              <div className="h-1 w-3/5 rounded bg-slate-200 dark:bg-slate-700" />
            </div>
          ))}
        </div>
      </div>

      {/* Main 3D Tilted Laptop with Resume Preview */}
      <div className="absolute left-[10%] sm:left-[12%] top-[10%] z-20 w-[68%] sm:w-[60%] animate-float-slow">
        {/* Lid */}
        <div className="rounded-t-2xl bg-gradient-to-br from-[#312E81] via-[#1E1B4B] to-[#0F0D24] p-2 sm:p-2.5 border border-violet-300/40 shadow-[0_26px_46px_-18px_rgba(30,27,75,0.5)]">
          {/* Screen */}
          <div className="rounded-xl bg-white p-2.5 sm:p-3.5 text-[#1E1B4B] shadow-inner">
            <div className="flex items-center gap-2.5 pb-2 border-b border-violet-100">
              {/* Avatar */}
              <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-gradient-to-br from-[#EDE9FE] to-[#C4B5FD] flex items-center justify-center shrink-0 border border-violet-200">
                <svg viewBox="0 0 36 36" className="w-7 h-7 sm:w-8 sm:h-8" aria-hidden="true">
                  <circle cx="18" cy="13" r="6" fill="#4C1D95" />
                  <path d="M7 31C8 24 12.5 21 18 21C23.5 21 28 24 29 31" fill="#6D28D9" />
                </svg>
              </div>
              <div className="min-w-0">
                <p className="text-[11px] sm:text-[13px] font-extrabold tracking-tight text-[#1E1B4B] leading-tight truncate">
                  Raj Singh Sengar
                </p>
                <p className="text-[8.5px] sm:text-[10px] font-semibold text-[#6D28D9] truncate">
                  Software Developer
                </p>
              </div>
            </div>

            <div className="mt-2 grid grid-cols-2 gap-2.5 text-[7px] sm:text-[8px]">
              <div className="space-y-1">
                <p className="font-extrabold text-[#1E1B4B]">Summary</p>
                <div className="h-1.5 w-full rounded bg-violet-100" />
                <div className="h-1.5 w-11/12 rounded bg-slate-100" />
                <div className="h-1.5 w-4/5 rounded bg-slate-100" />
                <p className="pt-1 font-extrabold text-[#1E1B4B]">Education</p>
                <div className="h-1.5 w-5/6 rounded bg-slate-100" />
                <div className="h-1.5 w-2/3 rounded bg-slate-100" />
              </div>
              <div className="space-y-1">
                <p className="font-extrabold text-[#1E1B4B]">Experience</p>
                <div className="h-1.5 w-full rounded bg-violet-100" />
                <div className="h-1.5 w-5/6 rounded bg-slate-100" />
                <div className="h-1.5 w-11/12 rounded bg-slate-100" />
                <p className="pt-1 font-extrabold text-[#1E1B4B]">Skills</p>
                <div className="flex flex-wrap gap-1">
                  <span className="h-1.5 w-7 rounded bg-[#A78BFA]" />
                  <span className="h-1.5 w-5 rounded bg-[#FDBA74]" />
                  <span className="h-1.5 w-6 rounded bg-[#C4B5FD]" />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Laptop Base */}
        <div className="relative h-3 sm:h-3.5 -mx-3 sm:-mx-4 rounded-b-xl bg-gradient-to-b from-[#E2E8F0] via-[#CBD5E1] to-[#94A3B8] shadow-[0_14px_24px_-12px_rgba(30,27,75,0.45)] flex items-center justify-center">
          <span className="w-12 sm:w-16 h-1 rounded-full bg-slate-500/40" />
        </div>
      </div>

      {/* Floating Green Verification Checkmark */}
      <div
        aria-hidden="true"
        className="absolute right-[24%] sm:right-[28%] top-[5%] z-30 w-9 h-9 sm:w-11 sm:h-11 rounded-full bg-gradient-to-br from-[#4ADE80] to-[#16A34A] border-[3px] border-white shadow-[0_10px_20px_-6px_rgba(22,163,74,0.55)] flex items-center justify-center animate-float-reverse"
      >
        <Check className="w-5 h-5 sm:w-6 sm:h-6 text-white stroke-[3]" />
      </div>

      {/* Floating Checklist Card (Bottom Right Foreground) */}
      <div className="absolute right-[2%] sm:right-[10%] bottom-[4%] sm:bottom-[5%] z-30 w-[44%] sm:w-[34%] rounded-2xl bg-white dark:bg-[#191638] border border-violet-200 dark:border-violet-700/70 shadow-[0_18px_36px_-14px_rgba(109,40,217,0.34)] p-2.5 sm:p-3.5 -rotate-2 animate-float-slow">
        <ul className="space-y-1.5 text-[10px] sm:text-[11.5px] font-bold text-[#1E1B4B] dark:text-violet-100">
          {['Resume Builder', 'CV Maker', 'Cover Letter', 'Job Tools'].map((label) => (
            <li key={label} className="flex items-center gap-1.5">
              <span className="w-4 h-4 rounded-full bg-[#22C55E] text-white flex items-center justify-center shrink-0">
                <Check className="w-2.5 h-2.5 stroke-[3.5]" />
              </span>
              <span className="truncate">{label}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
