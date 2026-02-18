import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Github } from "lucide-react";

import projectEcommerce from "@/assets/project-ecommerce.jpg";
import projectSocial from "@/assets/project-social.jpg";
import projectTask from "@/assets/ecommerce.jpg";
import projectAi from "@/assets/project-ai.jpg";
import projectPortfolio from "@/assets/project-portfolio.jpg";
import projectWeather from "@/assets/charts.jpg";

interface Project {
  title: string;
  description: string;
  tech: string[];
  githubUrl: string;
  image: string;
}

const Projects = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const projects: Project[] = [
    {
      title: "CRM & Sales Pipeline Management",
      description:
        "Lead tracking system with sales stage management and full CRUD operations. Built to streamline business workflows and customer management.",
      tech: ["Next.js", "MongoDB Atlas", "Node.js", "Express"],
      githubUrl: "https://github.com/bruntha24/Greentiq_assessment",
      image: projectEcommerce,
    },
    {
      title: "Job Portal (MERN)",
      description:
        "Full-stack job portal with authentication, role-based access control, and separate admin and user dashboards.Enabled with CRUD and made for both user and admin.Enabled profile for both user and admin",
      tech: ["React Vite", "Node.js", "Express", "MongoDB","Cloudinary","Tailwind css","Shadcn UI"],
      githubUrl: "https://github.com/bruntha24/job_portal_2_amdox_internship",
      image: projectSocial,
    },
    {
      title: "Mini E-commerce (React vite,+Node js,Express js,MySQL)",
      description:
        "Product listing, cart flow, and backend integration using MySQL database with full CRUD and authentication.",
      tech: ["React Vite", "Node.js", "Express", "MySQL","Tailwind css","Shadcn UI"],
      githubUrl: "https://github.com/bruntha24/FUTURE_FS_02",
      image: projectTask,
    },
    {
      title: "Smart Resume Builder (MERN)",
      description:
        "Dynamic resume creation platform with customizable templates and PDF export functionality.",
      tech: ["React Vite", "Node.js", "MongoDB", "Express","Api keys"],
      githubUrl: "https://github.com/bruntha24/sales_management_isaii_tasks",
      image: projectAi,
    },
    {
      title: "Teacher–Student Book System (MERN)",
      description:
        "Role-based dashboards for teachers and students with academic data management and secure authentication.",
      tech: ["React Vite", "Node.js", "MongoDB", "Express"],
      githubUrl: "https://github.com/bruntha24/logiksutra_ai_book_review",
      image: projectPortfolio,
    },
    {
      title: "Data Visualization Dashboard",
      description:
        "Rendered and visualized 1000+ JSON records using bar charts and graphs with pagination (50 records per page).",
      tech: ["React Vite", "Chart.js", "Typescript","Node js","Express js","Mongodb"],
      githubUrl: "https://github.com/bruntha24/Dashboard_Charts",
      image: projectWeather,
    },
  ];

  return (
    <section id="projects" className="section-container" ref={ref}>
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
            Featured{" "}
            <span className="text-primary text-glow-primary">
              Projects
            </span>
          </motion.h2>

          <motion.div
            className="w-24 h-1 bg-gradient-to-r from-primary to-accent mx-auto"
            initial={{ width: 0 }}
            animate={isInView ? { width: 96 } : {}}
            transition={{ delay: 0.3, duration: 0.6 }}
          />
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.2 + index * 0.1 }}
              whileHover={{ scale: 1.05, rotateY: 5, rotateX: 2 }}
              className="h-full"
              style={{ perspective: 1000 }}
            >
              <div className="h-full bg-card border-2 border-card-border rounded-xl overflow-hidden hover:border-primary transition-all duration-300 group">
                
                {/* Image */}
                <div className="h-48 relative overflow-hidden">
                  <motion.img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover"
                    whileHover={{ scale: 1.1 }}
                    transition={{ duration: 0.3 }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent group-hover:from-black/40 transition-all duration-300" />
                </div>

                {/* Content */}
                <div className="p-6 space-y-4">
                  <h3 className="text-xl font-bold text-foreground group-hover:text-primary transition-colors">
                    {project.title}
                  </h3>

                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {project.description}
                  </p>

                  {/* Tech Stack */}
                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1 bg-background text-xs font-semibold rounded-full border border-card-border text-foreground"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Button */}
                  <div className="pt-4">
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full px-4 py-2 bg-primary text-primary-foreground rounded-lg font-semibold flex items-center justify-center gap-2 hover:bg-primary-glow transition-all duration-300 shadow-glow-primary"
                    >
                      <Github size={16} />
                      View on GitHub
                    </a>
                  </div>
                </div>

              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
};

export default Projects;
