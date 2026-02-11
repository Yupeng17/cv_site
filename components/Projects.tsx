import Section from './Section';
import Card from './Card';
import { projects } from '@/data/portfolio';

export default function Projects() {
  return (
    <Section id="projects" title="Projects">
      <div className="grid md:grid-cols-2 gap-6">
        {projects.map((project, index) => (
          <Card key={index} className="flex flex-col h-full animate-slide-up group" style={{ animationDelay: `${index * 0.1}s` }}>
            <div className="flex-grow">
              <div className="flex items-start justify-between mb-4">
                <h3 className="text-2xl font-bold text-gray-100 group-hover:text-primary transition-colors duration-300">{project.title}</h3>
                <span className="text-gray-400 text-sm whitespace-nowrap ml-4">{project.period}</span>
              </div>

              <p className="text-gray-300 mb-4 leading-relaxed">
                {project.description}
              </p>
            </div>

            <div className="flex flex-wrap gap-2 mt-auto">
              {project.technologies.map((tech, idx) => (
                <span
                  key={idx}
                  className="px-3 py-1 text-sm bg-secondary/10 text-secondary rounded-full border border-secondary/30 hover:bg-secondary/20 hover:scale-110 transition-all duration-300 cursor-default"
                >
                  {tech}
                </span>
              ))}
            </div>
          </Card>
        ))}
      </div>
    </Section>
  );
}
