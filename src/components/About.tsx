import { motion, useInView } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import { MapPin, Mail, Phone, Calendar, Heart, GraduationCap } from "lucide-react";

const terminalCommands = [
  "npm install",
  "git commit -m 'initial commit'",
  "node server.js",
  "npm run dev",
  "echo 'Deployment successful!'",
];

const About = () => {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const [history, setHistory] = useState<string[]>([]);
  const [currentText, setCurrentText] = useState("");
  const [cmdIndex, setCmdIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);

  // Typing effect for terminal
  useEffect(() => {
    if (!isInView) return;

    const typingInterval = setInterval(() => {
      if (charIndex < terminalCommands[cmdIndex].length) {
        setCurrentText((prev) => prev + terminalCommands[cmdIndex][charIndex]);
        setCharIndex((prev) => prev + 1);
      } else {
        clearInterval(typingInterval);
        setTimeout(() => {
          setHistory((prev) => [...prev, terminalCommands[cmdIndex]]);
          setCurrentText("");
          setCharIndex(0);
          setCmdIndex((prev) => (prev + 1) % terminalCommands.length);
        }, 800);
      }
    }, 90);

    return () => clearInterval(typingInterval);
  }, [charIndex, cmdIndex, isInView]);

  const infoItems = [
    { icon: Calendar, label: "Birthday", value: "Aug 24, 2004" },
    { icon: MapPin, label: "City", value: "Thoothukudi, Tamil Nadu" },
    { icon: Mail, label: "Email", value: "mbruntha43@gmail.com" },
    { icon: Phone, label: "Phone", value: "9789251090" },
    { label: "Age", value: "21" },
    { icon: Heart, label: "Interests", value: "Coding, Design, Gaming" },
  ];

  const educationItems = [
    {
      icon: GraduationCap,
      degree: "B.E. - Computer Science and Engineering",
      school: "CGPA: 8.08 ",
    },
    {
      icon: GraduationCap,
      degree: "Higher Secondary (12th)",
      school: "Shunmuga Sundara Nadar Higher Secondary School",
    },
    {
      icon: GraduationCap,
      degree: "Matriculation (10th)",
      school: "Annammal Matric School",
    },
  ];

  return (
    <section id="about" ref={ref} className="section-container py-12 md:py-16">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6 }}
        className="max-w-6xl mx-auto px-4"
      >
        {/* Section Title */}
        <div className="text-center mb-12">
          <motion.h2
            className="text-4xl md:text-5xl font-bold mb-3"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
          >
            About <span className="text-primary text-glow-primary">Me</span>
          </motion.h2>
          <motion.div
            className="w-20 h-1 bg-gradient-to-r from-primary to-accent mx-auto rounded-full"
            initial={{ width: 0 }}
            animate={isInView ? { width: 80 } : {}}
            transition={{ delay: 0.3, duration: 0.6 }}
          />
        </div>

        <div className="grid md:grid-cols-2 gap-10 items-center"> {/* Center items vertically */}
          {/* Left - Terminal */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.2 }}
            whileHover={{
              scale: 1.03,
              rotateY: -4,
              transition: { type: "spring", stiffness: 150 },
            }}
            className="w-full flex justify-center"
          >
            <div className="w-full md:max-w-md h-80 md:h-96 rounded-xl border border-card-border bg-black/90 shadow-2xl p-4 font-mono text-sm text-green-400 overflow-auto flex flex-col justify-center">
              <div className="flex flex-col justify-center items-start space-y-1">
                {history.slice(-6).map((line, idx) => (
                  <span key={idx} className="text-green-400 break-words">
                    user@portfolio:~$ {line}
                  </span>
                ))}
                <span className="inline-block break-words">
                  user@portfolio:~$ {currentText}
                  <span className="blinking-cursor">|</span>
                </span>
              </div>
            </div>
          </motion.div>

          {/* Right - Info + Education */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.4 }}
            className="space-y-5"
          >
            <h3 className="text-2xl md:text-3xl font-bold">
              I'm a <span className="text-primary">Full Stack Developer</span>
            </h3>

            <p className="text-muted-foreground leading-relaxed text-sm md:text-base">
              Passionate about creating visually appealing and high-performance
              web experiences using the MERN stack. I love transforming ideas
              into interactive, user-friendly products.
            </p>

            <p className="text-muted-foreground leading-relaxed text-sm md:text-base">
              With hands-on experience in full-stack development, I handle
              everything from frontend UI to backend logic and database design,
              ensuring smooth, scalable web applications.
            </p>

            {/* Info Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              {infoItems.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.5 + index * 0.1 }}
                  className="border border-muted p-3 rounded-lg hover:shadow-md hover:border-primary/60 transition-all break-words"
                >
                  <div className="flex items-center gap-2 mb-1">
                    {item.icon && <item.icon size={16} className="text-primary" />}
                    <span className="text-muted-foreground text-sm font-medium">{item.label}:</span>
                  </div>
                  <p className="text-foreground text-sm font-semibold">{item.value}</p>
                </motion.div>
              ))}
            </div>

            {/* Education */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 1 }}
              className="pt-4"
            >
              <h4 className="text-lg md:text-xl font-bold mb-3 text-primary flex items-center gap-2">
                <GraduationCap size={20} className="text-primary" />
                Education
              </h4>
              <div className="space-y-3">
                {educationItems.map((edu, index) => (
                  <motion.div
                    key={index}
                    whileHover={{ scale: 1.02, x: 3 }}
                    transition={{ type: "spring", stiffness: 120 }}
                    className="border border-muted p-3 rounded-lg hover:border-primary/60 transition-all break-words"
                  >
                    <div className="flex items-center gap-2 mb-1">
                      <edu.icon size={16} className="text-primary" />
                      <span className="text-foreground font-semibold text-sm">{edu.degree}</span>
                    </div>
                    <p className="text-muted-foreground text-sm">{edu.school}</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </motion.div>
        </div>
      </motion.div>

      {/* Cursor Animation */}
      <style>{`
        .blinking-cursor {
          display: inline-block;
          width: 1ch;
          animation: blink 1s infinite;
        }
        @keyframes blink {
          0%, 50%, 100% { opacity: 1; }
          25%, 75% { opacity: 0; }
        }
      `}</style>
    </section>
  );
};

export default About;


