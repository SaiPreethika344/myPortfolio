import React from "react";

export default function AboutSection() {
  return (
    <section
      id="about"
      className="max-w-5xl mx-auto flex flex-col md:flex-row items-center gap-10 p-6 mt-12 bg-gray-800 rounded-lg hover:shadow-lg hover:shadow-blue-500 duration-300"
    >
      {/* Hero section */}
      <div className="flex flex-col items-center md:w-1/4 group cursor-pointer">
        <img
          src="/portfolio picture.jpg"
          alt="Preethika Nellutla"
          className="w-45 h-45 rounded-full object-cover shadow-lg duration-300 transition-opacity group-hover:opacity-30"/>
        <h1 className="text-2xl font-bold mt-6 text-blue-400 text-center transition-all duration-500 group-hover:-translate-y-26">
          Preethika Nellutla</h1>
        <p className="text-gray-300 mt-2 text-lg text-center transition-all duration-500 group-hover:-translate-y-16">
          3rd Year B.Tech Student<br />Saveetha University, Tamil Nadu
        </p>
      </div>

      {/* About section */}
      <div className="md:w-3/4">
        <h2 className="text-3xl font-bold mb-4 text-blue-400">About Me</h2>
        <p className="mb-4 leading-relaxed text-gray-300">I am a motivated B.Tech Computer Science (AI) student passionate about web development, artificial intelligence, and technology innovation. My academic and project experience is complemented by coding skills mostly frontend and a dedication to learning new technologies.</p>
        <p className="leading-relaxed text-gray-300"> I have good communication skills and enjoy working collaboratively on diverse teams. My interests include software development,participating in academic competitions, and building elegant solutions for real-world problems.</p>
      </div>
    </section>
  );
}
