import React from "react";

const Hero: React.FC = () => {
  return (
    <section className="relative min-h-screen flex items-center pt-24 md:pt-20 px-6 overflow-hidden bg-slate-950">
      {/* Dynamic Background */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10">
        <div className="absolute top-1/4 left-1/4 w-[300px] md:w-[500px] h-[300px] md:h-[500px] bg-indigo-500/10 rounded-full blur-[80px] md:blur-[120px] animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-[300px] md:w-[500px] h-[300px] md:h-[500px] bg-purple-500/10 rounded-full blur-[80px] md:blur-[120px] animate-pulse delay-1000"></div>
      </div>

      <div className="max-w-7xl mx-auto w-full grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
        <div className="relative z-10 text-center lg:text-left">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-[10px] md:text-xs font-bold tracking-widest uppercase mb-6 mx-auto lg:mx-0">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-indigo-500"></span>
            </span>
            Fullstack Developer
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-black mb-6 leading-tight tracking-tight">
            I build <br className="hidden sm:block" />
            <span className="gradient-text">robust apps.</span>
          </h1>

          <p className="text-slate-400 text-lg md:text-2xl mb-10 max-w-xl mx-auto lg:mx-0 leading-relaxed font-light">
            I'm{" "}
            <span className="text-white font-medium underline decoration-indigo-500 underline-offset-4">
              Prince Shukla
            </span>
            , a Fullstack Engineer specializing in the MERN stack and
            TypeScript.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
            <a
              href="#projects"
              className="w-full sm:w-auto group px-8 py-4 bg-white text-slate-950 hover:bg-indigo-500 hover:text-white rounded-xl font-bold transition-all flex items-center justify-center gap-3"
            >
              Explore Projects
              <i className="fa-solid fa-chevron-right text-xs group-hover:translate-x-1 transition-transform"></i>
            </a>
            <a
              href="https://github.com/princzshukla"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto px-8 py-4 glass-card hover:bg-white/5 rounded-xl font-bold transition-all border border-slate-800 flex items-center justify-center gap-3"
            >
              <i className="fa-brands fa-github text-xl"></i>
              GitHub Account
            </a>
          </div>
        </div>

        <div className="hidden lg:block relative">
          <div className="glass-card rounded-2xl border border-slate-800 p-1 shadow-2xl relative overflow-hidden group">
            <div className="bg-slate-900 rounded-xl p-6 font-mono text-sm leading-relaxed overflow-hidden">
              <div className="flex gap-2 mb-4">
                <div className="w-3 h-3 rounded-full bg-red-500/50"></div>
                <div className="w-3 h-3 rounded-full bg-yellow-500/50"></div>
                <div className="w-3 h-3 rounded-full bg-green-500/50"></div>
              </div>
              <div className="space-y-1">
                <p className="text-indigo-400">
                  class <span className="text-yellow-400">Developer</span> {"{"}
                </p>
                <p className="pl-4 text-slate-400">constructor() {"{"}</p>
                <p className="pl-8 text-slate-300">
                  this.name ={" "}
                  <span className="text-emerald-400">'Prince Shukla'</span>;
                </p>
                <p className="pl-8 text-slate-300">
                  this.stack = [<span className="text-emerald-400">'MERN'</span>
                  , <span className="text-emerald-400">'TypeScript'</span>];
                </p>
                <p className="pl-8 text-slate-300">
                  this.mission ={" "}
                  <span className="text-emerald-400">'Scale Beautifully'</span>;
                </p>
                <p className="pl-4 text-slate-400">{"}"}</p>
                <p className="pl-4 text-slate-400">async build() {"{"}</p>
                <p className="pl-8 text-indigo-400">
                  await <span className="text-slate-300">this.innovate()</span>;
                </p>
                <p className="pl-4 text-slate-400">{"}"}</p>
                <p className="text-indigo-400">{"}"}</p>
              </div>
            </div>
            <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-indigo-500/20 rounded-full blur-3xl group-hover:bg-indigo-500/40 transition-colors"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
