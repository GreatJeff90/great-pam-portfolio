"use client";

import { useState, useEffect } from "react";

export default function Home() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const revealElements = document.querySelectorAll(".reveal");
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("active");
          }
        });
      },
      { threshold: 0.15 }
    );

    revealElements.forEach((element) => {
      revealObserver.observe(element);
    });

    return () => {
      revealObserver.disconnect();
    };
  }, []);

  return (
    <>
      {/* Navigation */}
      <nav className="w-full bg-white/90 backdrop-blur-md sticky top-0 z-50 border-b border-gray-100 shadow-sm">
        <div className="container mx-auto px-8 md:px-16 lg:px-24 xl:px-32 py-5 flex justify-between items-center">
          <div className="flex items-center space-x-2 font-bold text-2xl tracking-tight cursor-pointer">
            <i className="fas fa-code text-dark transform -rotate-12 transition-transform hover:scale-125 hover:text-lime"></i>
            <span>Great Pam</span>
          </div>

          <div className="hidden lg:flex items-center space-x-8 font-medium">
            <a href="#about" className="hover:text-lime transition-colors relative group">
              About Me
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-dark transition-all group-hover:w-full"></span>
            </a>
            <a href="#skills" className="hover:text-lime transition-colors relative group">
              Expertise
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-dark transition-all group-hover:w-full"></span>
            </a>
            <a href="#projects" className="hover:text-lime transition-colors relative group">
              Live Projects
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-dark transition-all group-hover:w-full"></span>
            </a>
            <a href="#experience" className="hover:text-lime transition-colors relative group">
              Experience
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-dark transition-all group-hover:w-full"></span>
            </a>
            <a href="#contact" className="px-5 py-3 border-2 border-dark rounded-xl hover:bg-dark hover:text-white transition-all duration-300 font-bold shadow-[2px_2px_0px_#191a23] hover:shadow-none hover:translate-y-[2px] hover:translate-x-[2px]">
              Hire Me
            </a>
          </div>

          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden text-2xl focus:outline-none hover:text-lime transition-colors"
            aria-label="Toggle Menu"
          >
            <i className={`fas ${isMobileMenuOpen ? "fa-times text-lime" : "fa-bars"}`}></i>
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="lg:hidden bg-white border-b-2 border-dark px-8 md:px-16 py-4 space-y-4 font-medium shadow-lg absolute w-full z-40">
            <a href="#about" onClick={() => setIsMobileMenuOpen(false)} className="block py-2 hover:pl-2 transition-all hover:text-lime">About Me</a>
            <a href="#skills" onClick={() => setIsMobileMenuOpen(false)} className="block py-2 hover:pl-2 transition-all hover:text-lime">Expertise</a>
            <a href="#projects" onClick={() => setIsMobileMenuOpen(false)} className="block py-2 hover:pl-2 transition-all hover:text-lime">Live Projects</a>
            <a href="#experience" onClick={() => setIsMobileMenuOpen(false)} className="block py-2 hover:pl-2 transition-all hover:text-lime">Experience</a>
            <a href="#contact" onClick={() => setIsMobileMenuOpen(false)} className="block text-center py-3 border-2 border-dark bg-lime rounded-xl font-bold mt-4">Hire Me</a>
          </div>
        )}
      </nav>

      {/* About Section */}
      <section id="about" className="container mx-auto px-8 md:px-16 lg:px-24 xl:px-32 py-12 md:py-20 lg:min-h-[80vh] flex items-center">
        <div className="grid lg:grid-cols-2 gap-12 items-center w-full">
          <div className="space-y-6 max-w-xl">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-dark text-white border-2 border-lime rounded-full text-sm font-bold shadow-[4px_4px_0px_#bfff00] transform transition hover:-translate-y-1">
              <i className="fas fa-fire text-lime animate-pulse"></i>
              <span>5+ Years Professional Experience</span>
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight">
              Building Scalable Web & Backend Architectures
            </h1>
            <p className="text-lg text-gray-700 leading-relaxed">
              I am an experienced Full-Stack Software Developer based in Port Harcourt, Nigeria, with a proven track record of designing, implementing, testing, and maintaining scalable software solutions. I demonstrate mastery in driving modern web and backend architectures utilizing JavaScript, TypeScript, and Python, and I am adept at bridging the gap between high-fidelity UI design and robust backend infrastructure.
            </p>
            <div className="flex gap-4 flex-wrap pt-4">
              <a href="#contact" className="inline-block px-7 py-4 bg-dark text-white rounded-xl font-medium hover:bg-lime hover:text-dark transition-all duration-300 shadow-[4px_4px_0px_#bfff00] hover:shadow-[6px_6px_0px_#bfff00] hover:-translate-y-1">
                <i className="fas fa-paper-plane mr-2"></i> Let&apos;s Collaborate
              </a>
              <a href="https://github.com/greatjeff90" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-7 py-4 bg-white border-2 border-dark text-dark rounded-xl font-medium hover:bg-light transition-all duration-300 shadow-[4px_4px_0px_#191a23] hover:-translate-y-1">
                <i className="fab fa-github text-xl"></i> GitHub
              </a>
            </div>
          </div>

          <div className="relative flex justify-center items-center py-10 lg:py-0">
            <div className="relative w-72 h-72 sm:w-80 sm:h-80 md:w-96 md:h-96 flex items-center justify-center">
              <div className="absolute inset-0 border-2 border-dashed border-gray-300 rounded-full animate-orbit-slow opacity-50"></div>
              <div className="absolute inset-6 border border-dotted border-gray-200 rounded-full animate-orbit-slow" style={{ animationDirection: "reverse" }}></div>
              
              <div className="absolute top-4 right-12 bg-white rounded-full border-2 border-dark shadow-[4px_4px_0px_#191a23] p-3 animate-bounce" style={{ animationDuration: "3s" }}>
                <i className="fab fa-react text-blue-500 text-3xl"></i>
              </div>
              <div className="absolute top-12 right-0 bg-lime rounded-full border-2 border-dark shadow-[4px_4px_0px_#191a23] p-3 animate-float" style={{ animationDelay: "1s" }}>
                <i className="fab fa-python text-dark text-3xl"></i>
              </div>
              <div className="absolute right-2 top-1/2 bg-white rounded-full border-2 border-dark shadow-[4px_4px_0px_#191a23] p-3 animate-float" style={{ animationDelay: "2s" }}>
                <i className="fab fa-node-js text-green-600 text-3xl"></i>
              </div>
              <div className="absolute bottom-12 right-8 bg-lime rounded-full border-2 border-dark shadow-[4px_4px_0px_#191a23] p-3 animate-pulse">
                <i className="fas fa-database text-gray-700 text-3xl"></i>
              </div>
              
              <div className="w-48 h-48 sm:w-56 sm:h-56 bg-white border-4 border-dark rounded-3xl p-6 flex flex-col justify-center items-center shadow-[8px_8px_0px_#191a23] animate-float relative z-10 group">
                <i className="fas fa-laptop-code text-6xl sm:text-7xl text-dark transform transition-transform group-hover:scale-110 duration-300 group-hover:text-lime"></i>
                <div className="w-16 h-4 bg-lime mt-6 rounded-full border border-dark"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Tech Stack Banner */}
      <section className="border-y-2 border-dark bg-lime py-6 overflow-hidden relative shadow-[0px_4px_0px_#191a23] z-10">
        <div className="container mx-auto px-8 md:px-16 lg:px-24 xl:px-32">
          <div className="flex flex-wrap justify-center items-center gap-10 md:gap-16 font-black uppercase text-dark">
            <span className="text-xl tracking-wider flex items-center gap-2 hover:scale-110 transition-transform"><i className="fab fa-react"></i> React</span>
            <span className="text-xl tracking-wider flex items-center gap-2 hover:scale-110 transition-transform"><i className="fas fa-bolt"></i> Next.js</span>
            <span className="text-xl tracking-wider flex items-center gap-2 hover:scale-110 transition-transform"><i className="fab fa-python"></i> Python</span>
            <span className="text-xl tracking-wider flex items-center gap-2 hover:scale-110 transition-transform"><i className="fas fa-file-code"></i> TypeScript</span>
            <span className="text-xl tracking-wider flex items-center gap-2 hover:scale-110 transition-transform"><i className="fab fa-node-js"></i> Node.js</span>
            <span className="text-xl tracking-wider flex items-center gap-2 hover:scale-110 transition-transform"><i className="fab fa-docker"></i> Docker</span>
          </div>
        </div>
      </section>

      {/* Skills & Expertise */}
      <section id="skills" className="container mx-auto px-8 md:px-16 lg:px-24 xl:px-32 py-24">
        <div className="flex flex-col lg:flex-row items-center gap-10 mb-16 reveal">
          <div className="lg:w-1/2 space-y-4">
            <h2 className="text-3xl font-bold bg-dark text-white px-6 py-2 rounded-xl border border-dark inline-block whitespace-nowrap shadow-[4px_4px_0px_#bfff00]">
              <i className="fas fa-layer-group mr-2 text-lime"></i> Skills & Expertise
            </h2>
            <p className="text-gray-600 max-w-xl font-medium text-lg leading-relaxed pt-4">
              Comprehensive technical stack covering modern frontend and backend development, robust databases, DevOps, and project leadership. I write clean, maintainable code designed to scale.
            </p>
          </div>
          <div className="lg:w-1/2 relative">
            <div className="absolute inset-0 bg-lime rounded-3xl transform translate-x-3 translate-y-3 border-2 border-dark"></div>
            <img src="https://images.unsplash.com/photo-1555066931-4365d14bab8c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" alt="Coding setup" className="relative z-10 rounded-3xl border-2 border-dark shadow-[4px_4px_0px_#191a23] w-full h-64 object-cover" />
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          <div className="neo-card bg-white p-8 rounded-3xl flex flex-col reveal group">
            <div className="flex items-center gap-4 mb-6">
              <div className="p-3 bg-lime rounded-xl border-2 border-dark group-hover:scale-110 transition-transform">
                <i className="fas fa-code text-2xl text-dark"></i>
              </div>
              <h3 className="text-xl font-bold">Programming Languages</h3>
            </div>
            <div className="flex flex-wrap gap-2">
              <span className="px-3 py-1 bg-gray-100 border border-gray-300 rounded-md text-sm font-semibold">JavaScript</span>
              <span className="px-3 py-1 bg-gray-100 border border-gray-300 rounded-md text-sm font-semibold">TypeScript</span>
              <span className="px-3 py-1 bg-gray-100 border border-gray-300 rounded-md text-sm font-semibold">Python</span>
              <span className="px-3 py-1 bg-gray-100 border border-gray-300 rounded-md text-sm font-semibold">PHP</span>
            </div>
          </div>

          <div className="neo-card bg-dark text-white p-8 rounded-3xl flex flex-col reveal group">
            <div className="flex items-center gap-4 mb-6">
              <div className="p-3 bg-white rounded-xl border-2 border-dark group-hover:scale-110 transition-transform">
                <i className="fas fa-desktop text-2xl text-dark"></i>
              </div>
              <h3 className="text-xl font-bold text-lime">Frontend Development</h3>
            </div>
            <div className="flex flex-wrap gap-2">
              <span className="px-3 py-1 bg-gray-800 border border-gray-600 rounded-md text-sm font-semibold">React</span>
              <span className="px-3 py-1 bg-gray-800 border border-gray-600 rounded-md text-sm font-semibold">Next.js</span>
              <span className="px-3 py-1 bg-gray-800 border border-gray-600 rounded-md text-sm font-semibold">Angular</span>
              <span className="px-3 py-1 bg-gray-800 border border-gray-600 rounded-md text-sm font-semibold">Tailwind CSS</span>
              <span className="px-3 py-1 bg-gray-800 border border-gray-600 rounded-md text-sm font-semibold">Chrome Dev Tools</span>
            </div>
          </div>

          <div className="neo-card bg-white p-8 rounded-3xl flex flex-col reveal group">
            <div className="flex items-center gap-4 mb-6">
              <div className="p-3 bg-lime rounded-xl border-2 border-dark group-hover:scale-110 transition-transform">
                <i className="fas fa-server text-2xl text-dark"></i>
              </div>
              <h3 className="text-xl font-bold">Backend & APIs</h3>
            </div>
            <div className="flex flex-wrap gap-2">
              <span className="px-3 py-1 bg-gray-100 border border-gray-300 rounded-md text-sm font-semibold">NestJS</span>
              <span className="px-3 py-1 bg-gray-100 border border-gray-300 rounded-md text-sm font-semibold">Express</span>
              <span className="px-3 py-1 bg-gray-100 border border-gray-300 rounded-md text-sm font-semibold">Fastify</span>
              <span className="px-3 py-1 bg-gray-100 border border-gray-300 rounded-md text-sm font-semibold">Django</span>
              <span className="px-3 py-1 bg-gray-100 border border-gray-300 rounded-md text-sm font-semibold">Flask</span>
              <span className="px-3 py-1 bg-gray-100 border border-gray-300 rounded-md text-sm font-semibold">Node.js</span>
              <span className="px-3 py-1 bg-gray-100 border border-gray-300 rounded-md text-sm font-semibold">RESTful APIs</span>
            </div>
          </div>

          <div className="neo-card bg-dark text-white p-8 rounded-3xl flex flex-col reveal group">
            <div className="flex items-center gap-4 mb-6">
              <div className="p-3 bg-white rounded-xl border-2 border-dark group-hover:scale-110 transition-transform">
                <i className="fas fa-database text-2xl text-dark"></i>
              </div>
              <h3 className="text-xl font-bold text-lime">Databases & Storage</h3>
            </div>
            <div className="flex flex-wrap gap-2">
              <span className="px-3 py-1 bg-gray-800 border border-gray-600 rounded-md text-sm font-semibold">PostgreSQL</span>
              <span className="px-3 py-1 bg-gray-800 border border-gray-600 rounded-md text-sm font-semibold">MySQL</span>
              <span className="px-3 py-1 bg-gray-800 border border-gray-600 rounded-md text-sm font-semibold">MongoDB</span>
            </div>
          </div>

          <div className="neo-card bg-white p-8 rounded-3xl flex flex-col reveal group">
            <div className="flex items-center gap-4 mb-6">
              <div className="p-3 bg-lime rounded-xl border-2 border-dark group-hover:scale-110 transition-transform">
                <i className="fas fa-tools text-2xl text-dark"></i>
              </div>
              <h3 className="text-xl font-bold">DevOps & Tools</h3>
            </div>
            <div className="flex flex-wrap gap-2">
              <span className="px-3 py-1 bg-gray-100 border border-gray-300 rounded-md text-sm font-semibold">Docker</span>
              <span className="px-3 py-1 bg-gray-100 border border-gray-300 rounded-md text-sm font-semibold">Kubernetes</span>
              <span className="px-3 py-1 bg-gray-100 border border-gray-300 rounded-md text-sm font-semibold">Git/GitHub</span>
              <span className="px-3 py-1 bg-gray-100 border border-gray-300 rounded-md text-sm font-semibold">CLI</span>
              <span className="px-3 py-1 bg-gray-100 border border-gray-300 rounded-md text-sm font-semibold">Trae</span>
              <span className="px-3 py-1 bg-gray-100 border border-gray-300 rounded-md text-sm font-semibold">Android Studio</span>
              <span className="px-3 py-1 bg-gray-100 border border-gray-300 rounded-md text-sm font-semibold">Figma</span>
            </div>
          </div>

          <div className="neo-card bg-dark text-white p-8 rounded-3xl flex flex-col reveal group">
            <div className="flex items-center gap-4 mb-6">
              <div className="p-3 bg-white rounded-xl border-2 border-dark group-hover:scale-110 transition-transform">
                <i className="fas fa-users-cog text-2xl text-dark"></i>
              </div>
              <h3 className="text-xl font-bold text-lime">Management & Collab.</h3>
            </div>
            <div className="flex flex-wrap gap-2">
              <span className="px-3 py-1 bg-gray-800 border border-gray-600 rounded-md text-sm font-semibold">Agile PM</span>
              <span className="px-3 py-1 bg-gray-800 border border-gray-600 rounded-md text-sm font-semibold">Asana / Trello</span>
              <span className="px-3 py-1 bg-gray-800 border border-gray-600 rounded-md text-sm font-semibold">Cross-functional</span>
              <span className="px-3 py-1 bg-gray-800 border border-gray-600 rounded-md text-sm font-semibold">Technical Writing</span>
              <span className="px-3 py-1 bg-gray-800 border border-gray-600 rounded-md text-sm font-semibold">Public Speaking</span>
              <span className="px-3 py-1 bg-gray-800 border border-gray-600 rounded-md text-sm font-semibold">Leadership & Mentorship</span>
            </div>
          </div>
        </div>
      </section>

      {/* Live Projects */}
      <section id="projects" className="container mx-auto px-8 md:px-16 lg:px-24 xl:px-32 py-20 border-t-2 border-dashed border-gray-200">
        <div className="flex flex-col md:flex-row items-start md:items-center gap-6 mb-16 reveal">
          <h2 className="text-3xl font-bold bg-lime px-6 py-2 rounded-xl border border-dark inline-block whitespace-nowrap shadow-[4px_4px_0px_#191a23]">
            <i className="fas fa-rocket mr-2"></i> Live Projects
          </h2>
          <p className="text-gray-600 max-w-xl font-medium">
            A selection of platforms, academies, and business solutions I&apos;ve architected and deployed to production.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[
            { href: "https://jummall.vercel.app/", img: "https://images.unsplash.com/photo-1661956602116-aa6865609028?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80", title: "Jummall", desc: "E-Marketplace & Shopping Platform", icon: "fas fa-shopping-cart", shadow: "shadow-[2px_2px_0px_#bfff00]", hoverBg: "group-hover:bg-lime" },
            { href: "https://kosdllp.com/", img: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80", title: "KOSD LLP", desc: "Corporate Business Portal", icon: "fas fa-briefcase", shadow: "shadow-[2px_2px_0px_#60a5fa]", hoverBg: "group-hover:bg-blue-400" },
            { href: "https://davrel.vercel.app/", img: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80", title: "Davrel", desc: "Modern Web Application", icon: "fas fa-laptop-code", shadow: "shadow-[2px_2px_0px_#c084fc]", hoverBg: "group-hover:bg-purple-400" },
            { href: "https://damscorp.vercel.app/", img: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80", title: "Damscorp", desc: "Enterprise Solutions Interface", icon: "far fa-building", shadow: "shadow-[2px_2px_0px_#34d399]", hoverBg: "group-hover:bg-emerald-400" },
            { href: "https://quizgen-phi.vercel.app/", img: "https://images.unsplash.com/photo-1606326608606-aa0b62935f2b?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80", title: "QuizGen", desc: "Automated Quiz Generation Tool", icon: "fas fa-brain", shadow: "shadow-[2px_2px_0px_#fb923c]", hoverBg: "group-hover:bg-orange-400" },
            { href: "https://vestasafe.vercel.app/", img: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80", title: "VestaSafe", desc: "Secure Financial/Data Application", icon: "fas fa-shield-alt", shadow: "shadow-[2px_2px_0px_#f87171]", hoverBg: "group-hover:bg-red-400" },
            { href: "https://domab.vercel.app/", img: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80", title: "Domab", desc: "Digital Service Application", icon: "fas fa-globe", shadow: "shadow-[2px_2px_0px_#2dd4bf]", hoverBg: "group-hover:bg-teal-400" },
            { href: "https://www.precioustotsacademy.com/", img: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80", title: "Precious Tots", desc: "Educational Academy Website", icon: "fas fa-graduation-cap", shadow: "shadow-[2px_2px_0px_#facc15]", hoverBg: "group-hover:bg-yellow-400" },
            { href: "https://akpautong-uruaokok.com", img: "https://images.unsplash.com/photo-1511632765486-a01980e01a18?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80", title: "Akpautong", desc: "Community Organization Portal", icon: "fas fa-users", shadow: "shadow-[2px_2px_0px_#f472b6]", hoverBg: "group-hover:bg-pink-400" },
          ].map((project, idx) => (
            <a key={idx} href={project.href} target="_blank" rel="noopener noreferrer" className="neo-card bg-white rounded-3xl reveal flex flex-col h-full group relative overflow-hidden p-0">
              <div className="h-48 w-full border-b-2 border-dark overflow-hidden bg-gray-100">
                <img src={project.img} alt={project.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              </div>
              <div className="p-6 flex flex-col flex-grow relative z-10">
                <div className="flex justify-between items-start mb-4">
                  <div className={`bg-dark text-white p-3 rounded-xl border-2 border-dark ${project.shadow} ${project.hoverBg} group-hover:text-dark transition-colors -mt-12 relative z-20`}>
                    <i className={`${project.icon} text-xl`}></i>
                  </div>
                  <i className="fas fa-external-link-alt text-dark opacity-40 group-hover:opacity-100 transition-opacity text-xl"></i>
                </div>
                <h3 className="text-2xl font-bold mb-2">{project.title}</h3>
                <p className="text-gray-600 font-medium mb-6 flex-grow">{project.desc}</p>
                <div className="font-bold text-dark inline-flex items-center gap-2 group-hover:text-lime-600 bg-gray-100 self-start px-4 py-2 rounded-lg border border-transparent group-hover:border-dark transition-all">
                  View Platform <i className="fas fa-arrow-right transform group-hover:translate-x-1 transition-transform"></i>
                </div>
              </div>
            </a>
          ))}
        </div>
      </section>

      {/* Experience */}
      <section id="experience" className="container mx-auto px-4 sm:px-8 md:px-16 lg:px-24 xl:px-32 py-16 border-t-2 border-dashed border-gray-200">
        <div className="flex flex-col lg:flex-row items-center gap-8 mb-12 reveal">
          <div className="lg:w-1/2 relative order-2 lg:order-1 w-full">
            <div className="absolute inset-0 bg-dark rounded-3xl transform -translate-x-2 translate-y-2 border-2 border-lime"></div>
            <img src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" alt="Team collaborating" className="relative z-10 rounded-3xl border-2 border-dark shadow-[4px_4px_0px_#bfff00] w-full h-48 lg:h-64 object-cover" />
          </div>
          <div className="lg:w-1/2 space-y-4 order-1 lg:order-2 text-center lg:text-left">
            <h2 className="text-2xl md:text-3xl font-bold bg-dark text-white px-6 py-2 rounded-xl border border-dark inline-block shadow-[4px_4px_0px_#bfff00]">
              <i className="fas fa-history mr-2 text-lime"></i> Professional Experience
            </h2>
            <p className="text-gray-600 font-medium text-base md:text-lg leading-relaxed">
              Over 5 years of experience delivering scalable software solutions. I thrive in leading technical teams from initial architecture to final deployment.
            </p>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 reveal relative">
          {[
            { date: "May 2026", role: "Frontend Developer", company: "Jummall E-Marketplace", dark: false },
            { date: "Mar 2026", role: "FullStack Developer", company: "CSwithFred, Port Harcourt", dark: false },
            { date: "Mar 2026", role: "Frontend Developer", company: "Damscorp", dark: false },
            { date: "Feb 2026", role: "Programming Tutor", company: "Best Choice Int'l Schools, Port Harcourt", dark: false },
            { date: "Feb 2026", role: "Full stack Dev", company: "Davrel Agro tech, Port Harcourt", dark: false },
            { date: "Jan 2026", role: "Software Lead", company: "Vendor Ventory, Port Harcourt", dark: true },
            { date: "Jan 2026", role: "Web Developer/IT Specialist", company: "ITAUCDN, Akwa Ibom State", dark: false },
            { date: "Dec 2025 - May 2026", role: "Manager/CTO", company: "Panglo Media (Formerly Fusion Media)", dark: true },
            { date: "Nov 2025 - Apr 2026", role: "Web Development Tutor", company: "IVC Tech School, Port Harcourt", dark: false },
            { date: "Oct 2025", role: "CoFounder/Head of Dev.", company: "KO Software_Delights LLP", dark: true },
            { date: "Jul 2025", role: "Tutor", company: "Decent IT Services, Port Harcourt", dark: false },
            { date: "Aug 2024 - Nov 2024", role: "Machine Learning Engineer", company: "Future Fit Hub, Abuja", dark: false },
            { date: "Mar 2024 - Oct 2024", role: "AI Prompt Engineer", company: "WorkWave Hub, Uyo, Akwa Ibom", dark: false },
            { date: "Mar 2023 - Mar 2024", role: "Full-Stack Web Developer", company: "Africinnovate, Eket, Akwa Ibom", dark: false },
            { date: "Nov 2021 - Jan 2023", role: "Web Developer", company: "KodeHauz Inc, Eket, Akwa Ibom", dark: false },
          ].map((exp, idx) => (
            <div key={idx} className={`neo-card p-6 rounded-2xl flex flex-col justify-start ${exp.dark ? "bg-dark text-white transform lg:-translate-y-2" : "bg-white text-dark"}`}>
              <span className={`inline-block text-xs font-bold tracking-wider px-3 py-1 rounded-full border border-dark self-start mb-3 ${exp.dark ? "bg-white text-dark" : "bg-lime text-dark"}`}>{exp.date}</span>
              <h4 className={`text-lg font-bold ${exp.dark ? "text-lime" : ""}`}>{exp.role}</h4>
              <p className={`font-medium text-sm ${exp.dark ? "text-gray-300" : "text-gray-600"}`}>{exp.company}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="container mx-auto px-8 md:px-16 lg:px-24 xl:px-32 py-10 mb-20 reveal">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="relative hidden lg:block reveal">
            <div className="absolute inset-0 bg-lime rounded-3xl transform -translate-x-4 translate-y-4 border-2 border-dark"></div>
            <img src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" alt="Contact me" className="relative z-10 rounded-3xl border-2 border-dark shadow-[4px_4px_0px_#191a23] w-full object-cover h-[450px]" />
          </div>
          
          <div className="space-y-10">
            <div>
              <h3 className="text-4xl font-bold mb-4 inline-flex items-center gap-3 relative z-10">
                <span>Let&apos;s Connect</span>
                <span className="bg-lime p-2 rounded-xl border-2 border-dark shadow-[2px_2px_0px_#191a23]">
                  <i className="fas fa-handshake text-dark animate-pulse"></i>
                </span>
              </h3>
              <p className="text-gray-600 text-lg font-medium">Ready to build something amazing? Reach out to me directly via your preferred channel below to discuss opportunities or collaborations.</p>
            </div>

            <div className="grid sm:grid-cols-2 gap-6">
              <a href="https://wa.link/xeeeva" target="_blank" rel="noopener noreferrer" className="neo-card bg-green-500 text-white rounded-3xl p-6 flex items-center gap-4 group hover:bg-green-600 transition-colors">
                <i className="fab fa-whatsapp text-4xl group-hover:scale-110 transition-transform duration-300"></i>
                <span className="text-lg font-bold">WhatsApp Me</span>
              </a>

              <a href="mailto:greatjeff90@gmail.com" className="neo-card bg-dark text-white rounded-3xl p-6 flex items-center gap-4 group hover:bg-gray-800 transition-colors">
                <i className="fas fa-envelope text-4xl text-lime group-hover:scale-110 transition-transform duration-300"></i>
                <span className="text-lg font-bold">Email Me</span>
              </a>

              <a href="https://x.com/greatjeff90" target="_blank" rel="noopener noreferrer" className="neo-card bg-black text-white rounded-3xl p-6 flex items-center gap-4 group hover:bg-gray-900 transition-colors sm:col-span-2">
                <i className="fab fa-twitter text-4xl group-hover:scale-110 transition-transform duration-300"></i>
                <span className="text-lg font-bold">Tweet at Me</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-dark text-white py-12 border-t-4 border-lime relative overflow-hidden">
        <div className="container mx-auto px-8 md:px-16 lg:px-24 xl:px-32 relative z-10">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="flex items-center space-x-2 font-bold text-2xl tracking-tight cursor-pointer hover:scale-105 transition-transform">
              <i className="fas fa-code text-lime"></i>
              <span>Great Pam</span>
            </div>
            <div className="flex flex-wrap justify-center gap-8 font-medium text-sm text-gray-400">
              <a href="https://github.com/greatjeff90" target="_blank" rel="noopener noreferrer" className="hover:text-lime transition-colors flex items-center gap-1"><i className="fab fa-github"></i> GitHub</a>
              <a href="https://greatpam.vercel.app" target="_blank" rel="noopener noreferrer" className="hover:text-lime transition-colors flex items-center gap-1"><i className="fas fa-globe"></i> Portfolio</a>
              <a href="https://x.com/greatjeff90" target="_blank" rel="noopener noreferrer" className="hover:text-lime transition-colors flex items-center gap-1"><i className="fab fa-twitter"></i> Twitter</a>
            </div>
            <div className="text-sm text-gray-500 text-center md:text-right font-medium">
              &copy; {new Date().getFullYear()} Great Pam. All rights reserved.
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}