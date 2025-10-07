# Kartikeya Agnihotram - Portfolio Website

A modern, professional portfolio website built with React, TypeScript, and Tailwind CSS. Features beautiful animations, creative page transitions, and a fully functional dark/light mode toggle.

## Features

- **Modern Design**: Clean, elegant layout with royal blue and violet gradients
- **Glassmorphism Effects**: Beautiful frosted glass UI elements
- **Creative Transitions**: Smooth scroll-triggered animations for each section
- **Dark/Light Mode**: Fully functional theme toggle with persistent storage
- **Responsive Design**: Optimized for all devices from mobile to desktop
- **Professional Sections**:
  - Hero with animated background
  - About with stats
  - Skills & Technologies
  - Featured Projects
  - Certificates
  - Achievements
  - Contact form with social links
- **SEO Optimized**: Meta tags and semantic HTML
- **Production Ready**: Optimized build for deployment

## Tech Stack

- React 18
- TypeScript
- Tailwind CSS
- Vite
- Lucide React (icons)

## Getting Started

### Prerequisites

- Node.js 16+
- npm or yarn

### Installation

1. Clone the repository
```bash
git clone <repository-url>
cd <project-folder>
```

2. Install dependencies
```bash
npm install
```

3. Start development server
```bash
npm run dev
```

4. Open http://localhost:5173 in your browser

## Building for Production

```bash
npm run build
```

The optimized production build will be in the `dist` folder.

## Deployment to Netlify

### Option 1: Deploy via Netlify CLI

1. Install Netlify CLI
```bash
npm install -g netlify-cli
```

2. Build the project
```bash
npm run build
```

3. Deploy
```bash
netlify deploy --prod
```

### Option 2: Deploy via Netlify Dashboard

1. Push your code to GitHub
2. Go to [Netlify](https://app.netlify.com)
3. Click "Add new site" → "Import an existing project"
4. Connect to your GitHub repository
5. Configure build settings:
   - Build command: `npm run build`
   - Publish directory: `dist`
6. Click "Deploy site"

### Option 3: Drag & Drop

1. Build the project locally
```bash
npm run build
```

2. Go to [Netlify Drop](https://app.netlify.com/drop)
3. Drag the `dist` folder to deploy

## Configuration

The `netlify.toml` file is already configured for deployment:

```toml
[build]
  command = "npm run build"
  publish = "dist"

[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200
```

## Customization

### Personal Information

Update the following files to customize content:

- `src/components/Hero.tsx` - Name, tagline, social links
- `src/components/About.tsx` - About text and stats
- `src/components/Skills.tsx` - Skills and technologies
- `src/components/Projects.tsx` - Project details
- `src/components/Certificates.tsx` - Certificates
- `src/components/Achievements.tsx` - Achievements
- `src/components/Contact.tsx` - Contact information

### Styling

- Colors and theme can be modified in `tailwind.config.js`
- Global styles in `src/index.css`
- Component-specific styles in individual component files

## Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build locally
- `npm run lint` - Run ESLint
- `npm run typecheck` - Run TypeScript type checking

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

© 2025 Kartikeya Agnihotram. All rights reserved.

## Contact

- Email: janardanagnihotram@gmail.com
- GitHub: [@0kartik](https://github.com/0kartik)
- LinkedIn: [kartikeya-agnihotram](https://linkedin.com/in/kartikeya-agnihotram-135252291)
