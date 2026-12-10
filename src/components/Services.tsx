import { services } from "@/data/site";
import { Reveal, StaggerGroup, StaggerItem, LiftCard } from "@/components/motion/MotionPrimitives";

export default function Services() {
  const columns = [services.engineering, services.growth];

  return (
    <section id="services" className="border-b border-[#E2E0D8] py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal className="max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-widest text-[#0F523A]">
            What We Do
          </p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-[#141517] sm:text-4xl">
            One team to build your product and bring the traffic.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#5A5D64]">
            Instead of hiring a developer who ignores marketing and an ad agency
            that blames your website, we handle both sides under one roof.
          </p>
        </Reveal>

        <StaggerGroup className="mt-14 grid grid-cols-1 gap-8 lg:grid-cols-2">
          {columns.map((col, idx) => (
            <StaggerItem key={col.label}>
              <LiftCard className="h-full">
                <div className="flex h-full flex-col justify-between rounded-2xl border border-[#E2E0D8] bg-white p-8 transition-shadow hover:shadow-lg sm:p-10">
                  <div>
                    <div className="flex items-center justify-between gap-4 border-b border-[#E2E0D8] pb-5">
                      <span className="font-mono text-xs font-medium tracking-wide text-[#0F523A]">
                        {col.label}
                      </span>
                      <span className="rounded-full bg-[#F6F5F0] px-3 py-1 text-xs font-medium text-[#5A5D64]">
                        {col.lead}
                      </span>
                    </div>

                    <h3 className="mt-6 text-2xl font-semibold text-[#141517]">
                      {col.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-[#5A5D64]">
                      {col.description}
                    </p>

                    <ul className="mt-8 space-y-5">
                      {col.items.map((item) => (
                        <li key={item.name} className="flex items-start gap-3.5">
                          <span
                            className={`mt-1.5 h-2 w-2 shrink-0 rounded-full ${
                              idx === 0 ? "bg-[#0F523A]" : "bg-[#C8552E]"
                            }`}
                          />
                          <div>
                            <p className="text-sm font-semibold text-[#141517]">
                              {item.name}
                            </p>
                            <p className="mt-0.5 text-sm text-[#5A5D64]">
                              {item.detail}
                            </p>
                          </div>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </LiftCard>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}
