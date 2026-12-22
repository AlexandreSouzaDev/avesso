import Footer from './components/Footer/Footer.jsx';
import Header from './components/Header/Header.jsx';
import Comparison from './sections/Comparison/Comparison.jsx';
import Contact from './sections/Contact/Contact.jsx';
import Faq from './sections/Faq/Faq.jsx';
import Hero from './sections/Hero/Hero.jsx';
import Process from './sections/Process/Process.jsx';
import Projects from './sections/Projects/Projects.jsx';
import TwoSides from './sections/TwoSides/TwoSides.jsx';

export default function App() {
  return (
    <>
      <a className="pular-conteudo" href="#conteudo">
        Pular para o conteúdo
      </a>
      <Header />
      <main id="conteudo">
        <Hero />
        <TwoSides />
        <Comparison />
        <Projects />
        <Process />
        <Faq />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
