import Image from "next/image";
import Link from "next/link";

const features = [
  {
    title: "OUR VISION",
    icon: "/images/aboutpage/eye.gif",
    text: "We envision a future where skill assessments empower companies to grow confidently by hiring and developing talent based on data, not guesswork.",
  },
  {
    title: "OUR MISSION",
    icon: "/images/aboutpage/mission.gif",
    // TODO: replace with the real Mission text from skillkwiz.com
    text: "We envision a future where skill assessments empower companies to grow confidently by hiring and developing talent based on data, not guesswork.",
  },
  {
    title: "OUR PURPOSE",
    icon: "/images/aboutpage/purpose.gif",
    // TODO: replace with the real Purpose text from skillkwiz.com
    text: "We envision a future where skill assessments empower companies to grow confidently by hiring and developing talent based on data, not guesswork.",
  },
];

export default function AboutPage() {
  return (
    <>
      {/* Hero Section – pt-24 keeps it below the fixed header */}
      <section className="relative w-full bg-[#00418d] text-white overflow-hidden pt-24">
        <video
          className="absolute top-0 left-0 w-full h-full object-cover z-0"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
        >
          <source src="/images/homepage/banner_video.mp4" type="video/mp4" />
          Your browser does not support the video tag.
        </video>
        <div className="max-w-7xl mx-auto px-6 py-12 relative z-10">
          <h1 className="text-4xl md:text-5xl font-bold text-center mb-6">
            ELEVATE YOUR BUSINESS
          </h1>
          <p className="text-center max-w-3xl mx-auto text-sm mb-8">
            Skill Assessments Done With The Utmost Knowledge, Integrity, Trust,
            Respect And Security. Our Objective Is To Provide You With Accurate
            Insights Into The Skill Levels Of Your Current And Prospective
            Workforce.
          </p>
          <div className="flex justify-center">
            <Link
              href="/services?mode=signup"
              className="bg-[#f73e5d] text-white px-8 py-3 rounded-md font-medium hover:bg-opacity-90 transition-all"
            >
              Sign Up
            </Link>
          </div>
        </div>
        <div className="absolute right-0 top-0 h-full w-1/2 opacity-20 pointer-events-none">
          <Image
            src="/images/homepage/home_globe.gif"
            alt=""
            width={600}
            height={400}
            className="w-full h-auto"
          />
        </div>
      </section>

      {/* Features Section
          - Text now also appears on tap/keyboard focus (group-focus-within),
            so the animation works on mobile where there is no hover.
          - Cards use a fixed min-height instead of animating height, which
            was making the grid jump. */}
      <section className="w-full bg-white py-8">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-3 gap-6">
          {features.map((f) => (
            <div
              key={f.title}
              tabIndex={0}
              className="group bg-white hover:bg-[#00418d] focus-within:bg-[#00418d] focus:bg-[#00418d] outline-none transition-colors duration-500 p-6 rounded-lg shadow-lg flex flex-col items-center text-center min-h-[300px] cursor-pointer"
            >
              <Image
                src={f.icon}
                alt=""
                width={200}
                height={200}
                unoptimized
                className="w-auto h-auto max-h-32 object-contain mb-4 transition-transform duration-500 group-hover:scale-90 group-focus:scale-90"
              />
              <h3 className="text-[#272727] font-bold group-hover:text-white group-focus:text-white transition-colors duration-300">
                {f.title}
              </h3>
              <p className="mt-4 text-sm text-[#272727] group-hover:text-white group-focus:text-white text-center opacity-0 translate-y-3 group-hover:opacity-100 group-hover:translate-y-0 group-focus:opacity-100 group-focus:translate-y-0 transition-all duration-500">
                {f.text}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* About Section */}
      <section className="w-full bg-white py-8">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row gap-8 items-center">
            <div className="w-full md:w-1/2">
              <h2 className="text-3xl md:text-4xl font-bold text-[#00418d] mb-6">
                Who We Are ?
              </h2>
              <p className="text-[#272727] mb-6">
                We are your partner in skill assessment. Our expertise lies in
                assessing skill levels in people and quantifying them...
              </p>
              <p className="text-sm text-[#272727] mb-4">
                &quot;SkillKwiz has a single purpose and that is to create
                stakeholder value...&quot;
              </p>
              <p className="text-sm text-[#272727]">
                -Venugopal B A<br />
                CEO, SkillKwiz
              </p>
            </div>

            <div className="w-full md:w-1/2 flex justify-center gap-4">
              {[
                ["/images/aboutpage/about_who_we_are-0.png", "animate-float"],
                ["/images/aboutpage/about_who_we_are-1.png", "animate-float-delay-1"],
                ["/images/aboutpage/about_who_we_are-2.png", "animate-float-delay-2"],
              ].map(([src, anim]) => (
                <Image
                  key={src}
                  src={src}
                  alt="Team collaboration"
                  width={180}
                  height={360}
                  className={`rounded-lg w-1/3 max-w-[180px] h-auto ${anim}`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CEO Section */}
      <section className="w-full bg-white py-8">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row gap-8 items-start">
            <div className="w-full md:w-1/3">
              <div className="bg-[#f73e5d] p-4">
                <Image
                  src="/images/aboutpage/Venugopal.png"
                  alt="Venugopal B A, CEO of SkillKwiz"
                  width={300}
                  height={300}
                  className="w-full h-auto"
                />
              </div>
              <div className="bg-[#f73e5d] text-white text-center py-3 font-bold text-xl">
                CEO
              </div>
            </div>
            <div className="w-full md:w-2/3">
              <p className="text-[#272727] mb-6">
                Venugopal B A, a veteran leader in the IT industry with
                experience spanning 24 years in senior leadership roles, has
                chosen to take on the mantle of leading SkillKwiz. His
                understanding of one of the key challenges faced by the services
                sector gave birth to the vision that is SkillKwiz today.
              </p>
              <p className="text-[#272727]">
                With a rich background in the technology industry, he aims to
                establish SkillKwiz as an AI first and foremost company. He is
                poised to take SkillKwiz to its next level of growth by turning
                it into a company that is shaped entirely by the market it
                serves.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Video Section
          - preload="metadata" + "#t=0.5" makes the browser load and show a
            real frame of the video as the thumbnail (no placeholder poster).
          - playsInline so it plays inside the page on iPhone. */}
      <section className="w-full bg-white py-8">
        <div className="max-w-7xl mx-auto px-6">
          <video
            className="w-full h-auto rounded-lg bg-black"
            controls
            playsInline
            preload="metadata"
          >
            <source src="/images/aboutpage/about_video.mp4#t=0.5" type="video/mp4" />
            Your browser does not support the video tag.
          </video>
        </div>
      </section>
    </>
  );
}
