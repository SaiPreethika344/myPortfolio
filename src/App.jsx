import React from "react";
import Navbar from "./components/Navbar";
import About from "./components/About";
import Projects from "./components/Projects";
import Skills from "./components/Skills";
import Achievements from "./components/Achievements";
import Contact from "./components/Contact";

function App() {
  return (
    <>
      <Navbar />
      <About />
      <Projects />
      <section className="flex flex-col md:flex-row gap-8 max-w-5xl mx-auto my-8 px-4">
        <Skills />
        <Achievements />
      </section>
      <Contact />
      <footer className="text-gray-300 text-center mt-12 pb-6">
        <p className="text-lg font-semibold">Thanks for visiting</p>
      </footer>
    </>
  );
}
export default App;
