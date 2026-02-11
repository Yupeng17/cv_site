import Section from './Section';
import Card from './Card';
import { skills } from '@/data/portfolio';

export default function Skills() {
  return (
    <Section id="skills" title="Skills">
      <div className="grid md:grid-cols-2 gap-6">
        {Object.entries(skills).map(([category, skillList], index) => (
          <Card key={category} className="animate-slide-up group" style={{ animationDelay: `${index * 0.1}s` }}>
            <h3 className="text-xl font-bold text-gray-100 mb-4 border-b border-primary/30 pb-2 flex items-center gap-2">
              <span className="w-1 h-6 bg-gradient-to-b from-primary to-secondary rounded-full"></span>
              {category}
            </h3>
            <ul className="space-y-3">
              {skillList.map((skill, idx) => (
                <li key={idx} className="text-gray-300 flex items-center group/item hover:text-primary transition-colors duration-300">
                  <span className="w-2 h-2 bg-primary rounded-full mr-3 group-hover/item:animate-pulse-glow"></span>
                  <span className="group-hover/item:translate-x-1 transition-transform duration-300">{skill}</span>
                </li>
              ))}
            </ul>
          </Card>
        ))}
      </div>
    </Section>
  );
}
