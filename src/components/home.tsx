import Navigation from './Navigation';
import Hero from './Hero';
import Skills from './Skills';
import Diplomas from './Diplomas';
import Projects from './Projects';
import About from './About';
import Contact from './Contact';

function Home() {
  return (
    <div className="w-full min-h-screen bg-[#0a0a0f]">
      <Navigation />
      <div id="home">
        <Hero />
      </div>
      <Skills />
      <Diplomas />
      <Projects />
      <About />
      <Contact />
    </div>
  );
}

export default Home;
