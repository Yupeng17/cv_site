import Section from './Section';
import Card from './Card';
import { experience } from '@/data/portfolio';

export default function Experience() {
  return (
    <Section id="experience" title="Experience">
      <div className="space-y-8">
        {experience.map((job, index) => (
          <Card key={index} className="animate-slide-up" style={{ animationDelay: `${index * 0.1}s` }}>
            <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-4">
              <div>
                <h3 className="text-2xl font-bold text-gray-100 mb-1">{job.role}</h3>
                <p className="text-xl text-primary mb-2">{job.company}</p>
                <p className="text-gray-400 text-sm">{job.location}</p>
              </div>
              <span className="text-gray-400 text-sm mt-2 md:mt-0 md:text-right whitespace-nowrap">
                {job.period}
              </span>
            </div>

            <ul className="space-y-2 mb-4">
              {job.description.map((item, idx) => (
                <li key={idx} className="text-gray-300 flex items-start">
                  <span className="text-primary mr-2 mt-1">▹</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="flex flex-wrap gap-2">
              {job.technologies.map((tech, idx) => (
                <span
                  key={idx}
                  className="px-3 py-1 text-sm bg-primary/10 text-primary rounded-full border border-primary/30 hover:bg-primary/20 hover:scale-110 transition-all duration-300 cursor-default"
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
