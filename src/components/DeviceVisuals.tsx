import {
  BarChart3,
  BookOpen,
  Brain,
  Database,
  GraduationCap,
  HeartPulse,
  ScanText,
  Sparkles,
} from 'lucide-react';
import type { BentoVisualType } from '../data/portfolio';
import { computeParallaxOffset } from '../utils/portfolio';

export function HeroDeviceVisual({ scrollY }: { scrollY: number }) {
  const parallaxOffset = computeParallaxOffset(scrollY, 0.08, 40);

  return (
    <div
      className="relative w-full max-w-5xl mx-auto mt-12 sm:mt-16 px-4 select-none"
      style={{
        transform: `translateY(${parallaxOffset}px)`,
        transition: 'transform 0.08s linear',
      }}
    >
      <div
        aria-hidden="true"
        className="absolute -inset-6 bg-gradient-to-tr from-[#0071E3]/10 via-indigo-400/10 to-sky-300/10 blur-3xl rounded-full pointer-events-none"
      />

      <div className="relative rounded-[24px] sm:rounded-[32px] p-[6px] sm:p-[10px] bg-gradient-to-b from-[#2c2c2e] via-[#1c1c1e] to-[#0a0a0b] shadow-[0_32px_80px_-20px_rgba(0,0,0,0.28)]">
        <div className="hidden sm:flex justify-center pb-1.5 pt-0.5">
          <div className="w-2 h-2 rounded-full bg-[#2c2c2e] ring-1 ring-white/10" />
        </div>

        <div className="relative overflow-hidden rounded-[18px] sm:rounded-[22px] bg-[#09090b] aspect-[16/10] sm:aspect-[16/9] border border-white/10">
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_rgba(0,113,227,0.34),_transparent_56%),radial-gradient(ellipse_at_bottom_left,_rgba(56,189,248,0.16),_transparent_56%)]"
          />

          <div className="relative z-10 flex items-center justify-between px-4 sm:px-6 py-2.5 bg-white/[0.04] border-b border-white/10 text-[11px] sm:text-xs text-white/75">
            <div className="flex items-center gap-3 min-w-0">
              <div className="flex items-center gap-1.5 shrink-0" aria-hidden="true">
                <span className="w-2.5 h-2.5 rounded-full bg-[#ff5f57]" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#febc2e]" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#28c840]" />
              </div>
              <span className="font-medium text-white ml-1 whitespace-nowrap">
                Maharshi · AI Lab
              </span>
              <span className="hidden sm:inline text-white/50 whitespace-nowrap">SkillGap AI</span>
              <span className="hidden sm:inline text-white/50 whitespace-nowrap">AI Bullet</span>
              <span className="hidden sm:inline text-white/50 whitespace-nowrap">Samvidha</span>
            </div>
            <div className="text-white/60 whitespace-nowrap shrink-0">
              IARE · CSE (AI &amp; ML)
            </div>
          </div>

          <div className="relative z-10 grid grid-cols-12 gap-3 sm:gap-4 p-4 sm:p-7 h-[calc(100%-38px)]">
            <div className="hidden sm:flex col-span-3 flex-col justify-between rounded-2xl bg-white/[0.06] border border-white/10 p-4 text-left">
              <div className="space-y-2.5">
                <div className="text-xs text-white/50 font-medium pb-1 border-b border-white/10">
                  Active Projects
                </div>
                {['SkillGap AI', 'AI Bullet', 'Samvidha', 'IARE DocScan', 'Hospital Portal'].map(
                  (item, idx) => (
                    <div
                      key={item}
                      className={`flex items-center justify-between px-2.5 py-1.5 rounded-lg text-xs tabular-nums ${
                        idx === 0
                          ? 'bg-[#0071E3] text-white font-medium'
                          : 'text-white/70'
                      }`}
                    >
                      <span className="truncate">{item}</span>
                      <span className="text-[11px] opacity-70 ml-2">0{idx + 1}</span>
                    </div>
                  )
                )}
              </div>
              <div className="pt-3 border-t border-white/10 text-[11px] text-white/55 truncate">
                github.com/thismaharshier
              </div>
            </div>

            <div className="col-span-12 sm:col-span-9 grid grid-rows-6 gap-3 sm:gap-4">
              <div className="row-span-4 rounded-2xl bg-gradient-to-br from-white/[0.09] to-white/[0.03] border border-white/10 p-5 sm:p-7 flex flex-col justify-between text-left relative overflow-hidden">
                <div
                  aria-hidden="true"
                  className="absolute right-0 top-0 w-48 h-48 bg-blue-500/15 blur-3xl rounded-full"
                />
                <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] sm:text-xs text-white/75">
                  <span className="font-medium text-sky-300">
                    B.Tech CSE · AI &amp; ML
                  </span>
                  <span className="font-mono text-white/55 tabular-nums">
                    Class of 2028 · Hyderabad
                  </span>
                </div>
                <div>
                  <div className="text-lg sm:text-2xl md:text-[34px] font-semibold tracking-tight text-white leading-tight font-[var(--font-display)]">
                    Building ideas into intelligent solutions.
                  </div>
                  <div className="mt-2.5 flex flex-wrap items-center gap-2 text-[11px] sm:text-xs text-white/60">
                    <span>AI &amp; ML</span>
                    <span aria-hidden="true">·</span>
                    <span>Data Analytics</span>
                    <span aria-hidden="true">·</span>
                    <span>Software Development</span>
                  </div>
                </div>
              </div>

              <div className="row-span-2 grid grid-cols-3 gap-3 sm:gap-4">
                {[
                  { label: 'B.Tech CGPA', val: '7.05', accent: 'text-emerald-300' },
                  { label: 'Projects Built', val: '5+', accent: 'text-sky-300' },
                  { label: 'Hackathons', val: 'SIH', accent: 'text-white' },
                ].map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-xl sm:rounded-2xl bg-white/[0.05] border border-white/10 px-3 sm:px-5 py-2.5 flex flex-col justify-center text-left"
                  >
                    <span className="text-[11px] sm:text-xs text-white/55">{stat.label}</span>
                    <span
                      className={`text-base sm:text-2xl font-semibold tracking-tight tabular-nums ${stat.accent}`}
                    >
                      {stat.val}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div
        aria-hidden="true"
        className="mx-auto w-[88%] h-2.5 sm:h-3.5 bg-gradient-to-b from-[#d2d2d7] to-[#86868b] rounded-b-xl opacity-80 shadow-md"
      />
    </div>
  );
}

