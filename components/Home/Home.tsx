import Hero from "./Hero/Hero";
import ParticlesHero from "./Hero/ParticleBackground";
import Projects from "./Projects/Projects";
import Resume from "./Resume/Resume";
import Services from "./Services/Services";
import Skills from "./Skills/Skills";

const Home = () => {
  return (
    <div className="overflow-hidden text-white relative">
      <ParticlesHero />
      <Hero />
      <Services />
      <Resume />
      <Projects />
      <Skills />
    </div>
  );
};

export default Home;
