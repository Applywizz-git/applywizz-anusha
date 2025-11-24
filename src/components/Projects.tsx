import { motion, AnimatePresence } from "framer-motion";
import { projects } from "@/data/portfolioData";
import { useInView } from "react-intersection-observer";
import { Rocket, CheckCircle2 } from "lucide-react";
import { useState } from "react";
import healthcareImg from "@/assets/project-healthcare.jpg";
import fintechImg from "@/assets/project-fintech.jpg";

const projectImages = [healthcareImg, fintechImg];

export const Projects = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <section id="projects" className="py-20">
      <div className="container mx-auto px-4">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-12 text-gradient">
            Featured Projects
          </h2>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
            {projects.map((project, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: index * 0.2, duration: 0.6 }}
                whileHover={{ 
                  scale: 1.03,
                  rotateY: 5,
                  transition: { duration: 0.3 }
                }}
                onHoverStart={() => setHoveredIndex(index)}
                onHoverEnd={() => setHoveredIndex(null)}
                className="gradient-border hover:glow-effect transition-all duration-500 group perspective-1000"
              >
                <div className="relative overflow-hidden rounded-lg">
                  {/* Project Image with Animation */}
                  <div className="relative h-64 overflow-hidden">
                    <AnimatePresence mode="wait">
                      <motion.img
                        key={hoveredIndex === index ? 'in' : 'out'}
                        src={projectImages[index]}
                        alt={project.title}
                        className="w-full h-full object-cover"
                        initial={{ 
                          opacity: 0, 
                          scale: 1.2,
                          filter: "blur(10px)"
                        }}
                        animate={{ 
                          opacity: hoveredIndex === index ? 1 : 0.7,
                          scale: hoveredIndex === index ? 1.1 : 1,
                          filter: hoveredIndex === index ? "blur(0px)" : "blur(0px)"
                        }}
                        exit={{ 
                          opacity: 0,
                          scale: 0.9,
                          filter: "blur(10px)"
                        }}
                        transition={{ duration: 0.5 }}
                      />
                    </AnimatePresence>
                    
                    {/* Gradient Overlay */}
                    {/* <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent" /> */}
                    
                    {/* Icon Badge */}
                    {/* <motion.div
                      initial={{ scale: 0, rotate: -180 }}
                      animate={inView ? { scale: 1, rotate: 0 } : {}}
                      transition={{ delay: index * 0.2 + 0.4, duration: 0.5 }}
                      className="absolute top-4 right-4 p-3 rounded-full bg-primary/90 backdrop-blur-sm"
                    > */}
                      {/* <Rocket className="w-6 h-6 text-primary-foreground" /> */}
                    {/* </motion.div> */}
                  </div>

                  {/* Content */}
                  <div className="p-6">
                    <motion.h3 
                      className="text-2xl font-bold mb-4"
                      animate={hoveredIndex === index ? { x: [0, 5, 0] } : {}}
                      transition={{ duration: 0.3 }}
                    >
                      {project.title}
                    </motion.h3>

                    <ul className="space-y-3">
                      {project.description.map((item, idx) => (
                        <motion.li
                          key={idx}
                          initial={{ opacity: 0, x: -20 }}
                          animate={inView ? { opacity: 1, x: 0 } : {}}
                          transition={{ delay: index * 0.2 + idx * 0.1, duration: 0.4 }}
                          className="flex gap-3 text-sm text-muted-foreground"
                        >
                          <CheckCircle2 className="w-4 h-4 text-secondary flex-shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </motion.li>
                      ))}
                    </ul>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};
