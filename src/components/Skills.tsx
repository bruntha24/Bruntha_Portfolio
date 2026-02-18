import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

interface Skill {
  name: string;
  level: number;
  color: string;
}

const Skills = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const primarySkills: Skill[] = [
    { name: "React Vite", level: 95, color: "from-primary to-primary-glow" },
    { name: "Node.js", level: 95, color: "from-accent to-accent-glow" },
    { name: "MongoDB", level: 95, color: "from-primary to-accent" },
    { name: "Express.js", level: 95, color: "from-accent to-primary" },
    { name: "TanStack Query", level: 95, color: "from-accent to-primary-glow" },
    { name: "React", level: 95, color: "from-accent to-primary-glow" },
    { name: "Next js", level: 95, color: "from-accent to-primary-glow" },
  ];

   const additionalSkills = [
  "HTML5",
  "CSS3",
  "JavaScript",
  "MongoDB",
  "MySQL",
  "PHP",
  "TypeScript",
  "Tailwind CSS",
  "Git & GitHub",
  "REST APIs",
  "Redux",
  "Next.js",
  "PostgreSQL",
  "React Vite"
];

  return (
    <section id="skills" className="section-container bg-background-secondary" ref={ref}>
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6 }}
      >
        <div className="text-center mb-16">
          <motion.h2
            className="text-4xl md:text-5xl font-bold mb-4"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
          >
            My <span className="text-primary text-glow-primary">Skills</span>
          </motion.h2>
          <motion.div
            className="w-24 h-1 bg-gradient-to-r from-primary to-accent mx-auto"
            initial={{ width: 0 }}
            animate={isInView ? { width: 96 } : {}}
            transition={{ delay: 0.3, duration: 0.6 }}
          ></motion.div>
        </div>

        <div className="max-w-4xl mx-auto space-y-12">
          {/* Primary Skills - Progress Bars */}
          <div className="space-y-8">
            <h3 className="text-2xl font-bold text-center mb-8">Core Technologies</h3>
            {primarySkills.map((skill, index) => (
              <motion.div
                key={skill.name}
                initial={{ opacity: 0, x: -50 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: 0.2 + index * 0.1 }}
              >
                <div className="flex justify-between mb-2">
                  <span className="text-lg font-semibold text-foreground">{skill.name}</span>
                  <span className="text-primary font-bold">{skill.level}%</span>
                </div>
                <div className="h-4 bg-card rounded-full overflow-hidden border border-card-border">
                  <motion.div
                    className={`h-full bg-gradient-to-r ${skill.color} relative overflow-hidden`}
                    initial={{ width: 0 }}
                    animate={isInView ? { width: `${skill.level}%` } : {}}
                    transition={{ delay: 0.5 + index * 0.1, duration: 1, ease: "easeOut" }}
                  >
                    {/* Animated shine effect */}
                    <motion.div
                      className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent"
                      animate={{ x: ["-100%", "200%"] }}
                      transition={{ duration: 2, repeat: Infinity, delay: 1 + index * 0.2 }}
                    ></motion.div>
                  </motion.div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Additional Skills - Tags */}
          <div className="space-y-6">
            <h3 className="text-2xl font-bold text-center">Additional Skills</h3>
            <motion.div
              className="flex flex-wrap gap-3 justify-center"
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.8 }}
            >
              {additionalSkills.map((skill, index) => (
                <motion.div
                  key={skill}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={isInView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ delay: 0.9 + index * 0.05 }}
                  whileHover={{ scale: 1.1, y: -5 }}
                  className="px-6 py-3 bg-card border-2 border-card-border rounded-full font-semibold text-foreground hover:border-primary hover:shadow-glow-primary transition-all duration-300 cursor-default"
                >
                  {skill}
                </motion.div>
              ))}
            </motion.div>
          </div>

          {/* Floating Tech Icons Animation */}
          <motion.div
            className="relative h-32 mt-12"
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ delay: 1.2 }}
          >
            <motion.div
              animate={{ y: [0, -20, 0], rotate: [0, 360] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              className="absolute left-1/4 top-0 w-16 h-16 bg-primary/20 rounded-lg flex items-center justify-center text-primary font-bold shadow-glow-primary"
            >
              M
            </motion.div>
            <motion.div
              animate={{ y: [0, 20, 0], rotate: [360, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
              className="absolute left-1/2 top-0 w-16 h-16 bg-accent/20 rounded-lg flex items-center justify-center text-accent font-bold shadow-glow-accent"
            >
              E
            </motion.div>
            <motion.div
              animate={{ y: [0, -15, 0], rotate: [0, -360] }}
              transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 1 }}
              className="absolute right-1/4 top-0 w-16 h-16 bg-primary/20 rounded-lg flex items-center justify-center text-primary font-bold shadow-glow-primary"
            >
              R
            </motion.div>
            <motion.div
              animate={{ y: [0, 25, 0], rotate: [360, 0] }}
              transition={{ duration: 8, repeat: Infinity, ease: "easeInOut", delay: 1.5 }}
              className="absolute right-1/3 top-8 w-16 h-16 bg-accent/20 rounded-lg flex items-center justify-center text-accent font-bold shadow-glow-accent"
            >
              N
            </motion.div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
};

export default Skills;
