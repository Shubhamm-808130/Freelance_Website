import { whyUsItems } from "@/data/site";
import {
  Reveal,
  StaggerGroup,
  StaggerItem,
  LiftCard,
} from "@/components/motion/MotionPrimitives";

export default function WhyUs() {
  return (
    <section id="why-us" className="border-b border-[#E2E0D8] py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-widest text-[#0F523A]">
              Why Choose Us
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-[#141517] sm:text-4xl">
              Built like an engineering studio. Focused on your ROI.
            </h2>
          </div>

          <a
            href="#contact"
            className="inline-flex items-center gap-2 self-start rounded-full bg-[#0F523A] px-6 py-3 text-sm font-semibold text-[#F6F5F0] transition-colors hover:bg-[#0A3D2B] md:self-auto"
          >
            Book Free 15-Min Call <span aria-hidden="true">→</span>
          </a>
        </Reveal>

        <StaggerGroup className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {whyUsItems.map((item) => (
            <StaggerItem key={item.id}>
              <LiftCard className="h-full">
                <div className="flex h-full flex-col justify-between rounded-2xl border border-[#E2E0D8] bg-white p-7 transition-all hover:border-[#141517] hover:shadow-lg">
                  <div>
                    <span className="inline-block rounded-full bg-[#0F523A]/10 px-3 py-1 font-mono text-xs font-semibold text-[#0F523A]">
                      {item.id}
                    </span>
                    <h3 className="mt-5 text-lg font-semibold text-[#141517]">
                      {item.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#5A5D64]">
                      {item.description}
                    </p>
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
