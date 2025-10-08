import AboutUs from "@/components/AboutUs/AboutUs";
import Faq from "@/components/Faq/Faq";
import FeaturedProperties from "@/components/FeaturedProperties/FeaturedProperties";
import Footer from "@/components/Footer/Footer";
import Hero from "@/components/Hero/Hero";
import HowltWorks from "@/components/HowltWorks/HowltWorks";
import NavBar from "@/components/NavBar/NavBar";
import Services from "@/components/Services/Services";
import Testimonials from "@/components/Testimonials/Testimonials";


export default function Home() {
  return (
    <>
      <NavBar />
      <Hero />
      <HowltWorks />
      <FeaturedProperties />
      <Services />
      <AboutUs />
      <Testimonials />
      <Faq />
      <Footer />
    </>
  );
}
