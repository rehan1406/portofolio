import React, { useState, useEffect, useRef } from "react";

// === Komponen Ikon (SVG) ===
const Icons = {
  user: (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
      <circle cx="12" cy="7" r="4"></circle>
    </svg>
  ),
  rocket: (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.33-.04-3.1l-4.96-4.96c-.77-.77-2.26-.76-3.1-.04z"></path>
      <path d="m13.5 7.5 4.96 4.96c.77.77.76 2.26.04 3.1-1.26 1.5-5 2-5 2s.5-3.74 2-5c.84-.71 2.33-.7 3.1.04z"></path>
    </svg>
  ),
  mail: (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect width="20" height="16" x="2" y="4" rx="2"></rect>
      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"></path>
    </svg>
  ),
  github: (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path>
    </svg>
  ),
  linkedin: (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
      <rect width="4" height="12" x="2" y="9"></rect>
      <circle cx="4" cy="4" r="2"></circle>
    </svg>
  ),
};

// === Komponen Latar Belakang Bintang ===
const Starfield = () => {
  const [stars, setStars] = useState([]);
  useEffect(() => {
    const newStars = Array.from({ length: 200 }, () => ({
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 2 + 1,
      opacity: Math.random() * 0.5 + 0.2,
      animationDuration: `${Math.random() * 5 + 3}s`,
      animationDelay: `${Math.random() * 5}s`,
    }));
    setStars(newStars);
  }, []);
  return (
    <div className="starfield" aria-hidden="true">
      {stars.map((star, i) => (
        <div
          key={i}
          className="star"
          style={{
            left: `${star.x}%`,
            top: `${star.y}%`,
            width: `${star.size}px`,
            height: `${star.size}px`,
            opacity: star.opacity,
            animation: `twinkle ${star.animationDuration} infinite alternate ${star.animationDelay}`,
          }}
        />
      ))}
    </div>
  );
};

// === Komponen Header/Navigasi ===
const Header = ({ onNavClick }) => (
  <header className="fixed top-0 left-0 right-0 z-50 p-4 bg-black bg-opacity-30 backdrop-blur-md">
    <nav className="container mx-auto flex justify-between items-center">
      <div className="text-2xl font-bold text-cyan-300 tracking-widest font-orbitron">
        NAMA ANDA
      </div>
      <ul className="hidden md:flex items-center space-x-8 text-lg">
        <li>
          <button onClick={() => onNavClick("hero")} className="nav-link">
            Beranda
          </button>
        </li>
        <li>
          <button onClick={() => onNavClick("about")} className="nav-link">
            Tentang
          </button>
        </li>
        <li>
          <button onClick={() => onNavClick("projects")} className="nav-link">
            Proyek
          </button>
        </li>
        <li>
          <button onClick={() => onNavClick("contact")} className="nav-link">
            Kontak
          </button>
        </li>
      </ul>
    </nav>
  </header>
);

