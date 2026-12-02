import Image from "next/image";
import CtaButton from "./CtaButton";
import Reveal from "./Reveal";
import { destinations } from "@/lib/data";

const cardClass =
  "rounded-3xl bg-white px-4 py-7 shadow-[0_18px_50px_-30px_rgba(16,6,148,0.35)] ring-1 ring-ink/5 transition-shadow duration-300 hover:shadow-[0_24px_60px_-28px_rgba(16,6,148,0.45)] sm:px-8 sm:py-8";

// Group consecutive `half` destinations into one shared card.
function toRows(list) {
  const rows = [];
  for (const d of list) {
    const last = rows[rows.length - 1];
    if (d.half && Array.isArray(last) && last.length < 2) last.push(d);
    else rows.push(d.half ? [d] : d);
  }
  return rows;
}

function CountryHeading({ d }) {
  return (
    <h3 className="flex items-center justify-center gap-3 text-lg font-bold text-ink sm:text-xl">
      <Image
        src={d.flag}
        alt=""
        width={96}
        height={96}
        className="size-10 rounded-full shadow-[0_6px_14px_-6px_rgba(0,0,0,0.4)] sm:size-11"
      />
      {d.country}
    </h3>
  );
}

function UniLogo({ u, className = "" }) {
  return (
    <li className={`transition-transform duration-300 hover:-translate-y-1 hover:scale-[1.03] ${className}`}>
      <Image
        src={u.src}
        alt={u.name}
        width={u.w ?? 326}
        height={u.h ?? 93}
        className="mx-auto h-auto w-full max-w-[260px] mix-blend-multiply brightness-[1.06] contrast-[1.05]"
      />
    </li>
  );
}

export default function Destinations() {
  return (
    <section id="universities" className="bg-[#f3f2f8] py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <Reveal className="mx-auto max-w-4xl text-center">
          <h2 className="text-2xl leading-tight font-bold text-ink sm:text-3xl lg:text-[32px]">
            <span className="text-[#262a8a]">Exceptional universities.</span> Global opportunities. Your choice.
          </h2>
          <p className="mx-auto mt-3 max-w-3xl text-sm leading-relaxed text-ink/80 sm:text-[15px]">
            Explore our partner institutions among the world&rsquo;s top 100 and discover where your next academic chapter could take you.
          </p>
        </Reveal>

        <div className="mt-10 space-y-5 sm:mt-12 sm:space-y-6">
          {toRows(destinations).map((row, i) =>
            Array.isArray(row) ? (
              // Two separate half-width cards side by side (stacked on mobile)
              <div key={row.map((d) => d.id).join("-")} className="grid grid-cols-1 gap-5 sm:gap-6 md:grid-cols-2">
                {row.map((d, j) => (
                  <Reveal key={d.id} delay={i * 80 + j * 80} className={cardClass}>
                    <CountryHeading d={d} />
                    <ul className="mt-6 flex flex-wrap justify-center gap-x-6 gap-y-5">
                      {d.unis.map((u) => (
                        <UniLogo key={u.src} u={u} className="w-full max-w-[260px]" />
                      ))}
                    </ul>
                  </Reveal>
                ))}
              </div>
            ) : (
              <Reveal key={row.id} delay={i * 80} className={cardClass}>
                <CountryHeading d={row} />
                <ul className="mt-6 flex flex-wrap justify-center gap-x-6 gap-y-5 sm:gap-x-8">
                  {row.unis.map((u) => (
                    <UniLogo
                      key={u.src}
                      u={u}
                      className="w-[calc(50%-12px)] sm:w-[calc(50%-16px)] lg:w-[calc(25%-24px)]"
                    />
                  ))}
                </ul>
              </Reveal>
            )
          )}
        </div>

        <Reveal className="mt-12 flex flex-col items-center gap-5 text-center">
          <p className="text-sm text-ink/80 sm:text-base">
            Our team of experts can provide free end-to-end assistance based on your profile
          </p>
          <CtaButton variant="outline" size="lg" className="rounded-xl">
            Book a FREE Consultation
          </CtaButton>
        </Reveal>
      </div>
    </section>
  );
}
