# 🚀 Portfolio Website

A modern, interactive portfolio website showcasing software engineering projects, skills, and professional journey. Built with React and featuring smooth animations, scroll-based interactions, and a clean, contemporary design.

![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB) ![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black) ![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white) ![GSAP](https://img.shields.io/badge/GSAP-88CE02?style=for-the-badge&logo=greensock&logoColor=white)

## 📋 Table of Contents

- [Overview](#-overview)
- [Features](#-features)
- [Tech Stack](#-tech-stack)
- [Getting Started](#-getting-started)
- [Project Structure](#-project-structure)
- [Development](#-development)
- [License](#-license)
- [Author](#-author)

## 🌟 Overview

A dynamic portfolio website built with modern web technologies to showcase professional software engineering work. Features high-performance GSAP animations, smooth scrolling with Lenis, and responsive design optimized for all devices.

**Key Capabilities:**

- 🎬 **Professional Animations**: GSAP-powered motion, including scroll-based interactions
- 📱 **Adaptive Design**: Device-specific animation behaviors for optimal mobile and desktop experiences
- 🎯 **Interactive Navigation**: Floating section navigator with smooth scrolling
- 🌌 **Video Backgrounds**: Eye-catching animated hero section with video elements
- 📊 **Course Reviews**: University courses as a transcript, with ratings, workload and related projects
- ⚡ **Smooth Scrolling**: Lenis smooth scroll normalization for buttery-smooth navigation
- 🎨 **Modern Interactions**: Stacking card animations, slide-in effects, and gravity-based footer

## ✨ Features

### 🏗️ Core Sections

- **Dynamic Home Section**: Eye-catching animated hero with video background
- **About Me**: Short introduction with a portrait
- **Featured Projects**: Desktop scroll that travels from project to project, each with its own animated artwork, and a stacked list on mobile
- **Contact**: A letter that rises out of an envelope and opens as a draft in the visitor’s own email, plus direct links

### 🎨 Interactive Components

- **Section Navigator**: Floating navigation for quick section jumping
- **Expertise Display**: X-ray lens that reveals the services and infrastructure beneath an interface as you scroll
- **Career Line**: One continuous line that draws a scene from each job as you scroll
- **Course Reviews**: Transcript of university courses by semester, with a subject filter, ratings and workload
- **Gravity Footer**: Playful "gravity" effect on footer images

### 🛠️ Advanced Features

- **High-Performance Animations**: GSAP ScrollTrigger for 60fps scroll animations
- **Smooth Scrolling**: Lenis integration for normalized, buttery-smooth scrolling
- **Responsive Design**: Device-specific animation behaviors optimized for mobile, tablet, and desktop
- **Modern CSS**: Custom styling with modern responsive features and CSS3 animations

## 🛠 Tech Stack

### Core Framework

- **React 18** - UI library
- **Vite** - Fast build tool and development server
- **React Router** - Client-side routing

### Animation & Interaction

- **GSAP** - Professional animation library with ScrollTrigger
- **Lenis** - Smooth scroll normalization

### Styling

- **CSS3** - Custom styling with modern responsive features

### Development Tools

- **ESLint** - Code linting
- **Prettier** - Code formatting
- **Husky** - Git hooks for pre-commit actions
- **lint-staged** - Run linters on staged files

## 🚀 Getting Started

### Prerequisites

- Node.js (v16.0+ recommended)
- npm

### Installation

1. **Clone the repository**

    ```bash
    git clone https://github.com/arunike/arunike.github.io
    ```

2. **Navigate to project directory**

    ```bash
    cd arunike.github.io
    ```

3. **Install Dependencies**

    ```bash
    npm install
    ```

4. **Start the Development Server**

    ```bash
    npm run dev
    ```

5. **Open Your Browser**
   Navigate to `http://localhost:3000` (or the port shown in your terminal)

### Available Scripts

- `npm run dev` - Start the development server
- `npm run build` - Build for production
- `npm run preview` - Preview the production build
- `npm run host` - Start dev server accessible on local network

## 📁 Project Structure

```
src/
├── App.jsx                # Application root with routing
├── siteConfig.js          # Shows or hides each page and homepage section
├── components/            # Reusable UI components
│   ├── Main.jsx           # Landing Hero component
│   ├── Nav.jsx            # Main Navigation
│   ├── SectionNav.jsx     # Floating section navigator
│   └── sections/          # Feature-specific sections
│       ├── aboutMe/       # About Me section
│       ├── expertise/     # Expertise section with the x-ray lens
│       ├── featuredWork/  # Projects showcase
│       ├── footer/        # Footer with gravity effect
│       ├── skills/        # Skills section with separated data
│       └── timeline/      # Career line with one scene per job
├── pages/                 # Route components
│   ├── Home.jsx           # Main landing page
│   ├── Projects.jsx       # Every project in one gallery of equal cards
│   └── courses/           # Courses page with components and data
├── hooks/                 # Custom React hooks
│   └── useSmoothScroll    # Lenis smooth scroll integration
├── data/                  # Shared data files (experiences, etc.)
├── css/                   # Global and component-specific stylesheets
└── assets/                # Images, fonts, and static files
```

## 🎨 Key Sections

1. **Home** - Landing section with video background and animated intro
2. **About** - Short introduction with a portrait
3. **Featured Projects** - Pinned depth travel through animated project artwork, ending at the full collection
4. **Expertise** - One headline and an x-ray lens through three layers of a product
5. **Skills** - An index of skills, strongest first, each wired to the jobs and projects that used it
6. **Timeline** - One line through every job, each with its strongest result
7. **Contact** - A letter that opens as a draft in the visitor’s own email

## 🔧 Development

### Code Quality

This project maintains high code quality through:

- **ESLint**: Code linting with React-specific rules
- **Prettier**: Automatic code formatting for consistent style
- **Husky Git Hooks**: Pre-commit hooks for linting and formatting
- **lint-staged**: Runs linters only on staged files

Pre-commit hooks automatically format and lint your code before each commit.

### Building for Production

```bash
npm run build
```

The optimized production build will be in the `dist/` directory with minified JavaScript/CSS and optimized assets.

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE.txt) file for details.

## 👤 Author

**Richie Zhou**

- GitHub: [@arunike](https://github.com/arunike)
- LinkedIn: [richiezhou](https://www.linkedin.com/in/richiezhou)

## 🙏 Acknowledgments

- Design inspiration from [Awwwards](https://www.awwwards.com)
