import { motion } from "framer-motion";
import { professionalSummary, coreCompetencies, stats } from "@/data/portfolioData";
import { useInView } from "react-intersection-observer";
import CountUp from "react-countup";

export const About = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <section id="about" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-12 text-gradient">
            About Me
          </h2>

          <div className="max-w-4xl mx-auto mb-16">
            <p className="text-lg text-muted-foreground leading-relaxed text-center">
              {professionalSummary}
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.5, rotateY: -180 }}
                animate={inView ? { opacity: 1, scale: 1, rotateY: 0 } : {}}
                transition={{ 
                  delay: index * 0.1, 
                  duration: 0.6,
                  type: "spring",
                  stiffness: 100
                }}
                whileHover={{ 
                  scale: 1.1,
                  rotate: [0, -5, 5, 0],
                  transition: { duration: 0.4 }
                }}
                className="gradient-border p-6 text-center hover:glow-effect transition-all duration-500 cursor-pointer"
              >
                <div className="text-4xl md:text-5xl font-bold text-primary mb-2">
                  {inView && (
                    <CountUp end={stat.value} duration={2} suffix={stat.suffix} />
                  )}
                </div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
              </motion.div>
            ))}
          </div>

          <div className="max-w-5xl mx-auto">
            <h3 className="text-2xl font-bold mb-6 text-center">Core Competencies</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {coreCompetencies.map((competency, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20, scale: 0.8 }}
                  animate={inView ? { opacity: 1, x: 0, scale: 1 } : {}}
                  transition={{ delay: index * 0.05, duration: 0.5 }}
                  whileHover={{ 
                    scale: 1.05, 
                    y: -5,
                    boxShadow: "0 10px 30px hsl(var(--primary) / 0.3)",
                    transition: { duration: 0.2 }
                  }}
                  className="bg-card border border-border rounded-lg p-4 hover:border-primary transition-all duration-300 hover:shadow-lg hover:shadow-primary/20 cursor-pointer"
                >
                  <p className="text-sm text-center">{competency}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
