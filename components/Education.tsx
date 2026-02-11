import Section from './Section';
import Card from './Card';
import { education, languages, volunteering } from '@/data/portfolio';

export default function Education() {
  return (
    <Section id="education" title="Education & More">
      {/* Education */}
      <div className="space-y-6 mb-12">
        {education.map((edu, index) => (
          <Card key={index} className="animate-slide-up" style={{ animationDelay: `${index * 0.1}s` }}>
            <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-3">
              <div>
                <h3 className="text-2xl font-bold text-gray-100 mb-1">{edu.degree}</h3>
                <p className="text-xl text-primary mb-1">{edu.field}</p>
                <p className="text-lg text-gray-200">{edu.institution}</p>
                <p className="text-gray-400 text-sm">{edu.location}</p>
              </div>
              <span className="text-gray-400 text-sm mt-2 md:mt-0 md:text-right whitespace-nowrap">
                {edu.period}
              </span>
            </div>
            {edu.highlights.length > 0 && (
              <div className="mt-3">
                {edu.highlights.map((highlight, idx) => (
                  <p key={idx} className="text-gray-300 text-sm">
                    {highlight}
                  </p>
                ))}
              </div>
            )}
          </Card>
        ))}
      </div>

      {/* Languages & Volunteering */}
      <div className="grid md:grid-cols-2 gap-6">
        {/* Languages */}
        <Card className="animate-fade-in">
          <h3 className="text-xl font-bold text-gray-100 mb-4 border-b border-accent/30 pb-2">
            Languages
          </h3>
          <ul className="space-y-3">
            {languages.map((lang, idx) => (
              <li key={idx} className="flex justify-between items-center">
                <span className="text-gray-300">{lang.language}</span>
                <span className="text-accent text-sm font-semibold">{lang.proficiency}</span>
              </li>
            ))}
          </ul>
        </Card>

        {/* Volunteering */}
        <Card className="animate-fade-in" style={{ animationDelay: '0.1s' }}>
          <h3 className="text-xl font-bold text-gray-100 mb-4 border-b border-accent/30 pb-2">
            Community
          </h3>
          {volunteering.map((vol, idx) => (
            <div key={idx} className="mb-3 last:mb-0">
              <p className="text-gray-300 font-semibold">{vol.role}</p>
              <p className="text-accent text-sm mb-1 font-semibold">{vol.organization}</p>
              <p className="text-gray-400 text-sm">{vol.description}</p>
            </div>
          ))}
        </Card>
      </div>
    </Section>
  );
}
