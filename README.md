A personal portfolio website for Abdelrahman Ahmed, a Cairo-based Software Engineer, Full-Stack Developer, and Frontend Instructor at Black Horse. Built with React 19, React Router 7, Tailwind CSS v4, and Framer Motion, featuring a decoupled feature-based architecture, hash-based routing for GitHub Pages, and an EmailJS-integrated contact workflow.

Key Features

Feature-Based Architecture (src/features/):

Self-contained domain modules (shell, about, projects, resume, contact, not-found) where each feature owns its views, copy, and structured data arrays.

Decoupled persistent AppShell managing the sticky profile sidebar, active navigation state, boot screen, and page transitions via <Outlet />.

GitHub Pages Hash Routing & Navigation:

Configured with React Router 7 hash history (base: '/Portfolio/') to support client-side routing without server-side rewrites.

Active route resolution in profile.js supporting aliases (#/ & #/about, #/projects & #/portfolio).

Interactive Portfolio & Validated Contact System:

Filterable project showcase (frontend, fullstack, interface) with automatic featured project previews on the landing view.

Schema-validated contact form powered by Formik and Yup, sending messages via EmailJS with automatic mailto: fallback and direct social links.

Responsive Dark Theme & Motion Design:

Custom dark palette tokens (canvas, surface, cream, mist, gold) defined under @theme in src/index.css, pairing Fraunces display typography with Manrope UI text.

Smooth pathname-keyed route transitions with Framer Motion and adaptive layout switching between a 300px sticky desktop sidebar and a stacked mobile header with wrapping pill navigation.

Tech Stack

UI Library: React 19

Routing: React Router 7 (Hash History)

Styling: Tailwind CSS v4 (@tailwindcss/vite)

Animations: Framer Motion

Icons: Lucide React

Forms & Validation: Formik & Yup

Email Integration: EmailJS (emailjs-com)

Build & Deployment: Vite 6 & gh-pages

Project Structure

src/
├── app/
│   ├── App.jsx              # Root application wrapper & router mount
│   └── router.jsx           # Centralized hash route definitions
├── features/
│   ├── shell/               # Persistent layout frame around every route
│   │   ├── components/      # Sticky profile sidebar, nav, boot screen, page transitions
│   │   └── data/profile.js  # Identity, contact details, socials & active nav rules
│   ├── about/               # Professional positioning, services & featured work
│   ├── projects/            # Filterable project showcase & case cards
│   ├── resume/              # Education, work experience & categorized skills
│   ├── contact/             # Formik + Yup validated EmailJS form & direct links
│   └── not-found/           # 404 fallback route
├── shared/
│   └── components/          # Reusable UI primitives (SectionHeading)
├── assets/                  # Static avatar & Vite-fingerprinted project screenshots
├── index.css                # Tailwind v4 @theme design tokens & typography
└── main.jsx                 # Application entry point


