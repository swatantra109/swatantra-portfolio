import { motion } from 'framer-motion'
import { Card, CardContent } from './ui/card'
import { Briefcase, Calendar } from 'lucide-react'

/**
 * Experience Section Component
 * Displays professional experience in a vertical timeline layout
 */
const Experience = () => {
  // Experience data - replace with actual work history
  const experiences = [
    {
      company: 'Tech Solutions Inc.',
      role: 'Technical Lead Flutter',
      period: '2022 - Present',
      location: 'Remote',
      description: [
        'Leading a team of 8 developers in building scalable mobile applications',
        'Architected and implemented microservices-based backend with Flutter frontend',
        'Reduced app loading time by 60% through performance optimization',
        'Established CI/CD pipelines reducing deployment time by 75%',
        'Mentored junior developers and conducted code reviews',
      ],
    },
    {
      company: 'Digital Innovations Ltd.',
      role: 'Senior Flutter Developer',
      period: '2020 - 2022',
      location: 'Hybrid',
      description: [
        'Developed and maintained 5+ production Flutter applications',
        'Integrated Firebase services for real-time features and analytics',
        'Implemented clean architecture and SOLID principles',
        'Collaborated with UX designers to create intuitive user interfaces',
        'Achieved 4.5+ star ratings on App Store and Google Play',
      ],
    },
    {
      company: 'Mobile App Studio',
      role: 'Flutter Developer',
      period: '2018 - 2020',
      location: 'On-site',
      description: [
        'Built cross-platform mobile applications from scratch',
        'Worked with REST APIs and GraphQL for data management',
        'Implemented state management using Provider and BLoC patterns',
        'Participated in agile development and sprint planning',
        'Contributed to open-source Flutter packages',
      ],
    },
    {
      company: 'StartUp Ventures',
      role: 'Junior Mobile Developer',
      period: '2016 - 2018',
      location: 'On-site',
      description: [
        'Assisted in developing native Android applications',
        'Learned Flutter and contributed to migration from native to Flutter',
        'Fixed bugs and implemented new features based on user feedback',
        'Collaborated with backend team for API integration',
        'Participated in daily standups and team retrospectives',
      ],
    },
  ]

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  }

  const itemVariants = {
    hidden: { x: -50, opacity: 0 },
    visible: {
      x: 0,
      opacity: 1,
      transition: {
        type: 'spring',
        stiffness: 100,
      },
    },
  }

  return (
    <section id="experience" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl mx-auto"
        >
          {/* Section header */}
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
              Professional Experience
            </h2>
            <div className="w-20 h-1 bg-primary mx-auto mb-6" />
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              My journey in software development, building innovative solutions and leading teams.
            </p>
          </div>

          {/* Timeline */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="relative"
          >
            {/* Timeline line */}
            <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 w-0.5 h-full bg-border" />

            {experiences.map((exp, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                className="relative mb-8 md:mb-12"
              >
                {/* Timeline dot */}
                <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 -translate-y-1/2 top-8">
                  <div className="w-4 h-4 bg-primary rounded-full border-4 border-background" />
                </div>

                {/* Content card */}
                <div className={`md:w-[calc(50%-2rem)] ${index % 2 === 0 ? 'md:mr-auto md:pr-8' : 'md:ml-auto md:pl-8'}`}>
                  <Card className="hover:shadow-lg transition-shadow duration-300">
                    <CardContent className="p-6">
                      {/* Period badge */}
                      <div className="flex items-center gap-2 text-primary mb-3">
                        <Calendar className="w-4 h-4" />
                        <span className="text-sm font-medium">{exp.period}</span>
                        <span className="text-muted-foreground text-sm">• {exp.location}</span>
                      </div>

                      {/* Role and company */}
                      <div className="mb-4">
                        <h3 className="text-xl font-bold mb-1">
                          {exp.role}
                        </h3>
                        <div className="flex items-center gap-2 text-muted-foreground">
                          <Briefcase className="w-4 h-4" />
                          <span className="font-medium">{exp.company}</span>
                        </div>
                      </div>

                      {/* Responsibilities */}
                      <ul className="space-y-2">
                        {exp.description.map((item, i) => (
                          <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
                            <span className="text-primary mt-1">▸</span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </CardContent>
                  </Card>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

export default Experience
