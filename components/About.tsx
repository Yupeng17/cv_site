import Section from './Section';
import Card from './Card';
import { about } from '@/data/portfolio';

export default function About() {
  return (
    <Section id="about" title="About">
      <Card hover={false} className="max-w-4xl mx-auto">
        <div className="space-y-6 text-gray-300 text-lg leading-relaxed">
          {about.content.map((paragraph, index) => (
            <p key={index} className="animate-fade-in" style={{ animationDelay: `${index * 0.1}s` }}>
              {paragraph}
            </p>
          ))}
        </div>
      </Card>
    </Section>
  );
}
