import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import MobileBottomNav from "@/components/layout/MobileBottomNav";
import Hero from "@/components/sections/Hero";
import Partners from "@/components/sections/Partners";
import Features from "@/components/sections/Features";
import PopularCourses from "@/components/sections/PopularCourses";
import InstructorCta from "@/components/sections/InstructorCta";
import Testimonials from "@/components/sections/Testimonials";
import Faq from "@/components/sections/Faq";
import FinalCta from "@/components/sections/FinalCta";

export default function Home() {
  return (
    <>
      <Header />
      <main className="pb-24 md:pb-0">
        <Hero />
        <Partners />
        <Features />
        <PopularCourses />
        <InstructorCta />
        <Testimonials />
        <Faq />
        <FinalCta />
      </main>
      <Footer />
      <MobileBottomNav />
    </>
  );
}
