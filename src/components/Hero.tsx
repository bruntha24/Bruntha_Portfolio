import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { TypeAnimation } from "react-type-animation";
import { Github, Linkedin, Download, Mail, Menu, X } from "lucide-react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, Sphere, MeshDistortMaterial } from "@react-three/drei";
import profileImage from "@/assets/profile.jpg";

const AnimatedSphere = () => (
  <Sphere args={[1, 100, 200]} scale={2.5}>
    <MeshDistortMaterial
      color="#FF0055"
      attach="material"
      distort={0.5}
      speed={2}
      roughness={0.2}
    />
  </Sphere>
);

const navItems = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "contact", label: "Contact" },
];

const Hero = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  // Scroll handler for updating active section
  useEffect(() => {
    const handleScroll = () => {
      const sections = navItems.map((item) =>
        document.getElementById(item.id)
      );
      const scrollPos = window.scrollY + window.innerHeight / 3;
      sections.forEach((section, idx) => {
        if (section) {
          const top = section.offsetTop;
          const bottom = top + section.offsetHeight;
          if (scrollPos >= top && scrollPos < bottom) {
            setActiveSection(navItems[idx].id);
          }
        }
      });
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id) => {
    const element = document.getElementById(id.replace("#", ""));
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setMenuOpen(false);
    }
  };

     const downloadResume = () => {
  const link = document.createElement("a");
  link.href = "/Bruntha_Resume.pdf";
  link.setAttribute("download", "Bruntha_Resume.pdf");
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  setMenuOpen(false);
};


  return (
    <section
      id="home"
      className="min-h-screen relative flex flex-col items-center justify-center overflow-hidden px-4 sm:px-6 md:px-12"
    >
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-background via-background to-card opacity-80"></div>
      <div className="absolute inset-0 opacity-30 pointer-events-none">
        <Canvas camera={{ position: [0, 0, 5] }}>
          <ambientLight intensity={0.5} />
          <directionalLight position={[10, 10, 5]} intensity={1} />
          <AnimatedSphere />
          <OrbitControls enableZoom={false} autoRotate autoRotateSpeed={0.5} />
        </Canvas>
      </div>

      {/* Sticky Navbar */}
      <header className="fixed top-0 left-0 right-0 z-50 flex justify-end items-center p-4 md:p-6 bg-card/80 backdrop-blur-md">
        {/* Desktop Nav */}
        <nav className="hidden md:flex gap-6">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => scrollToSection(`#${item.id}`)}
              className={`font-semibold text-lg transition ${
                activeSection === item.id ? "text-primary underline" : "text-foreground/70 hover:text-primary"
              }`}
            >
              {item.label}
            </button>
          ))}
          <button
            onClick={downloadResume}
            className="font-semibold text-lg text-foreground/70 hover:text-primary transition"
          >
            Resume
          </button>
        </nav>

        {/* Mobile Menu Toggle */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden text-primary focus:outline-none ml-4 z-50"
        >
          {menuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </header>

      {/* Mobile Menu Overlay */}
      {menuOpen && (
        <motion.div
          initial={{ y: -100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -100, opacity: 0 }}
          className="fixed top-0 left-0 w-full h-screen bg-card/95 backdrop-blur-lg flex flex-col justify-center items-center gap-8 z-40"
        >
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => scrollToSection(`#${item.id}`)}
              className={`text-xl font-semibold transition ${
                activeSection === item.id ? "text-primary" : "text-foreground/80 hover:text-primary"
              }`}
            >
              {item.label}
            </button>
          ))}
          <button
            onClick={downloadResume}
            className="text-xl font-semibold text-foreground/80 hover:text-primary transition"
          >
            Resume
          </button>
        </motion.div>
      )}

      {/* Hero Content */}
      <div className="section-container relative z-10 w-full mt-24 md:mt-0">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left Side */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="flex justify-center"
          >
            <div className="relative">
              {/* Glowing Ring */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                className="absolute inset-0 rounded-full border-4 border-primary opacity-20 scale-110"
                style={{ boxShadow: "var(--glow-primary)" }}
              />
              {/* Profile */}
              <div className="relative w-56 h-56 sm:w-64 sm:h-64 md:w-72 md:h-72 rounded-full overflow-hidden border-4 border-primary/30 bg-card shadow-glow-primary">
                <img src={profileImage} alt="Bruntha" className="w-full h-full object-cover" />
              </div>
              {/* Tech badges */}
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 3, repeat: Infinity }}
                className="absolute -top-4 -right-4 bg-primary text-primary-foreground px-4 py-2 rounded-full font-semibold shadow-glow-primary text-sm sm:text-base"
              >
                MERN
              </motion.div>
              <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 3, repeat: Infinity, delay: 1 }}
                className="absolute -bottom-4 -left-4 bg-accent text-accent-foreground px-4 py-2 rounded-full font-semibold shadow-glow-accent text-sm sm:text-base"
              >
                Full Stack
              </motion.div>
            </div>
          </motion.div>

          {/* Right Side */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="space-y-6 text-center md:text-left"
          >
            <motion.h1
              className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-tight"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              Hi, I'm <span className="text-primary text-glow-primary">Bruntha</span>
            </motion.h1>

            <div className="text-xl sm:text-2xl md:text-3xl font-semibold text-muted-foreground h-16 sm:h-20">
              <TypeAnimation
                sequence={[
                  "I'm a Full Stack Developer 💻", 2000,
                  "I'm a MERN Developer 🚀", 2000,
                  "I'm a Problem Solver ⚙️", 2000,
                  "I'm a Designer 🎨", 2000,
                ]}
                wrapper="span"
                speed={50}
                repeat={Infinity}
              />
            </div>

            <motion.p
              className="text-base sm:text-lg text-muted-foreground max-w-xl mx-auto md:mx-0"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
            >
              Passionate full-stack developer specializing in building exceptional digital experiences. I create robust, scalable web applications using the MERN stack and modern technologies.
            </motion.p>

            {/* Buttons */}
            <motion.div
              className="flex flex-wrap justify-center md:justify-start gap-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
            >
              <button onClick={downloadResume} className="btn-glow-primary flex items-center gap-2">
                <Download size={20} /> Resume
              </button>
              <button onClick={() => scrollToSection("#contact")} className="btn-glow-secondary flex items-center gap-2">
                <Mail size={20} /> Contact Me
              </button>
            </motion.div>

            {/* Socials */}
            <motion.div
              className="flex justify-center md:justify-start gap-4"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.7 }}
            >
              <motion.a
                whileHover={{ scale: 1.1, y: -5 }}
                href="https://github.com/bruntha24"
                target="_blank"
                rel="noopener noreferrer"
                className="w-12 h-12 rounded-full bg-card border-2 border-card-border flex items-center justify-center hover:border-primary transition-all duration-300 hover:shadow-glow-primary"
              >
                <Github size={24} className="text-foreground" />
              </motion.a>
              <motion.a
                whileHover={{ scale: 1.1, y: -5 }}
                href="https://linkedin.com/in/m-bruntha-5a3a57308"
                target="_blank"
                rel="noopener noreferrer"
                className="w-12 h-12 rounded-full bg-card border-2 border-card-border flex items-center justify-center hover:border-accent transition-all duration-300 hover:shadow-glow-accent"
              >
                <Linkedin size={24} className="text-foreground" />
              </motion.a>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
