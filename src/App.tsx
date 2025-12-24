import React from "react";
import Navbar from "./components/Navbar.tsx";
import Hero from "./components/hero.tsx";
import ProjectCard from "./components/projectcard.tsx";
import Skills from "./components/skills.tsx";
import Chatbot from "./components/chatbot.tsx";
import { PROJECTS } from "./constants.tsx";

const App: React.FC = () => {
  return (
    <div className="bg-slate-950 text-slate-100 min-h-screen">
      <Navbar />

      <main>
        <Hero />

        <section id="projects" className="py-24 px-6">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Projects</h2>
              <div className="w-20 h-1 bg-indigo-600 mx-auto rounded-full"></div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {PROJECTS.map((project) => (
                <ProjectCard key={project.id} project={project} />
              ))}
            </div>
          </div>
        </section>

        <Skills />
      </main>

      <Chatbot />
    </div>
  );
};

export default App;
