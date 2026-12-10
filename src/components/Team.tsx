import Image from "next/image";
import { founders } from "@/data/site";
import { Reveal, StaggerGroup, StaggerItem, LiftCard } from "@/components/motion/MotionPrimitives";

export default function Team() {
  return (
    <section id="team" className="border-b border-[#E2E0D8] py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal className="max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-widest text-[#0F523A]">
            The Duo
          </p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-[#141517] sm:text-4xl">
            Two specialists. Zero agency fluff.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#5A5D64]">
            When you hire us, you work directly with the people writing your
            code and managing your ad campaigns.
          </p>
        </Reveal>

        <StaggerGroup className="mt-14 grid grid-cols-1 gap-8 md:grid-cols-2">
          {founders.map((founder, idx) => (
            <StaggerItem key={founder.name}>
              <LiftCard className="h-full">
                <div className="flex h-full flex-col justify-between rounded-2xl border border-[#E2E0D8] bg-white p-7 transition-shadow hover:shadow-lg sm:p-8">
                  <div className="flex flex-col gap-6 sm:flex-row sm:items-center">
                    {founder.photo ? (
                      <div className="h-36 w-32 shrink-0 overflow-hidden rounded-2xl border border-[#E2E0D8] bg-[#F6F5F0] shadow-sm sm:h-40 sm:w-36">
                        <Image
                          src={founder.photo}
                          alt={`${founder.name} — ${founder.role}`}
                          width={320}
                          height={360}
                          className="h-full w-full object-cover object-top transition-transform duration-500 hover:scale-105"
                        />
                      </div>
                    ) : (
                      <div
                        className={`flex h-36 w-32 shrink-0 items-center justify-center rounded-2xl font-mono text-2xl font-semibold text-[#F6F5F0] sm:h-40 sm:w-36 ${
                          idx === 0 ? "bg-[#0F523A]" : "bg-[#C8552E]"
                        }`}
                      >
                        {founder.initials}
                      </div>
                    )}

                    <div>
                      <span
                        className={`inline-block rounded-full px-3 py-1 font-mono text-[11px] font-medium ${
                          idx === 0
                            ? "bg-[#0F523A]/10 text-[#0F523A]"
                            : "bg-[#C8552E]/10 text-[#C8552E]"
                        }`}
                      >
                        {idx === 0 ? "Engineering Lead" : "Growth Lead"}
                      </span>
                      <h3 className="mt-2.5 text-2xl font-semibold text-[#141517]">
                        {founder.name}
                      </h3>
                      <p className="mt-1 text-sm font-medium text-[#5A5D64]">
                        {founder.role}
                      </p>
                      <p className="mt-3 text-sm leading-relaxed text-[#5A5D64]">
                        {founder.bio}
                      </p>
                    </div>
                  </div>

                  <div className="mt-6 flex flex-wrap gap-2 border-t border-[#E2E0D8] pt-5">
                    {founder.focus.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-full border border-[#E2E0D8] bg-[#F6F5F0] px-3 py-1 text-xs font-medium text-[#141517]"
                      >
                        {skill}
                      </span>
                    ))}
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
