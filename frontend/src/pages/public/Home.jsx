import Hero from "../../components/home/Hero";
import HomeHighlights from "../../components/home/HomeHighlights";
import AboutPreview from "../../components/home/AboutPreview";
import ServicesPreview from "../../components/home/ServicesPreview";
import FeaturedProjects from "../../components/home/FeaturedProjects";
import WhyChooseUs from "../../components/home/WhyChooseUs";
import ProjectProcess from "../../components/home/ProjectProcess";
import ServiceAreas from "../../components/home/ServiceAreas";
import FAQ from "../../components/home/FAQ";
import HomeCTA from "../../components/home/HomeCTA";

function Home() {
  return (
    <div className="home-page">
      <Hero />

      <HomeHighlights />

      <AboutPreview />

      <ServicesPreview />

      <FeaturedProjects />

      <WhyChooseUs />

      <ProjectProcess />

      <ServiceAreas />

      <FAQ />

      <HomeCTA />
    </div>
  );
}

export default Home;