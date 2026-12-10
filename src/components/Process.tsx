import { processSteps } from "@/data/site";
import { Reveal, StaggerGroup, StaggerItem } from "@/components/motion/MotionPrimitives";

export default function Process() {
  return (
    <section
      id="process"
      className="bg-[#141517] py-20 text-[#F6F5F0] md:py-28"
    >
      <div className="mx-auto max-w-6xl px-6">
        <Reveal className="max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-widest text-[#7CC4A5]">
            How We Work
          </p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
            From idea to live traffic in four clear steps.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#A3A6AE]">
            No endless meetings or vague timelines. You always know what is
            being built, what is being tracked, and when it launches.
          </p>
        </Reveal>

        <StaggerGroup className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {processSteps.map((item) => (
            <StaggerItem key={item.step}>
              <div className="h-full rounded-2xl border border-white/10 bg-white/[0.03] p-7 transition-colors hover:border-[#7CC4A5]/40 hover:bg-white/[0.05]">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-sm font-medium text-[#7CC4A5]">
                    {item.step}
                  </span>
                  <span className="rounded-full bg-white/10 px-2.5 py-0.5 font-mono text-[11px] text-[#E2E0D8]">
                    {item.timeline}
                  </span>
                </div>
                <h3 className="mt-4 text-lg font-semibold text-[#F6F5F0]">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#A3A6AE]">
                  {item.description}
                </p>
              </div>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}
