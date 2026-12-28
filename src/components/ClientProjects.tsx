import { clientProjects } from "@/data/site";
import {
  Reveal,
  StaggerGroup,
  StaggerItem,
  LiftCard,
} from "@/components/motion/MotionPrimitives";

export default function ClientProjects() {
  return (
    <section id="clients" className="border-b border-[#E2E0D8] py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-widest text-[#0F523A]">
              Client Work
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-[#141517] sm:text-4xl">
              Delivered for real businesses.
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#5A5D64]">
              Websites, offline software, and paid-ad funnels shipped for
              businesses looking for reliable execution—not bloated templates.
            </p>
          </div>

          <a
            href="#contact"
            className="inline-flex items-center gap-2 self-start rounded-full border border-[#D4D1C7] bg-white px-5 py-2.5 text-sm font-semibold text-[#141517] transition-colors hover:border-[#0F523A] hover:text-[#0F523A] md:self-auto"
          >
            Start Your Project <span aria-hidden="true">→</span>
          </a>
        </Reveal>

        <StaggerGroup
          className={`mt-12 grid grid-cols-1 gap-7 ${
            clientProjects.length === 1
              ? "max-w-2xl"
              : clientProjects.length === 2
              ? "md:grid-cols-2"
              : "md:grid-cols-3"
          }`}
        >
          {clientProjects.map((item) => {
            const isExternal = item.liveUrl && item.liveUrl.startsWith("http");

            return (
              <StaggerItem key={item.id}>
                <LiftCard className="h-full">
                  <article className="flex h-full flex-col justify-between rounded-2xl border border-[#E2E0D8] bg-white p-7 transition-all hover:border-[#141517] hover:shadow-lg">
                    <div>
                      <div className="flex items-center justify-between gap-2 border-b border-[#E2E0D8] pb-4">
                        <span className="font-mono text-xs font-medium text-[#0F523A]">
                          CLIENT {item.id}
                        </span>
                        <span className="rounded-full bg-[#F6F5F0] px-3 py-1 text-xs font-medium text-[#5A5D64]">
                          {item.industry}
                        </span>
                      </div>

                      <h3 className="mt-5 text-xl font-semibold text-[#141517]">
                        {item.clientName}
                      </h3>
                      <p className="mt-1 font-mono text-xs text-[#C8552E]">
                        {item.deliverable} · {item.location}
                      </p>

                      <p className="mt-4 text-sm leading-relaxed text-[#5A5D64]">
                        {item.summary}
                      </p>
                    </div>

                    <div className="mt-6 border-t border-[#E2E0D8] pt-5">
                      <div className="mb-4 rounded-xl bg-[#F6F5F0] px-3.5 py-2.5">
                        <p className="font-mono text-[10px] uppercase tracking-wider text-[#5A5D64]">
                          Outcome
                        </p>
                        <p className="mt-0.5 text-sm font-semibold text-[#0F523A]">
                          {item.result}
                        </p>
                      </div>

                      <div className="flex flex-wrap gap-1.5">
                        {item.stack.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-md border border-[#E2E0D8] bg-white px-2 py-0.5 font-mono text-[11px] text-[#141517]"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                      <div className="mt-5">
                        {isExternal ? (
                          <a
                            href={item.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 rounded-full bg-[#0F523A] px-5 py-2.5 text-sm font-semibold text-[#F6F5F0] transition-colors hover:bg-[#0A3D2B]"
                          >
                            View Live Project <span aria-hidden="true">↗</span>
                          </a>
                        ) : (
                          <a
                            href={item.liveUrl || "#contact"}
                            className="inline-flex items-center gap-1 text-sm font-semibold text-[#0F523A] hover:underline"
                          >
                            Request Case Study <span aria-hidden="true">→</span>
                          </a>
                        )}
                      </div>
                    </div>
                  </article>
                </LiftCard>
              </StaggerItem>
            );
          })}
        </StaggerGroup>
      </div>
    </section>
  );
}
