import { motion } from "framer-motion";
import { education, certifications } from "@/data/portfolioData";
import { useInView } from "react-intersection-observer";
import { GraduationCap, Award, Calendar } from "lucide-react";

export const Education = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <section id="education" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-12 text-gradient">
            Education & Certifications
          </h2>

          <div className="max-w-5xl mx-auto">
            <div className="mb-12">
              <motion.h3
                initial={{ opacity: 0, x: -30 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: 0.2, duration: 0.6 }}
                className="text-2xl font-bold mb-6 flex items-center gap-3"
              >
                <GraduationCap className="w-8 h-8 text-primary" />
                Education
              </motion.h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {education.map((edu, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, scale: 0.9, rotateX: -45 }}
                    animate={inView ? { opacity: 1, scale: 1, rotateX: 0 } : {}}
                    transition={{ delay: index * 0.2, duration: 0.6 }}
                    whileHover={{ 
                      scale: 1.05,
                      rotateY: 5,
                      transition: { duration: 0.3 }
                    }}
                    className="gradient-border p-6 hover:glow-effect transition-all duration-500 group cursor-pointer"
                  >
                    <motion.div
                      whileHover={{ rotate: 360 }}
                      transition={{ duration: 0.6 }}
                      className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors"
                    >
                      <GraduationCap className="w-6 h-6 text-primary" />
                    </motion.div>
                    <h4 className="text-xl font-bold mb-2">{edu.degree}</h4>
                    <p className="text-secondary font-semibold mb-2">{edu.institution}</p>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Calendar className="w-4 h-4 text-primary" />
                      {edu.period}
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            <div>
              <motion.h3
                initial={{ opacity: 0, x: -30 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: 0.4, duration: 0.6 }}
                className="text-2xl font-bold mb-6 flex items-center gap-3"
              >
                <Award className="w-8 h-8 text-secondary" />
                Certifications
              </motion.h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {certifications.map((cert, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 30 }}
                    animate={inView ? { opacity: 1, y: 0 } : {}}
                    transition={{ delay: 0.6 + index * 0.1, duration: 0.5 }}
                    whileHover={{ 
                      scale: 1.1,
                      rotate: [0, -2, 2, -2, 0],
                      transition: { duration: 0.4 }
                    }}
                    className="bg-card border border-border rounded-lg p-4 hover:border-secondary transition-all duration-300 hover:shadow-lg hover:shadow-secondary/20 cursor-pointer group"
                  >
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={inView ? { scale: 1 } : {}}
                      transition={{ delay: 0.6 + index * 0.1 + 0.2, duration: 0.3 }}
                      className="flex items-center gap-3"
                    >
                      <div className="p-2 rounded-lg bg-secondary/10 group-hover:bg-secondary/20 transition-colors group-hover:scale-110 group-hover:rotate-12 transition-transform duration-300">
                        <Award className="w-5 h-5 text-secondary" />
                      </div>
                      <p className="text-sm">{cert}</p>
                    </motion.div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
