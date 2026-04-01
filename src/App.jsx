import Nav        from './components/Nav.jsx';
import Hero       from './components/Hero.jsx';
import About      from './components/About.jsx';
import Skills     from './components/Skills.jsx';
import Experience from './components/Experience.jsx';
import Projects   from './components/Projects.jsx';
import Education  from './components/Education.jsx';
import Contact    from './components/Contact.jsx';

export default function App() {
  return (
    <div className="bg-bg text-white min-h-screen">
      <Nav />
      <Hero />
      <About />
      <Skills />
      <Experience />
      <Projects />
      <Education />
      <Contact />
      <footer className="border-t border-white/5 py-6 text-center">
        <p className="font-mono text-xs text-white/20 tracking-widest">
          © 2026 · SUBRAMANIAN MAYAKKARUPPAN
        </p>
      </footer>
    </div>
  );
}
