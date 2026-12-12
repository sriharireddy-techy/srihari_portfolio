"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  motion,
  MotionConfig,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "framer-motion";
import {
  ArrowDown,
  ArrowUpRight,
  Code2,
  Cpu,
  ExternalLink,
  FolderGit2,
  Github,
  Globe,
  GraduationCap,
  Linkedin,
  Mail,
  MessageSquare,
  ShieldCheck,
  Terminal,
  User,
} from "lucide-react";
import {
  FOCUS_AREAS,
  PROFILE,
  PROJECTS,
  SKILLS,
  type ProjectCategory,
} from "@/data/portfolio";

type FilterOption = "All" | ProjectCategory;

const FILTER_OPTIONS: FilterOption[] = [
  "All",
  "AI & ML",
  "Backend & Systems",
  "Full Stack & Tools",
];

function ScrollProgressBar() {
  const barRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (CSS.supports("animation-timeline: scroll()")) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const updateProgress = () => {
      if (!barRef.current) return;
      const scrollable =
        document.documentElement.scrollHeight - window.innerHeight;
      const progress =
        scrollable > 0
          ? Math.min(1, Math.max(0, window.scrollY / scrollable))
          : 0;
      barRef.current.style.transform = `scaleX(${progress})`;
    };

    updateProgress();
    window.addEventListener("scroll", updateProgress, { passive: true });
    return () => window.removeEventListener("scroll", updateProgress);
  }, []);

  return (
    <div
      ref={barRef}
      id="scroll-progress"
      aria-hidden="true"
      className={
        "fixed top-0 left-0 right-0 z-50 h-[2px] origin-left " +
        "bg-gradient-to-r from-[#8b9cff] via-[#5eead4] to-[#8b9cff] pointer-events-none"
      }
    />
  );
}

interface TiltCard3DProps {
  children: ReactNode;
  className?: string;
  maxTilt?: number;
}

function TiltCard3D({
  children,
  className = "",
  maxTilt = 7,
}: TiltCard3DProps) {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const shouldReduceMotion = useReducedMotion();
  const [hovered, setHovered] = useState(false);

  const rawRotateX = useMotionValue(0);
  const rawRotateY = useMotionValue(0);
  const glareX = useMotionValue(50);
  const glareY = useMotionValue(50);

  const rotateX = useSpring(rawRotateX, {
    stiffness: 220,
    damping: 22,
    mass: 0.6,
  });
  const rotateY = useSpring(rawRotateY, {
    stiffness: 220,
    damping: 22,
    mass: 0.6,
  });

  const spotlight = useMotionTemplate`radial-gradient(420px circle at ${glareX}% ${glareY}%, rgba(139, 156, 255, 0.14), transparent 70%)`;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (shouldReduceMotion || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;

    rawRotateY.set((px - 0.5) * maxTilt * 2);
    rawRotateX.set((0.5 - py) * maxTilt * 2);
    glareX.set(px * 100);
    glareY.set(py * 100);
  };

  const handleMouseLeave = () => {
    setHovered(false);
    rawRotateX.set(0);
    rawRotateY.set(0);
    glareX.set(50);
    glareY.set(50);
  };

  return (
    <div style={{ perspective: "1100px" }} className="h-full">
      <motion.div
        ref={cardRef}
        onMouseEnter={() => setHovered(true)}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={
          shouldReduceMotion
            ? undefined
            : {
                rotateX,
                rotateY,
                transformStyle: "preserve-3d",
              }
        }
        whileHover={shouldReduceMotion ? undefined : { y: -4 }}
        transition={{ duration: 0.25 }}
        className={`relative h-full rounded-2xl panel transition-colors duration-300 ${
          hovered ? "border-[#6676d9] shadow-[0_24px_60px_rgba(0,0,0,0.5)]" : ""
        } ${className}`}
      >
        {!shouldReduceMotion && (
          <motion.div
            aria-hidden="true"
            style={{ background: spotlight }}
            className={`pointer-events-none absolute inset-0 rounded-2xl transition-opacity duration-300 ${
              hovered ? "opacity-100" : "opacity-0"
            }`}
          />
        )}
        <div
          style={shouldReduceMotion ? undefined : { transform: "translateZ(18px)" }}
          className="relative h-full"
        >
          {children}
        </div>
      </motion.div>
    </div>
  );
}

