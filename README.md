# Yupeng Hu - Personal Portfolio

A modern, professional portfolio website built with Next.js, TypeScript, and Tailwind CSS, featuring a dark theme with glassmorphism effects.

## Features

- 🎨 **Dark Theme**: Professional dark color scheme with glassmorphism effects
- ⚡ **Performance**: Built with Next.js 14 App Router for optimal performance
- 🎭 **Animations**: Smooth transitions and subtle animations using Tailwind CSS
- 📱 **Responsive**: Fully responsive design that works on all devices
- 🎯 **Type-Safe**: Written in TypeScript for better developer experience
- 🎪 **Modern UI**: Clean, professional design with proper whitespace and hierarchy

## Getting Started

### Prerequisites

- Node.js 18.0 or later
- npm or yarn

### Installation

1. Install dependencies:

```bash
npm install
```

2. Run the development server:

```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

### Build for Production

```bash
npm run build
npm start
```

## Project Structure

```
├── app/
│   ├── layout.tsx          # Root layout
│   ├── page.tsx            # Home page
│   └── globals.css         # Global styles
├── components/
│   ├── Navigation.tsx      # Navigation bar
│   ├── Hero.tsx           # Hero section
│   ├── About.tsx          # About section
│   ├── Experience.tsx     # Experience section
│   ├── Projects.tsx       # Projects section
│   ├── Skills.tsx         # Skills section
│   ├── Education.tsx      # Education section
│   ├── Contact.tsx        # Contact section
│   ├── Section.tsx        # Reusable section component
│   └── Card.tsx           # Reusable card component
├── data/
│   └── portfolio.ts       # Portfolio data
├── package.json
├── tsconfig.json
├── tailwind.config.ts
└── next.config.js
```

## Customization

### Update Content

Edit the content in `data/portfolio.ts` to update your personal information, experience, projects, skills, and education.

### Styling

- Global styles: `app/globals.css`
- Theme colors: `tailwind.config.ts`
- Component-specific styles: Inline Tailwind classes in components

### Adding Sections

1. Create a new component in `components/`
2. Import and add it to `app/page.tsx`
3. Update navigation in `components/Navigation.tsx`

## Technologies Used

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Deployment**: Ready for Vercel, Netlify, or any static hosting

## License

This project is open source and available under the MIT License.

## Contact

Yupeng Hu
- Email: alexhu17@outlook.com
- LinkedIn: [linkedin.com/in/yupeng-hu](https://www.linkedin.com/in/yupeng-hu)
- Location: Eindhoven, The Netherlands
