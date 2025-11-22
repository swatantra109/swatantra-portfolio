import { motion } from 'framer-motion'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from './ui/card'
import { Button } from './ui/button'
import { ExternalLink, Github } from 'lucide-react'

/**
 * Projects Section Component
 * Showcases portfolio projects with tech stack, descriptions, and links
 */
const Projects = () => {
  // Sample projects data - replace with actual projects
  const projects = [
    {
      title: 'E-Commerce Mobile App',
      description: 'A full-featured e-commerce application with real-time inventory management, payment integration, and push notifications.',
      techStack: ['Flutter', 'Firebase', 'Stripe', 'Provider', 'REST API'],
      github: 'https://github.com',
      demo: 'https://demo.com',
      image: '🛍️',
    },
    {
      title: 'Healthcare Telemedicine Platform',
      description: 'HIPAA-compliant telemedicine app with video consultations, appointment scheduling, and medical records management.',
      techStack: ['Flutter', 'WebRTC', 'Azure', 'BLoC', 'Socket.io'],
      github: 'https://github.com',
      demo: 'https://demo.com',
      image: '🏥',
    },
    {
      title: 'Real-Time Chat Application',
      description: 'Secure messaging platform with end-to-end encryption, group chats, media sharing, and real-time notifications.',
      techStack: ['Flutter', 'Firebase', 'GetX', 'Cloud Functions', 'FCM'],
      github: 'https://github.com',
      demo: 'https://demo.com',
      image: '💬',
    },
    {
      title: 'Fitness Tracking App',
      description: 'Comprehensive fitness tracker with workout plans, nutrition logging, progress analytics, and social features.',
      techStack: ['Flutter', 'SQLite', 'Riverpod', 'Charts', 'Wearables API'],
      github: 'https://github.com',
      demo: 'https://demo.com',
      image: '💪',
    },
    {
      title: 'AI-Powered Content Generator',
      description: 'Mobile app integrating GPT-4 for content creation, image generation, and intelligent text processing.',
      techStack: ['Flutter', 'OpenAI API', 'Dio', 'Hive', 'Clean Architecture'],
      github: 'https://github.com',
      demo: 'https://demo.com',
      image: '🤖',
    },
    {
      title: 'Task Management Dashboard',
      description: 'Project management tool with kanban boards, time tracking, team collaboration, and detailed analytics.',
      techStack: ['Flutter', 'GraphQL', 'BLoC', 'Drift', 'CI/CD'],
      github: 'https://github.com',
      demo: 'https://demo.com',
      image: '📊',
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

  const cardVariants = {
    hidden: { y: 50, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: 'spring',
        stiffness: 100,
      },
    },
  }

  return (
    <section id="projects" className="py-20">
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
              Featured Projects
            </h2>
            <div className="w-20 h-1 bg-primary mx-auto mb-6" />
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              A selection of projects that showcase my expertise in Flutter development,
              architecture design, and innovative problem-solving.
            </p>
          </div>

          {/* Projects grid */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {projects.map((project, index) => (
              <motion.div key={index} variants={cardVariants}>
                <Card className="h-full flex flex-col hover:shadow-xl transition-all duration-300 group overflow-hidden">
                  {/* Project icon/image */}
                  <div className="relative bg-gradient-to-br from-primary/10 to-purple-500/10 p-8 group-hover:from-primary/20 group-hover:to-purple-500/20 transition-colors duration-300">
                    <div className="text-6xl text-center group-hover:scale-110 transition-transform duration-300">
                      {project.image}
                    </div>
                  </div>

                  <CardHeader>
                    <CardTitle className="group-hover:text-primary transition-colors duration-300">
                      {project.title}
                    </CardTitle>
                    <CardDescription className="line-clamp-3">
                      {project.description}
                    </CardDescription>
                  </CardHeader>

                  <CardContent className="flex-grow">
                    {/* Tech stack tags */}
                    <div className="flex flex-wrap gap-2">
                      {project.techStack.map((tech, techIndex) => (
                        <span
                          key={techIndex}
                          className="px-3 py-1 text-xs font-medium bg-primary/10 text-primary rounded-full"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </CardContent>

                  <CardFooter className="flex gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      className="flex-1"
                      onClick={() => window.open(project.github, '_blank')}
                    >
                      <Github className="w-4 h-4 mr-2" />
                      Code
                    </Button>
                    <Button
                      size="sm"
                      className="flex-1"
                      onClick={() => window.open(project.demo, '_blank')}
                    >
                      <ExternalLink className="w-4 h-4 mr-2" />
                      Demo
                    </Button>
                  </CardFooter>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

export default Projects