// === Komponen Efek Mengetik (Ditingkatkan dengan Loop) ===
const TypingEffect = ({
  text,
  typeSpeed = 100,
  deleteSpeed = 50,
  delayAfterTyping = 2000,
  className,
}) => {
  const [displayedText, setDisplayedText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [loopNum, setLoopNum] = useState(0);

  useEffect(() => {
    const handleTyping = () => {
      if (isDeleting) {
        setDisplayedText((current) => current.substring(0, current.length - 1));
      } else {
        setDisplayedText((current) => text.substring(0, current.length + 1));
      }
    };
    let ticker = setInterval(
      () => {
        handleTyping();
      },
      isDeleting ? deleteSpeed : typeSpeed
    );
    if (!isDeleting && displayedText === text) {
      clearInterval(ticker);
      setTimeout(() => setIsDeleting(true), delayAfterTyping);
    } else if (isDeleting && displayedText === "") {
      clearInterval(ticker);
      setIsDeleting(false);
      setLoopNum(loopNum + 1);
    }
    return () => clearInterval(ticker);
  }, [
    displayedText,
    isDeleting,
    text,
    typeSpeed,
    deleteSpeed,
    delayAfterTyping,
    loopNum,
  ]);

  return (
    <p className={className}>
      {displayedText}
      <span className="typing-cursor"></span>
    </p>
  );
};

// === Komponen Hero ===
const Hero = ({ onNavClick }) => (
  <section
    id="hero"
    className="min-h-screen flex items-center justify-center text-center text-white relative overflow-hidden"
  >
    <div className="z-10 p-4">
      <h1 className="text-5xl md:text-7xl font-bold mb-4 font-orbitron animate-glow hero-h1">
        Selamat Datang di Alam Semesta Saya
      </h1>
      <TypingEffect
        text="Saya [Nama Anda], seorang pengembang yang bersemangat."
        className="text-xl md:text-2xl mb-8 text-gray-300 max-w-3xl mx-auto h-24"
      />
      <button
        onClick={() => onNavClick("projects")}
        className="btn-primary hero-btn"
      >
        Jelajahi Proyek Saya {Icons.rocket}
      </button>
    </div>
    <div className="absolute bottom-10 w-full flex justify-center">
      <div className="animate-bounce text-white">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="32"
          height="32"
          fill="currentColor"
          viewBox="0 0 16 16"
        >
          <path
            fillRule="evenodd"
            d="M8 1a.5.5 0 0 1 .5.5v11.793l3.146-3.147a.5.5 0 0 1 .708.708l-4 4a.5.5 0 0 1-.708 0l-4-4a.5.5 0 0 1 .708-.708L7.5 13.293V1.5A.5.5 0 0 1 8 1z"
          />
        </svg>
      </div>
    </div>
  </section>
);

// === Komponen Tentang Saya ===
const About = () => {
  const skills = [
    { name: "React", level: 90 },
    { name: "JavaScript", level: 95 },
    { name: "Node.js", level: 85 },
    { name: "CSS & Tailwind", level: 92 },
    { name: "Bootstrap", level: 88 },
    { name: "Python", level: 80 },
  ];
  return (
    <section id="about" className="py-20 text-white">
      <div className="container mx-auto px-4">
        <h2 className="section-title animate-on-scroll fade-in">
          {Icons.user} Tentang Saya
        </h2>
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6 text-lg text-gray-300 leading-relaxed animate-on-scroll slide-in-left">
            <p>
              Halo! Saya Rechan Prihandika Esa Putra, seorang pengembang
              perangkat lunak dengan hasrat untuk membangun aplikasi web yang
              fungsional dan menarik secara visual. Perjalanan saya di dunia
              koding dimulai saat dengan ketertarikan pada bagaimana teknologi
              dapat memecahkan masalah nyata.
            </p>
            <p>
              Saya memiliki pengalaman dalam tumpukan teknologi modern dan
              selalu antusias untuk mempelajari hal-hal baru. Di luar koding,
              saya suka travelliing.
            </p>
          </div>
          <div className="animate-on-scroll slide-in-right">
            <h3 className="text-2xl font-bold mb-6 text-cyan-300 font-orbitron">
              Keahlian Utama
            </h3>
            <div className="space-y-4">
              {skills.map((skill) => (
                <div key={skill.name}>
                  <div className="flex justify-between mb-1">
                    <span className="font-semibold">{skill.name}</span>
                    <span>{skill.level}%</span>
                  </div>
                  <div className="w-full bg-gray-700 rounded-full h-2.5">
                    <div
                      className="bg-cyan-400 h-2.5 rounded-full"
                      style={{ width: `${skill.level}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

// === Komponen Proyek ===
const Projects = () => {
  const projectData = [
    {
      title: "Proyek Alpha",
      description:
        "Deskripsi singkat tentang Proyek Alpha. Ini adalah aplikasi web yang luar biasa yang melakukan X, Y, dan Z.",
      tech: ["React", "Node.js", "MongoDB"],
      link: "#",
      image: "https://placehold.co/600x400/0D1B2A/E0E1DD?text=Proyek+Alpha",
    },
    {
      title: "Proyek Beta",
      description:
        "Deskripsi singkat tentang Proyek Beta. Platform e-commerce dengan fitur canggih.",
      tech: ["Vue.js", "Firebase", "TailwindCSS"],
      link: "#",
      image: "https://placehold.co/600x400/415A77/E0E1DD?text=Proyek+Beta",
    },
    {
      title: "Proyek Gamma",
      description:
        "Deskripsi singkat tentang Proyek Gamma. Dasbor visualisasi data yang interaktif.",
      tech: ["D3.js", "Python", "Flask"],
      link: "#",
      image: "https://placehold.co/600x400/778DA9/E0E1DD?text=Proyek+Gamma",
    },
  ];
  return (
    <section id="projects" className="py-20">
      <div className="container mx-auto px-4">
        <h2 className="section-title animate-on-scroll fade-in">
          {Icons.rocket} Galaksi Proyek
        </h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projectData.map((project, index) => (
            <div
              key={index}
              className="project-card animate-on-scroll fade-in"
              style={{ transitionDelay: `${index * 150}ms` }}
            >
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-48 object-cover rounded-t-lg"
              />
              <div className="p-6">
                <h3 className="text-2xl font-bold mb-2 text-cyan-300 font-orbitron">
                  {project.title}
                </h3>
                <p className="text-gray-400 mb-4">{project.description}</p>
                <div className="mb-4">
                  {project.tech.map((t) => (
                    <span
                      key={t}
                      className="inline-block bg-gray-700 text-cyan-300 text-sm font-semibold mr-2 mb-2 px-2.5 py-0.5 rounded-full"
                    >
                      {t}
                    </span>
                  ))}
                </div>
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary"
                >
                  Lihat Proyek
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// === BARU: Komponen Kontak (Disederhanakan) ===
const Contact = () => {
  return (
    <section id="contact" className="py-20 text-white">
      <div className="container mx-auto px-4 text-center">
        <h2 className="section-title animate-on-scroll fade-in">
          {Icons.mail} Hubungi Saya
        </h2>
        <p
          className="text-center max-w-2xl mx-auto mb-12 text-lg text-gray-300 animate-on-scroll fade-in"
          style={{ transitionDelay: "200ms" }}
        >
          Tertarik untuk berkolaborasi atau punya pertanyaan? Saya akan senang
          mendengar dari Anda. Kirimkan saya email dan mari kita mulai
          percakapan.
        </p>
        <div
          className="animate-on-scroll fade-in"
          style={{ transitionDelay: "400ms" }}
        >
          <a href="mailto:emailanda@contoh.com" className="btn-primary text-xl">
            Kirim Email
          </a>
        </div>
      </div>
    </section>
  );
};

// === Komponen Footer ===
const Footer = () => (
  <footer className="bg-black bg-opacity-50 py-8 text-center text-gray-400">
    <div className="container mx-auto">
      <div className="flex justify-center space-x-6 mb-4">
        <a href="#" className="social-link">
          {Icons.github}
        </a>
        <a href="#" className="social-link">
          {Icons.linkedin}
        </a>
      </div>
      <p>
        &copy; {new Date().getFullYear()} [Nama Anda]. Dibuat dengan cinta di
        galaksi Bima Sakti.
      </p>
    </div>
  </footer>
);

// === Custom Hook untuk Animasi Scroll ===
const useScrollAnimation = () => {
  useEffect(() => {
    const elements = document.querySelectorAll(".animate-on-scroll");
    if (!("IntersectionObserver" in window)) {
      elements.forEach((el) => el.classList.add("is-visible"));
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );
    elements.forEach((element) => observer.observe(element));
    return () => elements.forEach((element) => observer.unobserve(element));
  }, []);
};

// === Komponen Aplikasi Utama ===
export default function App() {
  useScrollAnimation();
  const handleNavClick = (sectionId) => {
    const section = document.getElementById(sectionId);
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
  };
  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Orbitron:wght@400;700&family=Roboto:wght@300;400;700&display=swap');
        :root { --bg-color: #0d1117; --primary-color: #00f6ff; --secondary-color: #7d2ae8; --text-color: #c9d1d9; --card-bg: rgba(22, 27, 34, 0.7); --border-color: rgba(148, 163, 184, 0.2); }
        body { background-color: var(--bg-color); color: var(--text-color); font-family: 'Roboto', sans-serif; overflow-x: hidden; }
        .font-orbitron { font-family: 'Orbitron', sans-serif; }
        .starfield { position: fixed; top: 0; left: 0; width: 100%; height: 100%; z-index: -1; background: var(--bg-color); }
        .star { position: absolute; background-color: white; border-radius: 50%; box-shadow: 0 0 6px 1px var(--primary-color); }
        @keyframes twinkle { 0% { transform: scale(0.8); opacity: 0.5; } 100% { transform: scale(1.2); opacity: 1; } }
        @keyframes glow { 0%, 100% { text-shadow: 0 0 10px var(--primary-color), 0 0 20px var(--primary-color); } 50% { text-shadow: 0 0 20px var(--primary-color), 0 0 40px var(--primary-color); } }
        .animate-glow { animation: glow 3s ease-in-out infinite; }
        
        @keyframes blink { 50% { opacity: 0; } }
        .typing-cursor {
            display: inline-block;
            width: 3px;
            height: 1.5rem;
            background-color: var(--primary-color);
            margin-left: 8px;
            animation: blink 1s infinite;
            vertical-align: middle;
        }

        @keyframes fadeInOnLoad { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }
        .hero-h1 { animation: fadeInOnLoad 1s ease-out 0.2s forwards; opacity: 0; }
        .hero-btn { animation: fadeInOnLoad 1s ease-out 0.8s forwards; opacity: 0; }
        
        .animate-on-scroll { opacity: 0; transition: opacity 0.6s ease-out, transform 0.6s ease-out; }
        .animate-on-scroll.fade-in { transform: translateY(30px); }
        .animate-on-scroll.slide-in-left { transform: translateX(-40px); }
        .animate-on-scroll.slide-in-right { transform: translateX(40px); }
        .animate-on-scroll.is-visible { opacity: 1; transform: translate(0, 0); }

        .nav-link { position: relative; color: white; transition: color 0.3s; padding-bottom: 5px; }
        .nav-link::after { content: ''; position: absolute; bottom: 0; left: 0; width: 0; height: 2px; background-color: var(--primary-color); transition: width 0.3s ease-out; }
        .nav-link:hover { color: var(--primary-color); }
        .nav-link:hover::after { width: 100%; }
        .section-title { font-family: 'Orbitron', sans-serif; font-size: 2.5rem; text-align: center; margin-bottom: 4rem; color: white; display: flex; align-items: center; justify-content: center; gap: 1rem; text-transform: uppercase; letter-spacing: 2px; }
        .btn-primary { display: inline-flex; align-items: center; gap: 0.5rem; background: linear-gradient(45deg, var(--primary-color), var(--secondary-color)); color: black; padding: 12px 24px; border-radius: 8px; font-weight: bold; text-transform: uppercase; transition: all 0.3s ease; border: none; box-shadow: 0 0 15px rgba(0, 246, 255, 0.4); }
        .btn-primary:hover { transform: translateY(-3px) scale(1.05); box-shadow: 0 0 25px rgba(0, 246, 255, 0.7); }
        .btn-secondary { display: inline-block; background-color: transparent; color: var(--primary-color); padding: 10px 20px; border-radius: 8px; font-weight: bold; transition: all 0.3s ease; border: 2px solid var(--primary-color); }
        .btn-secondary:hover { background-color: var(--primary-color); color: var(--bg-color); }
        .project-card { background: var(--card-bg); border: 1px solid var(--border-color); border-radius: 12px; overflow: hidden; transition: transform 0.3s ease, box-shadow 0.3s ease; backdrop-filter: blur(10px); }
        .project-card:hover { transform: translateY(-10px); box-shadow: 0 10px 30px rgba(0, 0, 0, 0.4), 0 0 20px var(--primary-color); }
        .form-input { width: 100%; background-color: rgba(255, 255, 255, 0.05); border: 1px solid var(--border-color); color: white; padding: 12px; border-radius: 8px; transition: border-color 0.3s, box-shadow 0.3s; }
        .form-input:focus { outline: none; border-color: var(--primary-color); box-shadow: 0 0 10px var(--primary-color); }
        .social-link { color: var(--text-color); transition: color 0.3s, transform 0.3s; }
        .social-link:hover { color: var(--primary-color); transform: scale(1.2); }
      `}</style>
      <Starfield />
      <div className="relative z-10">
        <Header onNavClick={handleNavClick} />
        <main>
          <Hero onNavClick={handleNavClick} />
          <About />
          <Projects />
          <Contact />
        </main>
        <Footer />
      </div>
    </>
  );
}
