import Section from './Section';
import Card from './Card';
import { personalInfo } from '@/data/portfolio';

export default function Contact() {
  return (
    <Section id="contact" title="Get In Touch">
      <Card hover={false} className="max-w-2xl mx-auto text-center">
        <p className="text-gray-300 text-lg mb-8">
          I'm always open to discussing new opportunities, collaborations, or just having a chat about data science and analytics.
        </p>

        <div className="space-y-4 mb-8">
          <a
            href={`mailto:${personalInfo.email}`}
            className="flex items-center justify-center gap-3 text-gray-300 hover:text-primary transition-colors group"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
            <span className="text-lg group-hover:underline">{personalInfo.email}</span>
          </a>

          <a
            href={`tel:${personalInfo.phone}`}
            className="flex items-center justify-center gap-3 text-gray-300 hover:text-primary transition-colors group"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
            </svg>
            <span className="text-lg group-hover:underline">{personalInfo.phone}</span>
          </a>

          <p className="flex items-center justify-center gap-3 text-gray-300">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            <span className="text-lg">{personalInfo.location}</span>
          </p>
        </div>

        <div className="flex justify-center">
          <a
            href={personalInfo.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-primary text-white px-8 py-4 rounded-full hover:bg-secondary transition-all duration-300 hover:scale-105 hover:shadow-xl flex items-center gap-3 group"
          >
            <svg className="w-6 h-6 group-hover:animate-bounce" fill="currentColor" viewBox="0 0 24 24">
              <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
            </svg>
            <span className="font-semibold text-lg">Connect on LinkedIn</span>
          </a>
        </div>
      </Card>

      <div className="text-center mt-12 text-gray-500 text-sm">
        <p>© 2025 Yupeng Hu. Built with Next.js, TypeScript & Tailwind CSS.</p>
      </div>
    </Section>
  );
}
