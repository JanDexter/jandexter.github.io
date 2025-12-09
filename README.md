# JD Portfolio - React + Tailwind CSS

A modern, responsive portfolio website built with React, Vite, and Tailwind CSS.

## Features

- ⚡ Built with Vite for fast development
- ⚛️ React 18 with modern hooks
- 🎨 Tailwind CSS for styling
- 📱 Fully responsive design
- 🚀 Optimized for Vercel deployment

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open your browser and visit `http://localhost:5173`

### Build for Production

```bash
npm run build
```

The build output will be in the `dist` folder.

### Preview Production Build

```bash
npm run preview
```

## Deployment to Vercel

### Option 1: Using Vercel CLI

1. Install Vercel CLI:
```bash
npm install -g vercel
```

2. Deploy:
```bash
vercel
```

### Option 2: Using Vercel Dashboard

1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Import your repository
4. Vercel will auto-detect Vite and configure everything
5. Deploy!

### Clean URLs

The `vercel.json` file is already configured to remove `.html` extensions and enable SPA routing. All routes will automatically redirect to `index.html`.

## Project Structure

```
├── src/
│   ├── components/
│   │   ├── Header.jsx
│   │   ├── Hero.jsx
│   │   ├── About.jsx
│   │   ├── Experience.jsx
│   │   ├── Education.jsx
│   │   ├── Projects.jsx
│   │   └── Skills.jsx
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── public/
│   └── img/
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
└── vercel.json
```

## Customization

- Update personal information in the component files
- Modify colors in `tailwind.config.js`
- Add new sections by creating components in `src/components/`
- Update images in the `public/img/` folder

## Technologies Used

- React 18
- Vite 5
- Tailwind CSS 3
- Font Awesome 6
- Google Fonts (Poppins, Montserrat)

## License

© 2025 Jan Dexter N. Diaz. All rights reserved.
