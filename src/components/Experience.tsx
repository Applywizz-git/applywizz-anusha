import { motion } from "framer-motion";
import { experience } from "@/data/portfolioData";
import { useInView } from "react-intersection-observer";
import { Briefcase, CheckCircle2, Calendar, MapPin } from "lucide-react";

export const Experience = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <section id="experience" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-12 text-gradient">
            Professional Experience
          </h2>

          <div className="max-w-5xl mx-auto">
            <div className="relative space-y-8">
              {experience.map((job, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: index * 0.2, duration: 0.6 }}
                  whileHover={{ 
                    scale: 1.02,
                    boxShadow: "0 0 30px hsl(var(--primary) / 0.4)",
                    transition: { duration: 0.3 }
                  }}
                  className="gradient-border hover:glow-effect transition-all duration-500"
                >
                  <div className="p-6">
                    <div className="flex items-start gap-4 mb-4">
                      <motion.div
                        whileHover={{ rotate: 360, scale: 1.2 }}
                        transition={{ duration: 0.5 }}
                        className="p-3 rounded-lg bg-primary/10"
                      >
                        <Briefcase className="w-6 h-6 text-primary" />
                      </motion.div>
                      <div className="flex-1">
                        <h3 className="text-2xl font-bold mb-2">{job.title}</h3>
                        <div className="flex flex-col sm:flex-row sm:items-center gap-2 text-muted-foreground mb-2">
                          <span className="font-semibold text-secondary">{job.company}</span>
                        </div>
                        <div className="flex flex-col sm:flex-row gap-3 text-sm text-muted-foreground">
                          <div className="flex items-center gap-2">
                            <Calendar className="w-4 h-4 text-primary" />
                            {job.period}
                          </div>
                        </div>
                      </div>
                    </div>

                    <ul className="space-y-3">
                      {job.achievements.map((achievement, idx) => (
                        <motion.li
                          key={idx}
                          initial={{ opacity: 0, x: -20 }}
                          animate={inView ? { opacity: 1, x: 0 } : {}}
                          transition={{ delay: index * 0.2 + idx * 0.05, duration: 0.4 }}
                          whileHover={{ x: 10, transition: { duration: 0.2 } }}
                          className="flex gap-3 text-sm text-muted-foreground pl-4 border-l-2 border-primary/20 hover:border-primary transition-colors duration-300"
                        >
                          <CheckCircle2 className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                          <span>{achievement}</span>
                        </motion.li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
