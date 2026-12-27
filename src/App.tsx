import { useCallback, useEffect, useState } from 'react';
import {
  Award,
  Check,
  ChevronRight,
  Code2,
  Copy,
  Github,
  GraduationCap,
  Linkedin,
  Mail,
  MapPin,
} from 'lucide-react';
import {
  PORTFOLIO_DATA,
  type ProjectCategoryFilter,
  type ProjectItem,
} from './data/portfolio';
import {
  filterItemsByGroup,
  type ContactFormValues,
  type SavedInquiry,
} from './utils/portfolio';
import {
  AIBulletMockup,
  BentoVisual,
  HeroDeviceVisual,
  SkillGapMockup,
} from './components/DeviceVisuals';
import { HighlightsCarousel } from './components/HighlightsCarousel';
import { NAV_LINKS, Navbar } from './components/Navbar';
import { ContactModal, ProjectModal, ResumeModal } from './components/PortfolioModals';
import { Reveal } from './components/Reveal';

const INQUIRIES_STORAGE_KEY = 'maharshi_portfolio_inquiries_v1';
const BENTO_FILTERS: ProjectCategoryFilter[] = ['All', 'AI & ML', 'Student Tools', 'Community'];

function loadSavedInquiries(): SavedInquiry[] {
  try {
    const raw = window.localStorage.getItem(INQUIRIES_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isDarkNav, setIsDarkNav] = useState(false);
  const [scrollY, setScrollY] = useState(0);

  const [bentoFilter, setBentoFilter] = useState<ProjectCategoryFilter>('All');
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [contactOpen, setContactOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState('');
  const [savedInquiries, setSavedInquiries] = useState<SavedInquiry[]>(loadSavedInquiries);

  const triggerToast = useCallback((message: string) => {
    setToastMessage(message);
    window.setTimeout(() => {
      setToastMessage((prev) => (prev === message ? '' : prev));
    }, 3000);
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PORTFOLIO_DATA.email);
      triggerToast(`Copied ${PORTFOLIO_DATA.email}`);
    } catch {
      triggerToast(`Email: ${PORTFOLIO_DATA.email}`);
    }
  };

  const handleSubmitInquiry = (values: ContactFormValues) => {
    const nextEntry: SavedInquiry = {
      id: `${Date.now()}`,
      ...values,
      sentAt: new Date().toISOString(),
    };
    setSavedInquiries((prev) => {
      const updated = [nextEntry, ...prev].slice(0, 10);
      try {
        window.localStorage.setItem(INQUIRIES_STORAGE_KEY, JSON.stringify(updated));
      } catch {
        // Ignore storage quota errors
      }
      return updated;
    });
    triggerToast('Message saved locally.');
  };

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
      const darkSections = document.querySelectorAll('[data-nav-theme="dark"]');
      let overlappingDark = false;
      darkSections.forEach((sec) => {
        const rect = sec.getBoundingClientRect();
        if (rect.top <= 48 && rect.bottom >= 24) {
          overlappingDark = true;
        }
      });
      setIsDarkNav(overlappingDark);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveProject(null);
        setResumeOpen(false);
        setContactOpen(false);
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const filteredBentoItems = filterItemsByGroup(PORTFOLIO_DATA.bentoItems, bentoFilter);

  return (
    <div className="min-h-screen bg-white text-[#1D1D1F] overflow-x-hidden selection:bg-[#0071E3] selection:text-white">
      <Navbar
        isDarkNav={isDarkNav}
        mobileMenuOpen={mobileMenuOpen}
        onToggleMobileMenu={() => setMobileMenuOpen((prev) => !prev)}
        onCloseMobileMenu={() => setMobileMenuOpen(false)}
        onOpenContact={() => setContactOpen(true)}
      />

      <main id="top" className="pt-12">
        {/* Hero Spotlight */}
        <section className="relative w-full bg-[#FBFBFD] pt-14 sm:pt-20 pb-20 sm:pb-28 text-center overflow-hidden">
          <div className="max-w-[1080px] mx-auto px-6">
            <Reveal immediate>
              <p className="text-xs sm:text-sm font-medium text-[#6E6E73] mb-4">
                {PORTFOLIO_DATA.availability}
              </p>
              <p className="text-sm sm:text-base font-medium text-[#0071E3] mb-2">
                {PORTFOLIO_DATA.fullName}
              </p>
              <h1 className="display-tight text-5xl sm:text-6xl md:text-[72px] font-semibold leading-[1.04] text-[#1D1D1F]">
                {PORTFOLIO_DATA.name}
              </h1>
              <p className="headline-tight mt-4 text-xl sm:text-2xl md:text-[28px] font-normal text-[#1D1D1F] max-w-2xl mx-auto leading-snug text-balance">
                {PORTFOLIO_DATA.tagline}
              </p>
              <p className="mt-3 text-base sm:text-[17px] text-[#6E6E73] max-w-2xl mx-auto leading-relaxed text-balance">
                {PORTFOLIO_DATA.role} · {PORTFOLIO_DATA.college}
              </p>

              <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
                <a
                  href="#work"
                  className="px-6 py-3 rounded-full bg-[#0071E3] hover:bg-[#0077ED] text-white text-[15px] sm:text-base font-medium transition-colors"
                >
                  Explore Projects
                </a>
                <button
                  type="button"
                  onClick={() => setResumeOpen(true)}
                  className="px-6 py-3 rounded-full border border-[#0071E3] text-[#0071E3] hover:bg-[#0071E3] hover:text-white text-[15px] sm:text-base font-medium transition-colors cursor-pointer"
                >
                  View Resume
                </button>
              </div>
            </Reveal>
          </div>

          <Reveal immediate>
            <HeroDeviceVisual scrollY={scrollY} />
          </Reveal>
        </section>

        {/* Featured Stacked Project Bands */}
        <section id="work" className="w-full space-y-3 bg-white">
          {PORTFOLIO_DATA.featuredProjects.map((project, index) => {
            const isDark = project.theme === 'dark';
            return (
              <div
                key={project.id}
                data-nav-theme={isDark ? 'dark' : 'light'}
                className={`w-full pt-16 sm:pt-24 pb-16 sm:pb-24 text-center overflow-hidden ${
                  isDark ? 'bg-black text-[#F5F5F7]' : 'bg-[#F5F5F7] text-[#1D1D1F]'
                }`}
              >
                <div className="max-w-5xl mx-auto px-6">
                  <Reveal>
                    <p
                      className={`text-xs sm:text-sm font-medium mb-2 ${
                        isDark ? 'text-[#2997FF]' : 'text-[#0071E3]'
                      }`}
                    >
                      {project.eyebrow}
                    </p>
                    <h2 className="display-tight text-4xl sm:text-5xl md:text-[56px] font-semibold leading-tight">
                      {project.title}
                    </h2>
                    <p
                      className={`headline-tight mt-3 text-lg sm:text-2xl font-normal max-w-3xl mx-auto text-balance ${
                        isDark ? 'text-[#F5F5F7]/85' : 'text-[#1D1D1F]'
                      }`}
                    >
                      {project.tagline}
                    </p>

                    <div className="mt-7 flex flex-wrap items-center justify-center gap-3.5">
                      <button
                        type="button"
                        onClick={() => setActiveProject(project)}
                        className="px-6 py-2.5 rounded-full bg-[#0071E3] hover:bg-[#0077ED] text-white text-[15px] font-medium transition-colors cursor-pointer"
                      >
                        Case Study
                      </button>
                      <button
                        type="button"
                        onClick={() => setActiveProject(project)}
                        className={`inline-flex items-center gap-1 px-6 py-2.5 rounded-full border text-[15px] font-medium transition-colors cursor-pointer ${
                          isDark
                            ? 'border-[#2997FF] text-[#2997FF] hover:bg-[#2997FF] hover:text-black'
                            : 'border-[#0071E3] text-[#0071E3] hover:bg-[#0071E3] hover:text-white'
                        }`}
                      >
                        <span>Project Details</span>
                        <ChevronRight className="w-4 h-4" aria-hidden="true" />
                      </button>
                    </div>
                  </Reveal>

                  <Reveal delay={100}>
                    {index === 0 ? <SkillGapMockup /> : <AIBulletMockup />}
                  </Reveal>
                </div>
              </div>
            );
          })}
        </section>

        {/* More Projects Bento Grid */}
        <section className="w-full bg-white py-12 sm:py-16 px-4 sm:px-6">
          <div className="max-w-[1200px] mx-auto">
            <Reveal>
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 px-2">
                <div>
                  <p className="text-xs font-medium text-[#0071E3] mb-1.5">More Work</p>
                  <h2 className="display-tight text-3xl sm:text-4xl font-semibold text-[#1D1D1F]">
                    Campus apps, concepts &amp; builds.
                  </h2>
                </div>

                <div
                  role="group"
                  aria-label="Filter projects by focus area"
                  className="inline-flex items-center gap-1 p-1 rounded-xl bg-[#F5F5F7] self-start sm:self-auto"
                >
                  {BENTO_FILTERS.map((group) => {
                    const active = bentoFilter === group;
                    return (
                      <button
                        key={group}
                        type="button"
                        aria-pressed={active}
                        onClick={() => setBentoFilter(group)}
                        className={`px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                          active
                            ? 'bg-white text-[#1D1D1F] shadow-sm'
                            : 'text-[#6E6E73] hover:text-[#1D1D1F]'
                        }`}
                      >
                        {group}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {filteredBentoItems.map((item) => {
                  const isDark = item.theme === 'dark';
                  const isSingle = filteredBentoItems.length === 1;
                  return (
                    <article
                      key={item.id}
                      data-nav-theme={isDark ? 'dark' : 'light'}
                      className={`group rounded-[28px] p-8 sm:p-10 text-center flex flex-col justify-between overflow-hidden min-h-[420px] ${
                        isSingle ? 'md:col-span-2 max-w-2xl mx-auto w-full' : ''
                      } ${
                        isDark
                          ? 'bg-[#09090b] text-[#F5F5F7]'
                          : 'bg-[#F5F5F7] text-[#1D1D1F]'
                      }`}
                    >
                      <div>
                        <p
                          className={`text-xs font-medium mb-2 ${
                            isDark ? 'text-white/60' : 'text-[#6E6E73]'
                          }`}
                        >
                          {item.category}
                        </p>
                        <h3 className="display-tight text-3xl sm:text-[36px] font-semibold">
                          {item.title}
                        </h3>
                        <p
                          className={`mt-2 text-base sm:text-[17px] max-w-sm mx-auto leading-snug ${
                            isDark ? 'text-white/75' : 'text-[#6E6E73]'
                          }`}
                        >
                          {item.subtitle}
                        </p>
                        <div className="mt-5">
                          <button
                            type="button"
                            onClick={() => setActiveProject(item)}
                            className={`inline-flex items-center gap-1 text-sm font-medium transition-colors cursor-pointer hover:underline underline-offset-4 ${
                              isDark ? 'text-[#2997FF]' : 'text-[#0071E3]'
                            }`}
                          >
                            <span>Learn more about {item.title}</span>
                            <ChevronRight className="w-4 h-4" aria-hidden="true" />
                          </button>
                        </div>
                      </div>

                      <BentoVisual type={item.visualType} />
                    </article>
                  );
                })}
              </div>
            </Reveal>
          </div>
        </section>

        {/* Interactive Highlights Carousel */}
        <HighlightsCarousel slides={PORTFOLIO_DATA.carouselHighlights} />

        {/* About, Education, Skills & Activities */}
        <section id="about" className="w-full bg-[#F5F5F7] py-20 sm:py-28 px-6">
          <div className="max-w-5xl mx-auto">
            <Reveal>
              <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-start">
                <div className="md:col-span-4">
                  <p className="text-xs font-medium text-[#0071E3]">About Me</p>
                  <h2 className="display-tight mt-2 text-3xl sm:text-4xl font-semibold text-[#1D1D1F]">
                    Learn by building. Improve every day.
                  </h2>
                </div>
                <div className="md:col-span-8 space-y-4">
                  {PORTFOLIO_DATA.bioParagraphs.map((para, idx) => (
                    <p
                      key={idx}
                      className={`${
                        idx === 0
                          ? 'text-lg sm:text-[20px] text-[#1D1D1F]'
                          : 'text-base sm:text-[17px] text-[#6E6E73]'
                      } leading-relaxed font-normal max-w-[68ch]`}
                    >
                      {para}
                    </p>
                  ))}
                  <div className="pt-3 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-[#6E6E73]">
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="w-4 h-4 text-[#1D1D1F]" aria-hidden="true" />
                      {PORTFOLIO_DATA.location}
                    </span>
                    <span className="inline-flex items-center gap-1.5 tabular-nums">
                      <GraduationCap className="w-4 h-4 text-[#1D1D1F]" aria-hidden="true" />
                      {PORTFOLIO_DATA.degreeSummary}
                    </span>
                  </div>
                </div>
              </div>
            </Reveal>

            {/* Education */}
            <div id="education" className="mt-20 pt-16 border-t border-[#D2D2D7]">
              <Reveal>
                <p className="text-xs font-medium text-[#0071E3]">Education</p>
                <h3 className="display-tight mt-1.5 text-2xl sm:text-4xl font-semibold text-[#1D1D1F] mb-10">
                  Academic Background.
                </h3>

                <div className="space-y-3">
                  {PORTFOLIO_DATA.education.map((edu) => (
                    <div
                      key={edu.degree}
                      className="rounded-2xl bg-white p-6 sm:p-7 grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-6 items-center shadow-[0_1px_4px_rgba(0,0,0,0.03)]"
                    >
                      <div className="md:col-span-3 text-sm font-medium text-[#6E6E73] tabular-nums">
                        {edu.period}
                      </div>
                      <div className="md:col-span-6">
                        <h4 className="text-base sm:text-lg font-semibold text-[#1D1D1F] tracking-tight">
                          {edu.degree}
                        </h4>
                        <p className="text-sm text-[#6E6E73] mt-0.5">{edu.institution}</p>
                      </div>
                      <div className="md:col-span-3 md:text-right text-sm font-semibold text-[#1D1D1F] tabular-nums">
                        {edu.score}
                      </div>
                    </div>
                  ))}
                </div>
              </Reveal>
            </div>

            {/* Technical Skills */}
            <div id="skills" className="mt-20 pt-16 border-t border-[#D2D2D7]">
              <Reveal>
                <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 gap-2">
                  <div>
                    <p className="text-xs font-medium text-[#0071E3]">Technical Skills</p>
                    <h3 className="display-tight mt-1.5 text-2xl sm:text-4xl font-semibold text-[#1D1D1F]">
                      Current Stack &amp; Growth Path.
                    </h3>
                  </div>
                  <p className="text-sm text-[#6E6E73]">
                    Transparent skill levels — updated as I learn and build.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                  {PORTFOLIO_DATA.skills.map((skill) => {
                    const Icon = skill.icon;
                    return (
                      <div
                        key={skill.name}
                        className="rounded-2xl bg-white p-5 sm:p-6 shadow-[0_1px_6px_rgba(0,0,0,0.03)] flex flex-col justify-between gap-4"
                      >
                        <div className="w-10 h-10 rounded-xl bg-[#F5F5F7] text-[#1D1D1F] flex items-center justify-center">
                          <Icon className="w-5 h-5" aria-hidden="true" />
                        </div>
                        <div>
                          <div className="text-[15px] font-semibold text-[#1D1D1F] tracking-tight">
                            {skill.name}
                          </div>
                          <div className="text-xs text-[#6E6E73] mt-0.5">{skill.level}</div>
                        </div>
                      </div>
                    );
                  })}
                </div>

                <div className="mt-8 pt-6 border-t border-black/[0.06]">
                  <div className="text-xs font-medium text-[#6E6E73] mb-2">
                    Core Areas Actively Developing
                  </div>
                  <p className="text-sm text-[#1D1D1F] leading-relaxed">
                    {PORTFOLIO_DATA.targetSkills.join(' · ')}
                  </p>
                </div>
              </Reveal>
            </div>

            {/* Activities & Hackathons */}
            <div id="activities" className="mt-20 pt-16 border-t border-[#D2D2D7]">
              <Reveal>
                <p className="text-xs font-medium text-[#0071E3]">Experience &amp; Activities</p>
                <h3 className="display-tight mt-1.5 text-2xl sm:text-4xl font-semibold text-[#1D1D1F] mb-10">
                  Hackathons, Projects &amp; Community.
                </h3>

                <div className="space-y-3">
                  {PORTFOLIO_DATA.activities.map((item) => (
                    <div
                      key={item.role}
                      className="rounded-2xl bg-white p-6 sm:p-8 grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-6 items-start shadow-[0_1px_4px_rgba(0,0,0,0.03)]"
                    >
                      <div className="md:col-span-3 text-sm font-medium text-[#6E6E73] flex items-center gap-2">
                        <Award className="w-4 h-4 text-[#0071E3] shrink-0" aria-hidden="true" />
                        <span>{item.period}</span>
                      </div>
                      <div className="md:col-span-9">
                        <div className="flex flex-wrap items-baseline justify-between gap-2">
                          <h4 className="text-lg sm:text-xl font-semibold text-[#1D1D1F] tracking-tight">
                            {item.role}
                          </h4>
                          <span className="text-sm font-medium text-[#0071E3]">{item.org}</span>
                        </div>
                        <p className="mt-2 text-[15px] sm:text-base text-[#6E6E73] leading-relaxed">
                          {item.summary}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        {/* Contact CTA */}
        <section id="contact" className="w-full bg-white py-24 sm:py-32 px-6 text-center">
          <Reveal>
            <div className="max-w-2xl mx-auto">
              <p className="text-xs font-medium text-[#0071E3]">Contact</p>
              <h2 className="display-tight mt-3 text-4xl sm:text-5xl md:text-6xl font-semibold text-[#1D1D1F] leading-tight">
                Let&apos;s connect &amp; build together.
              </h2>
              <p className="mt-4 text-lg sm:text-xl text-[#6E6E73] leading-relaxed">
                Open to AI/ML, Data Analytics, and Software Development internships, hackathons, and
                collaborative student projects.
              </p>

              <div className="mt-9 flex flex-wrap items-center justify-center gap-3.5">
                <button
                  type="button"
                  onClick={() => setContactOpen(true)}
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#0071E3] hover:bg-[#0077ED] text-white text-base font-medium transition-colors cursor-pointer"
                >
                  <Mail className="w-4 h-4" aria-hidden="true" />
                  <span>Send a Message</span>
                </button>
                <a
                  href={PORTFOLIO_DATA.socials.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#F5F5F7] hover:bg-[#E8E8ED] text-[#1D1D1F] text-base font-medium transition-colors"
                >
                  <Github className="w-4 h-4" aria-hidden="true" />
                  <span>GitHub</span>
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-2 px-5 py-3.5 rounded-full border border-[#D2D2D7] hover:bg-[#F5F5F7] text-[#1D1D1F] text-sm font-medium transition-colors cursor-pointer"
                >
                  <Copy className="w-4 h-4 text-[#6E6E73]" aria-hidden="true" />
                  <span>Copy Email</span>
                </button>
              </div>
            </div>
          </Reveal>
        </section>
      </main>

      {/* Multi-Column Footer */}
      <footer className="w-full bg-[#F5F5F7] text-[#6E6E73] text-xs">
        <div className="max-w-[1080px] mx-auto px-6 py-10">
          <p className="pb-6 border-b border-[#D2D2D7] leading-relaxed">
            Portfolio of {PORTFOLIO_DATA.fullName} — B.Tech CSE (Artificial Intelligence &amp;
            Machine Learning) student at {PORTFOLIO_DATA.college}. Focused on AI/ML, Data Analytics,
            and Software Development.
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-8 py-8 border-b border-[#D2D2D7]">
            <div>
              <h4 className="font-semibold text-[#1D1D1F] mb-3">Navigation</h4>
              <ul className="space-y-2">
                {NAV_LINKS.map((link) => (
                  <li key={link.href}>
                    <a href={link.href} className="hover:underline hover:text-[#1D1D1F]">
                      {link.label}
                    </a>
                  </li>
                ))}
                <li>
                  <a href="#activities" className="hover:underline hover:text-[#1D1D1F]">
                    Activities
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold text-[#1D1D1F] mb-3">Projects</h4>
              <ul className="space-y-2">
                {PORTFOLIO_DATA.featuredProjects.map((p) => (
                  <li key={p.id}>
                    <button
                      type="button"
                      onClick={() => setActiveProject(p)}
                      className="hover:underline hover:text-[#1D1D1F] cursor-pointer text-left"
                    >
                      {p.title}
                    </button>
                  </li>
                ))}
                {PORTFOLIO_DATA.bentoItems.slice(0, 3).map((b) => (
                  <li key={b.id}>
                    <button
                      type="button"
                      onClick={() => setActiveProject(b)}
                      className="hover:underline hover:text-[#1D1D1F] cursor-pointer text-left"
                    >
                      {b.title}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="font-semibold text-[#1D1D1F] mb-3">Online Profiles</h4>
              <ul className="space-y-2">
                <li>
                  <a
                    href={PORTFOLIO_DATA.socials.github}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 hover:underline hover:text-[#1D1D1F]"
                  >
                    <Github className="w-3.5 h-3.5" aria-hidden="true" />
                    GitHub (@thismaharshier)
                  </a>
                </li>
                <li>
                  <a
                    href={PORTFOLIO_DATA.socials.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 hover:underline hover:text-[#1D1D1F]"
                  >
                    <Linkedin className="w-3.5 h-3.5" aria-hidden="true" />
                    LinkedIn
                  </a>
                </li>
                <li>
                  <a
                    href={PORTFOLIO_DATA.socials.codechef}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 hover:underline hover:text-[#1D1D1F]"
                  >
                    <Code2 className="w-3.5 h-3.5" aria-hidden="true" />
                    CodeChef
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold text-[#1D1D1F] mb-3">Availability</h4>
              <p className="leading-relaxed mb-3">{PORTFOLIO_DATA.availability}</p>
              <button
                type="button"
                onClick={() => setResumeOpen(true)}
                className="text-[#0071E3] hover:underline font-medium cursor-pointer"
              >
                View Resume ›
              </button>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-[11px] text-[#6E6E73]">
            <p>
              Copyright © {new Date().getFullYear()} {PORTFOLIO_DATA.fullName}. All rights reserved.
            </p>
            <p>{PORTFOLIO_DATA.location}</p>
          </div>
        </div>
      </footer>

      <ProjectModal project={activeProject} onClose={() => setActiveProject(null)} />
      <ResumeModal
        open={resumeOpen}
        onClose={() => setResumeOpen(false)}
        onPrint={() => {
          window.print();
          triggerToast('Print / Save as PDF dialog opened');
        }}
      />
      <ContactModal
        open={contactOpen}
        onClose={() => setContactOpen(false)}
        savedInquiries={savedInquiries}
        onSubmitInquiry={handleSubmitInquiry}
      />

      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="no-print fixed bottom-6 left-1/2 -translate-x-1/2 z-50 px-5 py-2.5 rounded-full bg-[#1D1D1F] text-white text-sm font-medium shadow-xl flex items-center gap-2 whitespace-nowrap"
        >
          <Check className="w-4 h-4 text-emerald-400 shrink-0" aria-hidden="true" />
          <span>{toastMessage}</span>
        </div>
      )}
    </div>
  );
}
