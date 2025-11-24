import { motion } from "framer-motion";
import { technicalSkills } from "@/data/portfolioData";
import { useInView } from "react-intersection-observer";
import {
  Cloud,
  Code,
  GitBranch,
  Terminal,
  Activity,
  Shield,
  Database,
  Workflow,
} from "lucide-react";

const skillIcons: Record<string, any> = {
  "Cloud Platforms": Cloud,
  "Automation & IaC": Code,
  "Source Control": GitBranch,
  "Programming & Scripting": Terminal,
  "Monitoring & Logging": Activity,
  "Security & Compliance": Shield,
  "Databases & Storage": Database,
  "Methodologies": Workflow,
};

export const Skills = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <section id="skills" className="py-20">
      <div className="container mx-auto px-4">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-12 text-gradient">
            Technical Skills
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-6xl mx-auto">
            {Object.entries(technicalSkills).map(([category, skills], index) => {
              const Icon = skillIcons[category];
              return (
                <motion.div
                  key={category}
                  initial={{ opacity: 0, scale: 0.8, rotateY: -90 }}
                  animate={inView ? { opacity: 1, scale: 1, rotateY: 0 } : {}}
                  transition={{ 
                    delay: index * 0.1, 
                    duration: 0.6,
                    type: "spring"
                  }}
                  whileHover={{ 
                    scale: 1.03,
                    rotateZ: 2,
                    transition: { duration: 0.3 }
                  }}
                  className="gradient-border p-6 hover:glow-effect transition-all duration-500 group cursor-pointer"
                >
                  <motion.div
                    initial={{ scale: 0, rotate: -180 }}
                    animate={inView ? { scale: 1, rotate: 0 } : {}}
                    transition={{ delay: index * 0.1 + 0.2, duration: 0.5 }}
                    className="flex items-center gap-3 mb-4"
                  >
                    <div className="p-2 rounded-lg bg-primary/10 group-hover:bg-primary/20 transition-all duration-300 group-hover:scale-110 group-hover:rotate-12">
                      <Icon className="w-6 h-6 text-primary" />
                    </div>
                    <h3 className="text-xl font-bold">{category}</h3>
                  </motion.div>
                  <motion.p 
                    className="text-sm text-muted-foreground leading-relaxed"
                    initial={{ opacity: 0 }}
                    animate={inView ? { opacity: 1 } : {}}
                    transition={{ delay: index * 0.1 + 0.4, duration: 0.5 }}
                  >
                    {skills}
                  </motion.p>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
};
