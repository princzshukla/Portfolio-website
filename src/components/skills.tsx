import React from 'react';
import { SKILLS } from '../constants.tsx';

const Skills: React.FC = () => {
  return (
    <section id="skills" className="py-24 px-6 bg-slate-900/50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Technical <span className="gradient-text">Skillset</span></h2>
          <div className="w-20 h-1 bg-indigo-600 mx-auto rounded-full"></div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6">
          {SKILLS.map((skill, index) => (
            <div 
              key={index} 
              className="glass-card p-6 rounded-2xl flex flex-col items-center justify-center hover:bg-slate-800 transition-all border border-transparent hover:border-slate-700"
            >
              <div className="w-14 h-14 rounded-xl bg-slate-800 flex items-center justify-center mb-4 text-indigo-400 text-2xl group-hover:scale-110 transition-transform">
                <i className={skill.icon}></i>
              </div>
              <h4 className="font-semibold">{skill.name}</h4>
              <span className="text-[10px] uppercase tracking-widest text-slate-500 mt-1">{skill.category}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
