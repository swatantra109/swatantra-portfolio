import { motion } from 'framer-motion'
import { Card, CardContent } from './ui/card'
import { Code2, Database, GitBranch, Smartphone, Cloud, Bot } from 'lucide-react'

/**
 * About Section Component
 * Displays personal introduction and skill set with icons and animations
 */
const About = () => {
  // Skills data with icons and proficiency
  const skills = [
    {
      name: 'Flutter & Dart',
      icon: Smartphone,
      description: 'Expert in building cross-platform mobile applications',
      color: 'text-blue-500',
    },
    {
      name: 'Firebase',
      icon: Database,
      description: 'Backend services, authentication, and real-time databases',
      color: 'text-orange-500',
    },
    {
      name: 'CI/CD',
      icon: GitBranch,
      description: 'Automated testing, deployment pipelines, and DevOps',
      color: 'text-green-500',
    },
    {
      name: 'Azure DevOps',
      icon: Cloud,
      description: 'Cloud infrastructure, pipelines, and project management',
      color: 'text-purple-500',
    },
    {
      name: 'Clean Code',
      icon: Code2,
      description: 'SOLID principles, design patterns, and best practices',
      color: 'text-pink-500',
    },
    {
      name: 'AI Automation',
      icon: Bot,
      description: 'Integrating AI/ML capabilities into mobile applications',
      color: 'text-cyan-500',
    },
  ]

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  }

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
    },
  }

  return (
    <section id="about" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-6xl mx-auto"
        >
          {/* Section header */}
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
              About Me
            </h2>
            <div className="w-20 h-1 bg-primary mx-auto mb-6" />
          </div>

          {/* Introduction */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mb-12"
          >
            <Card>
              <CardContent className="p-8">
                <p className="text-lg text-muted-foreground leading-relaxed mb-4">
                  I'm a passionate <span className="text-primary font-semibold">Technical Lead</span> specializing
                  in Flutter development with over years of experience building high-performance mobile applications.
                  My journey in software development has been driven by a commitment to excellence, innovation,
                  and continuous learning.
                </p>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  I excel at transforming complex requirements into elegant, scalable solutions while leading
                  cross-functional teams to deliver exceptional products. My expertise spans the entire development
                  lifecycle, from architecture design to deployment and maintenance, with a strong focus on code
                  quality, performance optimization, and user experience.
                </p>
              </CardContent>
            </Card>
          </motion.div>

          {/* Skills section */}
          <div>
            <h3 className="text-2xl md:text-3xl font-bold text-center mb-8">
              Core Competencies
            </h3>
            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {skills.map((skill, index) => (
                <motion.div key={index} variants={itemVariants}>
                  <Card className="h-full hover:shadow-lg transition-shadow duration-300 group">
                    <CardContent className="p-6">
                      <div className="flex items-start space-x-4">
                        <div className={`${skill.color} group-hover:scale-110 transition-transform duration-300`}>
                          <skill.icon className="w-8 h-8" />
                        </div>
                        <div className="flex-1">
                          <h4 className="text-xl font-semibold mb-2">
                            {skill.name}
                          </h4>
                          <p className="text-muted-foreground text-sm">
                            {skill.description}
                          </p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default About
