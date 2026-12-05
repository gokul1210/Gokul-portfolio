# Gokul S — Futuristic AI & Data Science Developer Portfolio

A production-quality, responsive personal portfolio website built for **Gokul S** (III Year B.Tech Artificial Intelligence and Data Science, Saveetha Engineering College, Expected Graduation 2028).

## Tech Stack

- **React 18** + **Vite**
- **Tailwind CSS** (`darkMode: 'class'`)
- **Framer Motion** (scroll reveal animations, interactive transitions, scroll progress indicator)
- **Lucide React** (vector icons)

## Key Features

- **Dark & Light Theme Toggle** persisted in `localStorage` with dynamic `theme-color` updates.
- **Interactive AI Hero Console** allowing visitors to switch between RAG Core, ML Engine, and Full-Stack execution flows.
- **Neural Particle & Cyber Grid Background** rendered smoothly on HTML5 Canvas with `prefers-reduced-motion` support.
- **Desktop-Only Custom Cursor** enabled exclusively on fine-pointer desktop devices (`(pointer: fine) and (hover: hover)`).
- **Filterable Skills & Projects** clearly distinguishing completed internship work (`Online Sports Website using Django`) from ongoing (`TrustRAG`) and concept (`AI Healthcare Insurance Fraud Detection`) projects, complete with an interactive **Project Architecture Preview Modal**.
- **Dedicated Sections** for Home, About Me, Technical Skills (without invented percentages), Projects, Experience (Retech Solutions Pvt. Ltd.), Leadership & Activities (SEC IDEA Lab Ambassador), Education, Achievements (editable placeholders), and Contact.
- **Scroll Progress Indicator**, **Back-to-Top Button**, **Initial Preloader**, **Responsive Mobile Drawer**, and **SEO & Accessibility Metadata**.

---

## Project Structure

```text
├── index.html                   # SEO meta tags, Google Fonts, SVG favicon
├── package.json                 # Project scripts and dependencies
├── tailwind.config.js           # Tailwind theme, darkMode, custom colors & fonts
├── postcss.config.js
├── vite.config.js
├── vercel.json                  # Vercel build & output configuration
└── src/
    ├── main.jsx
    ├── App.jsx                  # Root layout, theme state, preloader, sections
    ├── styles.css               # Tailwind layers, glassmorphism & CSS variables
    ├── data/
    │   └── portfolioData.js     # Centralized editable data (profile, projects, achievements)
    └── components/
        ├── Preloader.jsx
        ├── NeuralBackground.jsx
        ├── CustomCursor.jsx
        ├── ScrollProgress.jsx
        ├── BackToTop.jsx
        ├── Navbar.jsx
        ├── SectionHeading.jsx
        ├── Hero.jsx
        ├── About.jsx
        ├── Skills.jsx
        ├── Projects.jsx
        ├── ProjectModal.jsx
        ├── Experience.jsx
        ├── Education.jsx
        ├── Achievements.jsx
        ├── Contact.jsx
        └── Footer.jsx
```

---

## Installation & Local Setup

### Prerequisites
- **Node.js** (v18 LTS or newer) and **npm**
- **Git** (optional, for cloning/pushing)

### Run Using Terminal

1. Open your terminal in the project root directory.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the local development server:
   ```bash
   npm run dev
   ```
4. Open the local URL shown in the terminal (typically `http://localhost:5173`).

---

## How to Run Using VS Code

1. Open **Visual Studio Code**.
2. Click **File > Open Folder...** and select the `gokul-ai-portfolio` project folder.
3. Open the integrated terminal in VS Code via **Terminal > New Terminal** (or press `` Ctrl + ` `` on Windows/Linux, `` Cmd + ` `` on macOS).
4. Run `npm install` to install all packages listed in `package.json`.
5. Run `npm run dev` to launch the Vite development server.
6. Hold `Ctrl` (or `Cmd` on macOS) and click the `http://localhost:5173` link in the terminal to open the portfolio in your browser.
7. *(Optional)* Recommended VS Code extensions: **Tailwind CSS IntelliSense** and **ES7+ React/Redux/React-Native snippets**.

---

## Customizing Your Content

All personal links, project URLs, and achievement placeholders are centralized in [`src/data/portfolioData.js`](src/data/portfolioData.js):

- **`profile.email`**: Replace `gokuls.aidev@example.com` with your active email address.
- **`profile.github`**: Replace `https://github.com/` with your GitHub profile URL.
- **`projects[].githubUrl` & `projects[].demoUrl`**: Add your live repository and deployment links when ready, and set `isPlaceholderLinks: false`.
- **`achievementPlaceholders`**: Replace the structured placeholder cards with verified hackathons, certifications, and technical events.

> **Note on the Contact Form:** The contact form generates a pre-filled `mailto:` draft in the visitor's email client so it works without a backend. To handle submissions via an API in production, connect a form backend such as Formspree, EmailJS, or a custom serverless endpoint.

---

## Build & Deployment on Vercel

### Production Build Check
Verify the production bundle locally before deploying:
```bash
npm run build
npm run preview
```

### Option 1: Deploy via Vercel Dashboard (Recommended)
1. Push this project folder to a **GitHub** (or GitLab / Bitbucket) repository.
2. Go to [https://vercel.com](https://vercel.com) and sign in with your GitHub account.
3. Click **Add New... > Project** and import your portfolio repository.
4. Vercel automatically detects **Vite** (configured in `vercel.json`):
   - **Framework Preset:** `Vite`
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
5. Click **Deploy**. Your live portfolio URL will be generated in seconds, and every future `git push` to `main` will auto-deploy.

### Option 2: Deploy via Vercel CLI
1. Install the Vercel CLI globally:
   ```bash
   npm install -g vercel
   ```
2. Run inside the project root:
   ```bash
   vercel
   ```
3. Follow the prompts to link your account and project, then deploy to production with:
   ```bash
   vercel --prod
   ```
