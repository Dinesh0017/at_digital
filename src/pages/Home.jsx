import Hero from "../components/Hero";
import Services from "../components/Services";
import FAQ from "../components/FAQ";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import image1 from "../assets/image 1.png";
import image2 from "../assets/image 2.png";

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <Services
        title="Web & Mobile App Development"
        image= {image2}
        description="Your web and mobile Apps are pieces of the puzzle to grow your business. We use frameworks which tailor content and engagement methods to respond to different intents shown by your potential customers who interact with your business online."
        />
        <Services
        
        title="Digital Strategy Consulting"
        image= {image1}
        imagePosition="right"
        description="Your digital strategy should complement the overall marketing strategy of the company. In online marketing, each component will never work in isolation and every business needs a different mix. We provide a clear concept and strategic overview to find the most efficient model for your business."
      />
      <FAQ />
      <Footer />
    </>
  );
}