function HeroPhotoCard() {
  const [photoMissing, setPhotoMissing] = useState(false);

  return (
    <div className="relative mx-auto w-full max-w-[360px]">
      <div
        aria-hidden="true"
        className={
          "absolute -bottom-2.5 -right-2.5 inset-0 translate-x-1.5 translate-y-1.5 " +
          "rounded-2xl bg-[#9aa8ff]/90 pointer-events-none"
        }
      />

      <TiltCard3D
        maxTilt={6}
        className="relative overflow-hidden rounded-2xl border border-line/80 bg-[#0d111a]"
      >
        <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl">
          {!photoMissing ? (
            <img
              src={PROFILE.photoPath}
              alt={`${PROFILE.fullName} portrait`}
              fetchPriority="high"
              onError={() => setPhotoMissing(true)}
              className="h-full w-full object-cover object-center"
            />
          ) : (
            <div
              className={
                "flex h-full w-full flex-col items-center justify-center p-8 text-center " +
                "bg-gradient-to-br from-[#141925] via-[#0e121a] to-[#090b10]"
              }
            >
              <div
                className={
                  "mb-5 flex h-20 w-20 items-center justify-center rounded-full " +
                  "border border-accent/40 bg-accent/10 text-accent"
                }
              >
                <User size={34} />
              </div>
              <div className="text-lg font-semibold tracking-tight">
                {PROFILE.fullName}
              </div>
              <p className="mt-2 text-xs leading-5 text-muted">
                Add your portrait image at{" "}
                <code className="text-accent">public/profile.jpg</code> to
                display it here.
              </p>
            </div>
          )}
        </div>
      </TiltCard3D>
    </div>
  );
}

