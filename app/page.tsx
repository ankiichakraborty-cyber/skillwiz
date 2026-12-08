import HeroCarousel from "@/components/hero-carousel";
import AuthenticateSkillsSection from "@/components/authenticate-skills-section";
import WhyChooseSection from "@/components/why-choose-section";
import TestimonialsSection from "@/components/testimonials-section";
import LoginSection from "@/components/login-section";

/*
  Home page now follows the reference layout exactly
  (https://skillkwizz-website.vercel.app/):
    4-slide banner → Authenticate Skills → Why Choose → Testimonials → Sign in

  Removed: the absolutely-positioned call-center image, the yellow tag and the
  second (letter) carousel – they caused the large gaps and duplicated the
  banner slides. components/letter-carousel.tsx is kept but no longer used.
*/
export default function HomePage() {
  return (
    <div className="min-h-screen bg-white">
      {/* pt = fixed header height, so the banner is not hidden under it */}
      <div className="pt-[72px] md:pt-[80px]">
        <HeroCarousel />
      </div>
      <AuthenticateSkillsSection />
      <WhyChooseSection />
      <TestimonialsSection />
      <LoginSection />
    </div>
  );
}
