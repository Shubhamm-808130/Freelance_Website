"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { projects, Project, ProjectCategory } from "@/data/site";
import { Reveal, LiftCard } from "@/components/motion/MotionPrimitives";

const categories: ProjectCategory[] = [
  "All",
  "Full-Stack",
  "Desktop App",
  "SEO & Local",
  "Paid Ads",
];

function getYouTubeEmbedUrl(url: string): string {
  try {
    const parsed = new URL(url);
    if (parsed.hostname.includes("youtu.be")) {
      const id = parsed.pathname.replace("/", "");
      return `https://www.youtube.com/embed/${id}?autoplay=1&rel=0`;
    }
    const id = parsed.searchParams.get("v");
    if (id) {
      return `https://www.youtube.com/embed/${id}?autoplay=1&rel=0`;
    }
  } catch {
    // fallback below
  }
  return url;
}

export default function Projects() {
  const [active, setActive] = useState<ProjectCategory>("All");
  const [activeVideo, setActiveVideo] = useState<{
    title: string;
    category: string;
    url: string;
  } | null>(null);

  const openVideo = (project: Project, url: string, label?: string) => {
    setActiveVideo({
      title: label ? `${project.title} (${label})` : project.title,
      category: project.category,
      url,
    });
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveVideo(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const filtered =
    active === "All" ? projects : projects.filter((p) => p.category === active);

  return (
    <section id="work" className="border-b border-[#E2E0D8] py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-widest text-[#0F523A]">
              Selected Work
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-[#141517] sm:text-4xl">
              Live builds &amp; software demos.
            </h2>
          </div>

          <div
            className="flex flex-wrap gap-2"
            role="tablist"
            aria-label="Filter projects"
          >
            {categories.map((cat) => {
              const isSelected = active === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActive(cat)}
                  className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-all ${
                    isSelected
                      ? "bg-[#141517] text-[#F6F5F0]"
                      : "border border-[#D4D1C7] bg-white text-[#5A5D64] hover:border-[#141517] hover:text-[#141517]"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </Reveal>

        <motion.div layout className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2">
          <AnimatePresence mode="popLayout">
            {filtered.map((project) => {
              const isExternalLive =
                project.liveUrl && project.liveUrl.startsWith("http");

              return (
                <motion.div
                  key={project.id}
                  layout
                  initial={{ opacity: 0, scale: 0.97 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.97 }}
                  transition={{ duration: 0.28 }}
                >
                  <LiftCard className="h-full">
                    <article className="group flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-[#E2E0D8] bg-white transition-all hover:border-[#141517] hover:shadow-lg">
                      <div
                        className="relative flex h-56 flex-col justify-between overflow-hidden p-6 text-[#F6F5F0] sm:h-60"
                        style={{ backgroundColor: project.accent }}
                      >
                        {project.image && (
                          <>
                            <Image
                              src={project.image}
                              alt={`${project.title} illustration`}
                              width={960}
                              height={540}
                              className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                            />
                            <div
                              aria-hidden="true"
                              className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-black/35"
                            />
                          </>
                        )}
                        <div className="relative z-10 flex items-center justify-between">
                          <span className="font-mono text-xs opacity-90 drop-shadow-sm">
                            PROJECT {project.id}
                          </span>
                          <span className="rounded-full bg-black/35 px-3 py-1 text-xs font-medium backdrop-blur-md">
                            {project.category}
                          </span>
                        </div>
                        <div className="relative z-10 flex items-end justify-between gap-3">
                          <div>
                            <p className="font-mono text-xs uppercase tracking-wider opacity-85 drop-shadow-sm">
                              Highlight
                            </p>
                            <p className="mt-1 text-xl font-semibold drop-shadow-sm">
                              {project.outcome}
                            </p>
                          </div>

                          {project.videoUrl && (
                            <button
                              type="button"
                              onClick={() =>
                                openVideo(project, project.videoUrl!, project.videoLabel)
                              }
                              aria-label={`Play demo video for ${project.title}`}
                              className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white/25 text-white backdrop-blur-md transition-transform hover:scale-110 hover:bg-white hover:text-[#141517]"
                            >
                              ▶
                            </button>
                          )}
                        </div>
                      </div>

                      <div className="flex flex-1 flex-col justify-between p-7">
                        <div>
                          <h3 className="text-xl font-semibold text-[#141517]">
                            {project.title}
                          </h3>
                          <p className="mt-3 text-sm leading-relaxed text-[#5A5D64]">
                            {project.summary}
                          </p>
                        </div>

                        <div className="mt-6 border-t border-[#E2E0D8] pt-5">
                          <div className="flex flex-wrap items-center justify-between gap-3">
                            <div className="flex flex-wrap gap-2">
                              {project.stack.map((tech) => (
                                <span
                                  key={tech}
                                  className="rounded-md bg-[#F6F5F0] px-2.5 py-1 font-mono text-xs text-[#141517]"
                                >
                                  {tech}
                                </span>
                              ))}
                            </div>

                            {project.videoUrl ? (
                              <div className="flex flex-wrap items-center gap-3">
                                <button
                                  type="button"
                                  onClick={() =>
                                    openVideo(
                                      project,
                                      project.videoUrl!,
                                      project.videoLabel
                                    )
                                  }
                                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0F523A] transition-transform group-hover:translate-x-0.5"
                                >
                                  {project.videoLabel || "Watch Demo"}{" "}
                                  <span aria-hidden="true">▶</span>
                                </button>
                                {project.secondaryVideoUrl && (
                                  <button
                                    type="button"
                                    onClick={() =>
                                      openVideo(
                                        project,
                                        project.secondaryVideoUrl!,
                                        project.secondaryVideoLabel || "Admin Demo"
                                      )
                                    }
                                    className="inline-flex items-center gap-1.5 rounded-full border border-[#D4D1C7] px-3 py-1 text-xs font-semibold text-[#141517] transition-colors hover:border-[#0F523A] hover:text-[#0F523A]"
                                  >
                                    {project.secondaryVideoLabel || "Admin Demo"}{" "}
                                    <span aria-hidden="true">▶</span>
                                  </button>
                                )}
                              </div>
                            ) : isExternalLive ? (
                              <a
                                href={project.liveUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1 text-sm font-semibold text-[#0F523A] transition-transform group-hover:translate-x-0.5"
                              >
                                Live Site <span aria-hidden="true">↗</span>
                              </a>
                            ) : (
                              <a
                                href={project.liveUrl || "#contact"}
                                className="inline-flex items-center gap-1 text-sm font-semibold text-[#0F523A] transition-transform group-hover:translate-x-0.5"
                              >
                                Walkthrough <span aria-hidden="true">↗</span>
                              </a>
                            )}
                          </div>
                        </div>
                      </div>
                    </article>
                  </LiftCard>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Video Demo Modal */}
      <AnimatePresence>
        {activeVideo && activeVideo.url && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveVideo(null)}
            data-lenis-prevent
            className="fixed inset-0 z-[70] flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-label={`${activeVideo.title} Demo Video`}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 12 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-4xl overflow-hidden rounded-2xl border border-white/15 bg-[#141517] shadow-2xl"
            >
              <div className="flex items-center justify-between border-b border-white/10 px-5 py-3.5 text-[#F6F5F0]">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-wider text-[#7CC4A5]">
                    {activeVideo.category} Demo
                  </p>
                  <h3 className="text-base font-semibold">
                    {activeVideo.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveVideo(null)}
                  aria-label="Close video"
                  className="flex h-8 w-8 items-center justify-center rounded-full bg-white/10 text-lg text-white transition-colors hover:bg-white/20"
                >
                  ×
                </button>
              </div>

              <div className="aspect-video w-full bg-black">
                <iframe
                  src={getYouTubeEmbedUrl(activeVideo.url)}
                  title={`${activeVideo.title} Demo`}
                  className="h-full w-full"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