export function SkillGapMockup() {
  return (
    <div className="relative w-full max-w-4xl mx-auto mt-10 sm:mt-12 px-2 sm:px-4">
      <div
        aria-hidden="true"
        className="absolute -inset-8 bg-gradient-to-r from-blue-600/18 via-indigo-500/15 to-sky-500/12 blur-3xl rounded-full pointer-events-none"
      />
      <div className="relative rounded-2xl sm:rounded-3xl bg-[#111113] border border-white/15 p-4 sm:p-6 shadow-[0_40px_100px_-20px_rgba(0,113,227,0.22)] overflow-hidden">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 text-left">
          <div className="md:col-span-7 rounded-2xl bg-[#18181b] border border-white/10 p-5 sm:p-6 flex flex-col justify-between min-h-[230px]">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="w-8 h-8 rounded-lg bg-[#0071E3] flex items-center justify-center text-white shrink-0">
                  <Brain className="w-4 h-4" aria-hidden="true" />
                </div>
                <span className="text-sm font-medium text-white whitespace-nowrap">
                  SkillGap AI
                </span>
              </div>
              <span className="text-xs font-mono text-sky-300 whitespace-nowrap">
                Sentence-BERT
              </span>
            </div>

            <div className="my-5 space-y-4">
              <div>
                <div className="flex justify-between text-xs text-white/75 mb-1.5 tabular-nums">
                  <span>Matched Core Skills</span>
                  <span className="text-emerald-300 font-medium">78% Fit</span>
                </div>
                <div className="h-2 w-full rounded-full bg-white/10 overflow-hidden">
                  <div className="h-full w-[78%] rounded-full bg-gradient-to-r from-[#0071E3] to-emerald-400" />
                </div>
              </div>
              <div className="text-xs text-white/80 leading-relaxed space-y-1.5">
                <div>
                  <span className="text-white/50">Matched: </span>
                  <span className="text-emerald-300">Python · SQL · Power BI · Streamlit</span>
                </div>
                <div>
                  <span className="text-white/50">Skill gaps: </span>
                  <span className="text-amber-300">Docker · MLOps</span>
                </div>
              </div>
            </div>

            <div className="text-xs text-white/55 flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-white/10">
              <span>Pipeline: Python → SQL → Power BI</span>
              <span>Streamlit UI</span>
            </div>
          </div>

          <div className="md:col-span-5 flex flex-col gap-4">
            <div className="flex-1 rounded-2xl bg-gradient-to-br from-[#0071E3]/25 to-[#18181b] border border-[#2997FF]/25 p-5 flex flex-col justify-between">
              <span className="text-xs text-sky-200 font-medium">Sample Readiness Output</span>
              <div className="mt-4 flex items-baseline justify-between gap-2">
                <span className="text-4xl sm:text-5xl font-semibold tracking-tight text-white tabular-nums">
                  84%
                </span>
                <span className="text-xs text-emerald-300">AI / ML Track</span>
              </div>
            </div>
            <div className="rounded-2xl bg-[#18181b] border border-white/10 p-5 flex items-center justify-between gap-3">
              <div>
                <div className="text-xs text-white/55">Missing Skills Flagged</div>
                <div className="text-sm font-medium text-white mt-0.5">
                  Actionable Learning Path
                </div>
              </div>
              <BarChart3 className="w-6 h-6 text-[#2997FF] shrink-0" aria-hidden="true" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function AIBulletMockup() {
  return (
    <div className="relative w-full max-w-3xl mx-auto mt-10 sm:mt-12 px-4 flex items-center justify-center gap-4 sm:gap-8">
      <div className="relative w-[250px] sm:w-[278px] rounded-[40px] bg-[#1d1d1f] p-[9px] shadow-[0_30px_70px_-15px_rgba(0,0,0,0.2)]">
        <div className="rounded-[31px] bg-white p-5 text-left overflow-hidden">
          <div aria-hidden="true" className="w-20 h-5 bg-[#1d1d1f] rounded-full mx-auto mb-5" />
          <div className="text-xs font-medium text-[#0071E3]">
            AI Bullet · IARE Revision
          </div>
          <div className="text-2xl font-bold tracking-tight text-[#1d1d1f] mt-1 font-[var(--font-display)]">
            Machine Learning
          </div>
          <div className="text-xs text-[#6e6e73] mt-0.5">Unit 3 · Quick Exam Bullets</div>

          <div className="mt-4 divide-y divide-black/[0.06]">
            {[
              'Gradient Descent minimizes loss iteratively.',
              'Bias–Variance tradeoff prevents overfitting.',
              'Regularization (L1/L2) penalizes weights.',
            ].map((bullet, idx) => (
              <div
                key={idx}
                className="py-2.5 text-xs leading-relaxed text-[#1d1d1f] flex items-start gap-2.5"
              >
                <span className="text-[#0071E3] font-mono tabular-nums text-[11px] pt-0.5">
                  0{idx + 1}
                </span>
                <span>{bullet}</span>
              </div>
            ))}
          </div>

          <div className="mt-3 pt-3 border-t border-black/[0.06] flex items-center justify-between text-xs text-[#6e6e73]">
            <span>Semester Prep</span>
            <span className="font-semibold text-emerald-700">Ready</span>
          </div>
        </div>
      </div>

      <div className="hidden sm:block relative w-[238px] rounded-[38px] bg-[#1d1d1f] p-[8px] shadow-[0_24px_60px_-15px_rgba(0,0,0,0.16)] translate-y-6">
        <div className="rounded-[30px] bg-[#fbfbfd] p-5 text-left">
          <div aria-hidden="true" className="w-16 h-4 bg-[#1d1d1f] rounded-full mx-auto mb-5" />
          <div className="text-xs font-medium text-[#6e6e73]">Exam Productivity</div>
          <div className="text-xl font-bold tracking-tight text-[#1d1d1f] mt-1 font-[var(--font-display)]">
            Fast Revision Mode
          </div>
          <div className="text-xs text-[#6e6e73] mt-0.5">5 Units · Condensed Notes</div>

          <div className="mt-5 divide-y divide-black/[0.06]">
            {[
              { name: 'DBMS & SQL', pct: '90%' },
              { name: 'DSA Basics', pct: '75%' },
              { name: 'AI Foundations', pct: '85%' },
            ].map((sub) => (
              <div key={sub.name} className="py-3 flex justify-between items-center text-xs">
                <span className="font-medium text-[#1d1d1f]">{sub.name}</span>
                <span className="text-[#0071E3] font-semibold tabular-nums">{sub.pct}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export function BentoVisual({ type }: { type?: BentoVisualType }) {
  switch (type) {
    case 'samvidha':
      return (
        <div className="w-full max-w-[300px] mx-auto mt-8 grid grid-cols-2 gap-3 transition-transform duration-300 ease-out group-hover:scale-[1.03]">
          {[
            { label: 'Campus Updates', icon: BookOpen },
            { label: 'Student Services', icon: GraduationCap },
            { label: 'Firebase Sync', icon: Database },
            { label: 'AI Assistant', icon: Sparkles },
          ].map((tile) => {
            const Icon = tile.icon;
            return (
              <div
                key={tile.label}
                className="rounded-2xl bg-white/[0.07] border border-white/10 p-4 text-left flex flex-col gap-2.5"
              >
                <Icon className="w-4 h-4 text-[#2997FF]" aria-hidden="true" />
                <span className="text-xs font-medium text-white/90">{tile.label}</span>
              </div>
            );
          })}
        </div>
      );
    case 'docscan':
      return (
        <div className="w-full max-w-[270px] mx-auto mt-8 transition-transform duration-300 ease-out group-hover:scale-[1.03]">
          <div className="rounded-2xl bg-white border border-black/[0.08] shadow-[0_18px_40px_-14px_rgba(0,0,0,0.12)] p-5 text-left">
            <div className="flex items-center justify-between mb-4">
              <span className="inline-flex items-center gap-2 text-xs font-semibold text-[#1d1d1f]">
                <ScanText className="w-4 h-4 text-[#0071E3]" aria-hidden="true" />
                OCR Extraction
              </span>
              <span className="text-xs font-mono text-[#0071E3]">PDF</span>
            </div>
            <div className="space-y-2.5" aria-hidden="true">
              <div className="h-2 w-full rounded-full bg-[#e5e5ea]" />
              <div className="h-2 w-5/6 rounded-full bg-[#e5e5ea]" />
              <div className="h-2 w-2/3 rounded-full bg-[#0071E3]/35" />
            </div>
            <div className="mt-4 text-xs text-[#6e6e73]">Multilingual text recognition</div>
          </div>
        </div>
      );
    case 'hospital':
      return (
        <div className="w-full max-w-[290px] mx-auto mt-8 transition-transform duration-300 ease-out group-hover:scale-[1.03]">
          <div className="rounded-2xl bg-white border border-black/[0.08] shadow-[0_18px_40px_-14px_rgba(0,0,0,0.1)] p-5 text-left">
            <div className="flex items-center justify-between pb-3 border-b border-black/[0.06]">
              <div className="flex items-center gap-2">
                <HeartPulse className="w-4 h-4 text-rose-600" aria-hidden="true" />
                <span className="text-xs font-semibold text-[#1d1d1f]">CareFlow AI Portal</span>
              </div>
              <span className="text-[11px] text-[#6e6e73]">Concept</span>
            </div>
            <div className="grid grid-cols-2 gap-3 mt-4 text-left">
              <div>
                <div className="text-[11px] text-[#6e6e73]">Triage Queue</div>
                <div className="text-sm font-semibold text-[#1d1d1f] mt-0.5">AI Assisted</div>
              </div>
              <div>
                <div className="text-[11px] text-[#6e6e73]">Records</div>
                <div className="text-sm font-semibold text-[#0071E3] mt-0.5">Unified Web</div>
              </div>
            </div>
          </div>
        </div>
      );
    case 'sih':
    default:
      return (
        <div className="w-full max-w-[300px] mx-auto mt-8 rounded-2xl bg-[#161618] border border-white/10 p-5 text-left font-mono text-xs leading-relaxed text-white/80 transition-transform duration-300 ease-out group-hover:scale-[1.03]">
          <div>
            <span className="text-purple-300">const</span>{' '}
            <span className="text-sky-300">maharshi</span> = {'{'}
          </div>
          <div className="pl-4">
            hackathon: <span className="text-emerald-300">&apos;SIH Participant&apos;</span>,
          </div>
          <div className="pl-4">
            github: <span className="text-amber-200">&apos;@thismaharshier&apos;</span>,
          </div>
          <div className="pl-4">
            mindset: <span className="text-sky-300">&apos;Learn by Building&apos;</span>
          </div>
          <div>{'}'};</div>
        </div>
      );
  }
}
