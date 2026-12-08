import Link from "next/link";
import Reveal from "@/components/reveal";

/*
  FIXES
  - The tilted cards used inline style={{ transform: "rotate(...)" }}.
    Inline transform overrides Tailwind's hover:-translate-y-2, so the hover
    animation never ran. Rotation is now done with Tailwind classes, so
    rotate + hover lift animate together.
  - On mobile the cards were rotated ±25° and stacked inside a fixed 450px
    box, so they overlapped and got cut off. Now they only tilt on md+ and
    stack normally on phones.
  - Cards fade/slide in when scrolled into view.
*/

const cards = [
  {
    title: "Skill Library",
    icon: "/images/homepage/books.gif",
    text: "Access our extensive library of skill assessments covering technical, professional, and soft skills for comprehensive candidate evaluation.",
    position:
      "md:absolute md:left-[calc(50%-300px)] md:top-6 md:-rotate-[20deg] md:hover:-rotate-[10deg] z-10",
  },
  {
    title: "Secure Testing",
    icon: "/images/homepage/guard.gif",
    text: "Our testing is done in secure content-aware environments. Candidates are authenticated through multiple identification layers including biometric verification such as facial recognition, security numbers, which are then periodically validated throughout the test.",
    position: "md:absolute md:left-[calc(50%-128px)] md:top-0 z-20",
  },
  {
    title: "Flexible Pricing",
    icon: "/images/homepage/dollar.gif",
    text: "Our pricing model is designed to scale with your needs. Pay only for what you use with our credit-based system. Larger organizations can benefit from our Enterprise plan with unlimited testing and custom features.",
    position:
      "md:absolute md:right-[calc(50%-300px)] md:top-6 md:rotate-[20deg] md:hover:rotate-[10deg] z-10",
  },
];

export default function WhyChooseSection() {
  return (
    <section className="py-12 text-white relative overflow-hidden bg-[#00418d]">
      {/* Background images */}
      <div className="absolute inset-0" aria-hidden="true">
        <div className="absolute top-0 left-0 right-0 h-[45%]">
          <img
            src="/images/homepage/why_choose_banner_2.png"
            alt=""
            className="w-full h-full object-cover"
          />
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-[45%]">
          <img
            src="/images/homepage/why_choose_banner_2.png"
            alt=""
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 flex justify-center items-center opacity-60">
            <img
              src="/images/homepage/home_globe.gif"
              alt=""
              className="w-full max-w-2xl"
            />
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        <Reveal>
          <h2 className="text-3xl font-bold text-center mb-2">
            Why Choose{" "}
            <span className="text-white">
              Skill<span className="text-[#f73e5d]">Kwiz</span>
            </span>{" "}
            ?
          </h2>
          <p className="text-center max-w-3xl mx-auto mb-10 text-sm">
            Discover our unique value propositions designed to enhance your
            recruitment strategy.
            <br />
            Experience the difference SkillKwiz can make in your organization.
          </p>
        </Reveal>

        <div className="relative flex flex-col items-center gap-6 md:block md:h-[420px] mb-10">
          {cards.map((card, i) => (
            <div
              key={card.title}
              className={`w-full max-w-xs md:w-64 ${card.position}`}
            >
              <Reveal delay={i * 0.15}>
                <div
                  className={`bg-white rounded-lg p-6 text-black md:h-[350px] shadow-lg transform transition-transform duration-300 hover:-translate-y-2 hover:shadow-2xl`}
                >
                  <div className="flex justify-center mb-4">
                    <div className="w-16 h-16 bg-[#c3dfff] rounded-full flex items-center justify-center overflow-hidden">
                      <img
                        src={card.icon}
                        alt=""
                        className="w-20 h-20 object-cover"
                        aria-hidden="true"
                      />
                    </div>
                  </div>
                  <h3 className="text-[#00418d] text-xl font-bold text-center mb-3">
                    {card.title}
                  </h3>
                  <p className="text-gray-700 text-center text-sm">{card.text}</p>
                </div>
              </Reveal>
            </div>
          ))}
        </div>

        <Reveal className="text-center relative z-20">
          <h3 className="text-2xl font-bold mb-4">Join the Talent Revolution</h3>
          <p className="max-w-2xl mx-auto mb-8 text-sm">
            Take the first step towards transforming your hiring process. Make
            selections in line with our tried and tested platform.
          </p>
          <Link
            href="/services"
            className="inline-flex items-center justify-center bg-[#f7d03e] text-black px-8 py-3 rounded-md font-medium hover:bg-opacity-90 transition-all"
          >
            Get Started
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
