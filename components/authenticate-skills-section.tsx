import Image from "next/image";
import Reveal from "@/components/reveal";

/*
  FIXES
  - "rotate-9" is not a Tailwind class (only 0,1,2,3,6,12,45,90,180 exist),
    so that image never rotated or animated. Replaced with rotate-12.
  - Images and text fade/slide in on scroll; hover straightens + lifts the
    card so the animation is clearly visible.
  - Reduced vertical padding (gaps).
*/

const imgCard =
  "rounded-lg object-cover w-full h-full shadow-xl";

export default function AuthenticateSkillsSection() {
  return (
    <section className="py-10 md:py-12 bg-white overflow-hidden">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          {/* Left stacked images */}
          <Reveal className="relative w-full md:w-1/3 h-[360px] md:h-[460px]">
            <div className="absolute top-0 left-0 w-[80%] h-[80%] -rotate-12 hover:-rotate-3 hover:-translate-y-2 transition-transform duration-500 z-10">
              <Image src="/images/homepage/skills_1.png" alt="Professional working at night" width={350} height={500} className={imgCard} />
            </div>
            <div className="absolute bottom-0 left-[10%] w-[80%] h-[80%] -rotate-6 hover:rotate-0 hover:-translate-y-2 transition-transform duration-500">
              <Image src="/images/homepage/skills_2.png" alt="Professional in tech environment" width={350} height={500} className={imgCard} />
            </div>
          </Reveal>

          {/* Center content */}
          <Reveal delay={0.15} className="w-full md:w-1/3 text-center z-20">
            <h2 className="text-3xl font-bold text-[#00418d] mb-4">
              Authenticate Skills,
              <br />
              Simplify Hiring
            </h2>
            <p className="text-gray-700">
              SkillKwiz ensures professionals are evaluated accurately in their
              chosen fields. Our secure testing centers provide authenticated
              skill assessments, giving you instant access to verified
              reports—eliminating the need for lengthy technical interviews.
            </p>
          </Reveal>

          {/* Right stacked images */}
          <Reveal delay={0.3} className="relative w-full md:w-1/3 h-[360px] md:h-[460px]">
            <div className="absolute top-0 right-0 w-[80%] h-[80%] rotate-12 hover:rotate-3 hover:-translate-y-2 transition-transform duration-500 z-10">
              <Image src="/images/homepage/skills_3.png" alt="Professional at workstation" width={350} height={500} className={imgCard} />
            </div>
            <div className="absolute bottom-0 right-[10%] w-[80%] h-[80%] rotate-6 hover:rotate-0 hover:-translate-y-2 transition-transform duration-500">
              <Image src="/images/homepage/skills_4.png" alt="Business professional looking at digital interface" width={350} height={500} className={imgCard} />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