export default function Home() {
  const [activeFilter, setActiveFilter] = useState<FilterOption>("All");
  const shouldReduceMotion = useReducedMotion();

  const visibleProjects =
    activeFilter === "All"
      ? PROJECTS
      : PROJECTS.filter((project) => project.filterGroup === activeFilter);

  return (
    <MotionConfig reducedMotion="user">
      <ScrollProgressBar />

      <main className="relative min-h-screen">
        <div className="fixed inset-0 pointer-events-none grid-bg opacity-70" />
        <div
          aria-hidden="true"
          className={
            "fixed -top-40 left-1/2 -translate-x-1/2 h-[420px] w-[760px] " +
            "rounded-full bg-[#8b9cff]/10 blur-[140px] pointer-events-none"
          }
        />

        <header className="sticky top-0 z-40 border-b border-line/60 bg-[#090b10]/80 backdrop-blur-md">
          <div className="container flex items-center justify-between py-4">
            <a href="#home" className="font-semibold tracking-tight text-xl">
              {PROFILE.shortMark}
              <span className="text-accent">.</span>
            </a>

            <nav className="hidden sm:flex items-center gap-8 text-sm text-muted">
              <a className="hover:text-white transition-colors" href="#work">
                Work
              </a>
              <a className="hover:text-white transition-colors" href="#about">
                About
              </a>
              <a className="hover:text-white transition-colors" href="#skills">
                Skills
              </a>
              <a className="hover:text-white transition-colors" href="#contact">
                Contact
              </a>
            </nav>

            <div className="flex items-center gap-3">
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub Profile"
                className={
                  "rounded-full border border-line p-2 text-muted " +
                  "hover:text-white hover:border-accent transition-colors"
                }
              >
                <Github size={16} />
              </a>
              <a
                href="#contact"
                className={
                  "inline-flex items-center gap-1 rounded-full border border-line " +
                  "px-4 py-2 text-sm hover:border-accent transition-colors"
                }
              >
                <span>Let&apos;s talk</span>
                <ArrowUpRight size={14} />
              </a>
            </div>
          </div>
        </header>

        {/* Opening / Hero Section */}
        <section
          id="home"
          className="relative container min-h-[82vh] flex items-center py-16 sm:py-24"
        >
          <div className="grid lg:grid-cols-[1.12fr_0.88fr] gap-12 items-center w-full">
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55 }}
            >
              <div className="eyebrow mb-5 flex items-center gap-3">
                <span className="h-px w-8 bg-accent" />
                <span>{PROFILE.roleLine}</span>
              </div>

              <h1 className="text-5xl sm:text-7xl font-semibold tracking-[-.045em] leading-[1.03]">
                {PROFILE.firstName}{" "}
                <span className="text-accent inline-block">
                  {PROFILE.lastName}
                </span>
              </h1>

              <p className="muted mt-7 max-w-2xl text-base sm:text-lg leading-8">
                {PROFILE.headlineBio}
              </p>

              <div className="mt-9 flex flex-wrap gap-3.5">
                <a
                  href="#work"
                  className={
                    "inline-flex items-center gap-1.5 rounded-full bg-white text-black " +
                    "px-6 py-3 text-sm font-semibold hover:bg-accent transition-colors"
                  }
                >
                  <span>Explore projects</span>
                  <ArrowUpRight size={16} />
                </a>

                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={
                    "inline-flex items-center gap-2 rounded-full border border-line " +
                    "px-6 py-3 text-sm hover:border-accent transition-colors"
                  }
                >
                  <Github size={16} />
                  <span>GitHub Profile</span>
                  <ArrowUpRight size={15} />
                </a>

                <a
                  href={PROFILE.resumePath}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={
                    "inline-flex items-center gap-1.5 rounded-full border border-line " +
                    "px-6 py-3 text-sm text-muted hover:text-white hover:border-accent transition-colors"
                  }
                >
                  <span>Resume</span>
                  <ArrowUpRight size={15} />
                </a>
              </div>

              <div className="mt-12 flex flex-wrap gap-x-7 gap-y-3 text-sm muted">
                <span className="flex items-center gap-2">
                  <Code2 size={16} className="text-accent" />
                  <span>Backend &amp; API Systems</span>
                </span>
                <span className="flex items-center gap-2">
                  <Cpu size={16} className="text-accent" />
                  <span>Applied AI &amp; Edge ML</span>
                </span>
                <span className="flex items-center gap-2">
                  <ShieldCheck size={16} className="text-accent" />
                  <span>Information Security</span>
                </span>
              </div>
            </motion.div>

            <motion.div
              initial={
                shouldReduceMotion
                  ? false
                  : { opacity: 0, scale: 0.96, rotateY: -6 }
              }
              animate={{ opacity: 1, scale: 1, rotateY: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              style={{ perspective: "1200px" }}
            >
              <HeroPhotoCard />
            </motion.div>
          </div>
        </section>

        {/* Projects Section */}
        <section id="work" className="section relative">
          <div className="container scroll-3d-reveal">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
              <div>
                <div className="eyebrow mb-4">Selected Work</div>
                <h2 className="text-4xl sm:text-5xl font-semibold tracking-tight">
                  Engineering &amp; AI Projects.
                </h2>
                <p className="muted mt-3 max-w-2xl text-sm sm:text-base">
                  Synced with{" "}
                  <a
                    href={PROFILE.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-accent hover:underline"
                  >
                    github.com/sriharireddy-techy
                  </a>{" "}
                  — click any project link to inspect the repository or live
                  deployment.
                </p>
              </div>
              <span className="text-sm muted shrink-0">
                Showing {String(visibleProjects.length).padStart(2, "0")} /{" "}
                {String(PROJECTS.length).padStart(2, "0")}
              </span>
            </div>

            <div
              className="flex flex-wrap gap-2.5 mb-8"
              role="tablist"
              aria-label="Filter projects by category"
            >
              {FILTER_OPTIONS.map((option) => {
                const isSelected = activeFilter === option;
                return (
                  <button
                    key={option}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActiveFilter(option)}
                    className={`rounded-full px-4 py-2 text-xs sm:text-sm font-medium transition-colors border ${
                      isSelected
                        ? "bg-white text-black border-white"
                        : "border-line text-muted hover:text-white hover:border-accent"
                    }`}
                  >
                    {option}
                  </button>
                );
              })}
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
              {visibleProjects.map((project) => (
                <TiltCard3D
                  key={project.number}
                  className="p-7 flex flex-col justify-between"
                >
                  <div className="flex flex-col h-full justify-between">
                    <div>
                      <div className="flex justify-between items-center text-xs muted">
                        <span>{project.category}</span>
                        <span className="font-mono text-accent">
                          {project.number}
                        </span>
                      </div>

                      <h3 className="mt-6 text-xl font-semibold tracking-tight">
                        {project.repoUrl ? (
                          <a
                            href={project.repoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-start gap-1.5 hover:text-accent transition-colors group"
                          >
                            <span>{project.name}</span>
                            <ArrowUpRight
                              size={17}
                              className={
                                "shrink-0 mt-1 text-muted group-hover:text-accent " +
                                "group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                              }
                            />
                          </a>
                        ) : (
                          project.name
                        )}
                      </h3>

                      {project.subtitle && (
                        <p className="mt-1 text-xs text-accent/90">
                          {project.subtitle}
                        </p>
                      )}

                      <p className="mt-3 text-sm leading-6 muted">
                        {project.description}
                      </p>

                      <div className="mt-5 flex flex-wrap gap-1.5">
                        {project.stack.map((item) => (
                          <span
                            key={item}
                            className="rounded-full border border-line/90 bg-[#0b0e16]/70 px-2.5 py-1 text-[11px] muted"
                          >
                            {item}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="mt-6 pt-4 border-t border-line/80">
                      <div className="text-xs text-accent mb-3">
                        {project.status}
                      </div>

                      <div className="flex flex-wrap items-center gap-2.5">
                        {project.repoUrl && (
                          <a
                            href={project.repoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={
                              "inline-flex items-center gap-1.5 rounded-full border border-line " +
                              "px-3.5 py-1.5 text-xs font-medium hover:border-accent hover:text-white transition-colors"
                            }
                          >
                            <FolderGit2 size={13} />
                            <span>GitHub Repo</span>
                            <ArrowUpRight size={13} />
                          </a>
                        )}

                        {project.liveUrl && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={
                              "inline-flex items-center gap-1.5 rounded-full bg-accent/15 " +
                              "border border-accent/40 text-accent px-3.5 py-1.5 text-xs " +
                              "font-medium hover:bg-accent hover:text-black transition-colors"
                            }
                          >
                            <Globe size={13} />
                            <span>Live Demo</span>
                            <ExternalLink size={12} />
                          </a>
                        )}

                        {!project.repoUrl && project.note && (
                          <p className="text-xs muted leading-5">
                            {project.note}
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                </TiltCard3D>
              ))}
            </div>
          </div>
        </section>

        {/* About Section */}
        <section id="about" className="section">
          <div className="container scroll-3d-reveal">
            <div className="mb-10">
              <div className="eyebrow flex items-center gap-4">
                <span>About</span>
                <span className="h-px flex-1 max-w-[260px] bg-line" />
              </div>
              <h2 className="mt-3 text-3xl sm:text-4xl font-semibold tracking-tight text-accent">
                {PROFILE.aboutGreeting}
              </h2>
            </div>

            <div className="grid lg:grid-cols-[0.72fr_1.28fr] gap-10 items-start">
              <div className="grid grid-cols-2 lg:grid-cols-1 gap-3.5">
                <TiltCard3D className="p-5" maxTilt={8}>
                  <div className="flex items-center gap-2 text-xs text-accent mb-1.5">
                    <GraduationCap size={14} />
                    <span>VIT Vellore</span>
                  </div>
                  <div className="text-2xl font-semibold">8.83 CGPA</div>
                  <div className="text-xs muted mt-1">
                    B.Tech CSE · Information Security
                  </div>
                </TiltCard3D>

                <TiltCard3D className="p-5" maxTilt={8}>
                  <div className="flex items-center gap-2 text-xs text-accent mb-1.5">
                    <Github size={14} />
                    <span>GitHub</span>
                  </div>
                  <div className="text-2xl font-semibold">15+ Repos</div>
                  <div className="text-xs muted mt-1">
                    Backend, AI &amp; Systems
                  </div>
                </TiltCard3D>
              </div>

              <div>
                <p className="text-2xl sm:text-[28px] font-medium text-[#f4f6fb] leading-[1.35] tracking-[-.02em]">
                  {PROFILE.aboutLead}
                </p>

                <div className="mt-6 space-y-4 text-sm sm:text-base text-muted leading-7">
                  {PROFILE.aboutParagraphs.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Skills Section */}
        <section id="skills" className="section">
          <div className="container scroll-3d-reveal">
            <div className="eyebrow mb-4">Technical Toolkit</div>
            <h2 className="text-4xl sm:text-5xl font-semibold tracking-tight mb-12">
              Stack &amp; Core Foundations.
            </h2>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
              {SKILLS.map((skill) => (
                <TiltCard3D key={skill.title} className="p-6" maxTilt={6}>
                  <div className="flex items-center justify-between text-xs muted mb-3">
                    <span className="font-mono text-accent">
                      {skill.number}
                    </span>
                    <span>{skill.items.length} tools</span>
                  </div>
                  <h3 className="text-lg font-semibold">{skill.title}</h3>
                  <p className="text-xs muted mt-1 mb-4">{skill.summary}</p>
                  <div className="flex flex-wrap gap-1.5">
                    {skill.items.map((item) => (
                      <span
                        key={item}
                        className="rounded-full border border-line bg-[#0b0e16]/80 px-2.5 py-1 text-xs text-[#d6dce8]"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </TiltCard3D>
              ))}
            </div>
          </div>
        </section>

        {/* Focus Areas */}
        <section className="section">
          <div className="container scroll-3d-reveal">
            <div className="mb-10">
              <div className="eyebrow mb-4">Engineering Focus</div>
              <h2 className="text-4xl font-semibold tracking-tight">
                Learning. Building. Hardening.
              </h2>
            </div>

            <div className="grid md:grid-cols-3 gap-5">
              {FOCUS_AREAS.map((area, index) => {
                const Icon =
                  index === 0 ? Terminal : index === 1 ? Cpu : ShieldCheck;
                return (
                  <TiltCard3D key={area.title} className="p-6" maxTilt={6}>
                    <Icon className="text-accent mb-4" size={22} />
                    <h3 className="font-semibold text-lg">{area.title}</h3>
                    <p className="muted text-sm mt-2 leading-6">
                      {area.description}
                    </p>
                  </TiltCard3D>
                );
              })}
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="section">
          <div className="container scroll-3d-reveal">
            <div className="eyebrow mb-5">Get In Touch</div>
            <h2 className="max-w-3xl text-4xl sm:text-6xl font-semibold tracking-[-.045em] leading-[1.06]">
              Open to software engineering internships &amp; collaborative
              builds.
            </h2>
            <p className="muted mt-6 max-w-xl leading-7">
              Reach out directly for backend engineering roles, applied AI
              projects, or technical conversations.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <a
                href={`mailto:${PROFILE.email}`}
                className={
                  "inline-flex items-center gap-3 rounded-full bg-white text-black " +
                  "px-6 py-3 text-sm font-semibold hover:bg-accent transition-colors"
                }
              >
                <Mail size={17} />
                <span>{PROFILE.email}</span>
                <ArrowUpRight size={16} />
              </a>

              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={
                  "inline-flex items-center gap-2 rounded-full border border-line " +
                  "px-5 py-3 text-sm hover:border-accent transition-colors"
                }
              >
                <Linkedin size={16} />
                <span>LinkedIn</span>
                <ArrowUpRight size={15} />
              </a>

              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={
                  "inline-flex items-center gap-2 rounded-full border border-line " +
                  "px-5 py-3 text-sm hover:border-accent transition-colors"
                }
              >
                <Github size={16} />
                <span>GitHub</span>
                <ArrowUpRight size={15} />
              </a>
            </div>

            <div className="mt-16 pt-6 border-t border-line flex flex-col sm:flex-row justify-between items-center gap-4 text-sm muted">
              <span>
                © {new Date().getFullYear()} {PROFILE.fullName}
              </span>

              <div className="flex items-center gap-5">
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="hover:text-white transition-colors"
                >
                  <Github size={18} />
                </a>
                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="hover:text-white transition-colors"
                >
                  <Linkedin size={18} />
                </a>
                <a
                  href={PROFILE.xUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="X (Twitter)"
                  className="hover:text-white transition-colors font-semibold text-xs"
                >
                  𝕏
                </a>
                <a
                  href={PROFILE.discordUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Discord"
                  className="hover:text-white transition-colors"
                >
                  <MessageSquare size={18} />
                </a>
              </div>

              <a
                href="#home"
                className="inline-flex items-center gap-1 hover:text-white transition-colors"
              >
                <span>Back to top</span>
                <ArrowDown className="rotate-180" size={14} />
              </a>
            </div>
          </div>
        </section>
      </main>
    </MotionConfig>
  );
}
