# Anusha Yelama - Cloud & DevOps Engineer Portfolio

A modern, animated, and responsive portfolio website showcasing professional experience, technical skills, and achievements in Cloud & DevOps Engineering.

## 🌟 Features

- **Modern Design**: High-contrast futuristic design with neon green and purple accents
- **Fully Responsive**: Optimized for all devices from mobile to desktop
- **Dark/Light Mode**: Theme toggle with persistent preferences
- **Smooth Animations**: Framer Motion for page transitions and scroll animations
- **Interactive Elements**: 
  - Typewriter effect for hero titles
  - Animated counters for statistics
  - Particle background effects
  - Hover micro-interactions
  - Confetti celebration on form submission
- **Accessibility**: Semantic HTML and ARIA labels
- **Performance**: Optimized with lazy loading and efficient rendering
- **SEO Ready**: Meta tags and structured data

## 🛠️ Tech Stack

- **Framework**: React 18 with TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS with custom design system
- **Animations**: Framer Motion, React Typed, React CountUp
- **UI Components**: shadcn/ui components
- **Icons**: Lucide React
- **Form Handling**: React Hook Form with Zod validation
- **Routing**: React Router DOM
- **State Management**: TanStack Query

## 📁 Project Structure

```
src/
├── components/
│   ├── ui/                 # shadcn UI components
│   ├── Header.tsx          # Navigation header with mobile menu
│   ├── Hero.tsx            # Hero section with typewriter and particle effects
│   ├── About.tsx           # About section with animated counters
│   ├── Skills.tsx          # Technical skills grid
│   ├── Experience.tsx      # Professional experience timeline
│   ├── Projects.tsx        # Featured projects showcase
│   ├── Education.tsx       # Education and certifications
│   ├── Contact.tsx         # Contact form with confetti
│   ├── Footer.tsx          # Footer section
│   └── ThemeToggle.tsx     # Dark/light mode toggle
├── data/
│   └── portfolioData.ts    # Centralized data for all portfolio content
├── pages/
│   ├── Index.tsx           # Main portfolio page
│   └── NotFound.tsx        # 404 error page
├── hooks/                  # Custom React hooks
├── lib/                    # Utility functions
├── index.css              # Global styles and design system
└── main.tsx               # Application entry point
```

## 🚀 Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd <project-directory>
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:8080`

### Building for Production

```bash
npm run build
```

The production-ready files will be in the `dist` folder.

## 📝 Customization Guide

### Updating Content

All portfolio content is centralized in `src/data/portfolioData.ts`. Update this file to change:

- Personal information (name, email, phone, location)
- Professional summary
- Technical skills
- Work experience
- Projects
- Education
- Certifications

### Replacing the Resume PDF

1. Place your new resume PDF in the `public` folder
2. Name it `resume.pdf` or update the path in `src/data/portfolioData.ts`:

```typescript
export const personalInfo = {
  // ...
  resumeUrl: "/your-resume-name.pdf"
};
```

### Customizing Colors

The design system uses CSS variables defined in `src/index.css`. To change colors:

```css
:root {
  --primary: 158 100% 50%;        /* Neon Green */
  --secondary: 270 70% 65%;       /* Neon Purple */
  --charcoal: 0 0% 10%;          /* Dark Background */
  /* ... other colors */
}
```

All colors use HSL format for consistency.

### Modifying Animations

Animation timings and effects are configured in:
- `tailwind.config.ts` - Tailwind animation utilities
- Individual component files - Framer Motion variants

## 🎨 Design System

### Colors

- **Primary**: Neon Green (#00ff88) - Main accent color
- **Secondary**: Neon Purple (#a855f7) - Secondary accent
- **Background**: Charcoal (#1a1a1a) - Dark mode primary
- **Foreground**: White - Text color

### Typography

- **Headings**: Poppins ExtraBold
- **Body**: Inter Regular

### Spacing

Follows a consistent 8px grid system with Tailwind's spacing scale.

## ♿ Accessibility Features

- Semantic HTML5 elements
- ARIA labels for interactive elements
- Keyboard navigation support
- Focus indicators for interactive elements
- Sufficient color contrast ratios
- Responsive font sizes

## 🚀 Performance Optimizations

- Code splitting and lazy loading
- Optimized images and assets
- Minimal bundle size with tree shaking
- Efficient re-renders with React best practices
- CSS optimization with Tailwind purge

## 📱 Responsive Breakpoints

- Mobile: < 768px
- Tablet: 768px - 1024px
- Desktop: > 1024px

## 🤝 Contributing

Feel free to fork this project and customize it for your own portfolio. If you find any bugs or have suggestions for improvements, please open an issue.

## 📄 License

This project is open source and available for personal and commercial use.

## 📧 Contact

For any questions or inquiries:
- Email: anushayelama1@gmail.com
- Phone: +1 (980) 895-1248
- Location: Indianapolis, IN, USA

---

Built with ❤️ using React, TypeScript, and Tailwind CSS
