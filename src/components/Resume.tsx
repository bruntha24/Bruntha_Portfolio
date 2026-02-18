import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Download, FileText } from "lucide-react";

const Resume = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="resume" className="section-container bg-background-secondary" ref={ref}>
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6 }}
      >
        <div className="text-center mb-16 px-4 sm:px-6">
          <motion.h2
            className="text-4xl md:text-5xl font-bold mb-4 break-words"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
          >
            My <span className="text-primary text-glow-primary">Resume</span>
          </motion.h2>
          <motion.div
            className="w-24 sm:w-32 h-1 bg-gradient-to-r from-primary to-accent mx-auto rounded-full"
            initial={{ width: 0 }}
            animate={isInView ? { width: 96 } : {}}
            transition={{ delay: 0.3, duration: 0.6 }}
          ></motion.div>
        </div>

        <div className="max-w-3xl mx-auto px-2 sm:px-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ delay: 0.4 }}
            className="relative"
          >
            {/* Glowing background effect */}
            <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-accent/20 rounded-3xl blur-3xl pointer-events-none"></div>

            {/* Resume Card */}
            <div className="relative bg-card border-2 border-card-border rounded-3xl p-6 sm:p-10 md:p-12 space-y-8">
              {/* Icon */}
              <motion.div
                animate={{ rotate: [0, 10, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="mx-auto w-24 h-24 sm:w-28 sm:h-28 md:w-32 md:h-32 bg-gradient-to-br from-primary to-accent rounded-2xl flex items-center justify-center shadow-glow-primary"
              >
                <FileText size={48} className="sm:text-white" />
              </motion.div>

              {/* Content */}
              <div className="text-center space-y-4 px-2 sm:px-4">
                <h3 className="text-xl sm:text-2xl font-bold text-foreground break-words">
                  Download My Professional Resume
                </h3>
                <p className="text-muted-foreground max-w-full sm:max-w-md mx-auto text-sm sm:text-base leading-relaxed break-words">
                  Get a comprehensive overview of my education, experience, skills, and achievements
                  in a professionally formatted PDF document.
                </p>
              </div>

              {/* Download Button */}
              <div className="flex justify-center">
                <motion.a
                  href="/Bruntha_Resume.pdf"
                  download
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="btn-glow-primary flex items-center gap-3 text-base sm:text-lg px-4 py-2 sm:px-6 sm:py-3"
                >
                  <Download size={20} />
                  Download Resume
                </motion.a>
              </div>

              {/* Resume Preview Placeholder */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.6 }}
                className="border-2 border-card-border rounded-xl overflow-hidden bg-background"
              >
                <div className="aspect-[8.5/11] flex items-center justify-center bg-gradient-to-br from-card to-background p-4 sm:p-6">
                  <div className="text-center space-y-2 sm:space-y-4">
                    <FileText size={48} className="text-muted-foreground mx-auto opacity-50" />
                    <p className="text-muted-foreground text-sm sm:text-base break-words">
                      Resume Preview
                    </p>
                    <p className="text-xs sm:text-sm text-muted-foreground/60 break-words">
                      Click the download button above to view the full resume
                    </p>
                  </div>
                </div>
              </motion.div>

              {/* Stats */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4">
                <div className="text-center border-animated p-3 sm:p-4 rounded-lg">
                  <div className="text-2xl sm:text-3xl font-bold text-primary">1+</div>
                  <div className="text-sm sm:text-base text-muted-foreground mt-1">Years Experience</div>
                </div>
                <div className="text-center border-animated p-3 sm:p-4 rounded-lg">
                  <div className="text-2xl sm:text-3xl font-bold text-accent">8+</div>
                  <div className="text-sm sm:text-base text-muted-foreground mt-1">Projects Completed</div>
                </div>
                <div className="text-center border-animated p-3 sm:p-4 rounded-lg">
                  <div className="text-2xl sm:text-3xl font-bold text-primary">20+</div>
                  <div className="text-sm sm:text-base text-muted-foreground mt-1">Happy Clients</div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
};

export default Resume;
