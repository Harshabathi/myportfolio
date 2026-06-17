<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6" />
</div>

# Harsha Vardhan Bathi - Personal Portfolio

A premium, interactive personal portfolio website designed for Harsha Vardhan Bathi, an IIT Patna Mechanical Engineer and full-stack web developer. Features modern aesthetics, interactive components, responsive sections, and advanced visualizations (including a real-time heat simulation).

🔗 **Live Link:** [https://harsha-bathi-portfolio.web.app](https://harsha-bathi-portfolio.web.app)

---

## 🛠️ Tech Stack

This project is built using a modern, performant, and premium web development stack:

*   **Frontend Library:** [React 19](https://react.dev/)
*   **Language:** [TypeScript](https://www.typescriptlang.org/) (for strong type safety)
*   **Build Tool & Dev Server:** [Vite 6](https://vite.dev/) (fast and optimized builds)
*   **Styling & Layout:** [Tailwind CSS v4](https://tailwindcss.com/) (using the new `@tailwindcss/vite` plugin for fast styling)
*   **Animations:** [Motion](https://motion.dev/) (smooth micro-interactions, page transitions, and hover effects)
*   **Icons:** [Lucide React](https://lucide.dev/) (clean vector iconography)
*   **AI Integration:** [@google/genai](https://github.com/google/generative-ai-js) (Google Gen AI SDK for AI capabilities)
*   **Deployment:** [Firebase Hosting](https://firebase.google.com/docs/hosting) (reliable and fast CDN)

---

## 📂 Project Structure

```text
myportfolio/
├── .antigravity/        # Project development session logs
├── assets/              # Custom design assets & documentation files
├── src/                 # Application source code
│   ├── components/      # Reusable React components
│   │   ├── About.tsx           # Biography and introduction
│   │   ├── Achievements.tsx    # Awards, publications, and accomplishments
│   │   ├── Contact.tsx         # Contact form and social links
│   │   ├── Education.tsx       # Timeline of academic background
│   │   ├── Footer.tsx          # Copyright and bottom links
│   │   ├── HeatSimulation.tsx  # Dynamic interactive 2D heat simulation canvas
│   │   ├── Hero.tsx            # Main landing section with CTA
│   │   ├── Navbar.tsx          # Interactive responsive navigation bar
│   │   ├── Projects.tsx        # Grid showcasing software & engineering projects
│   │   └── Skills.tsx          # Category-wise listing of technologies & tools
│   ├── data.ts          # Central repository for all text, lists, and content
│   ├── types.ts         # TypeScript interface definitions
│   ├── App.tsx          # Main layout and composition component
│   ├── index.css        # Global CSS imports and Tailwind directives
│   ├── main.tsx         # Application entry point
│   ├── profile.jpg      # Profile photo
│   └── vite-env.d.ts    # Vite environment type declarations
├── .env.example         # Template for environment variables
├── .firebaserc          # Firebase project selection configuration
├── firebase.json        # Firebase Hosting deployment settings
├── index.html           # HTML template container
├── metadata.json        # Application metadata configurations
├── package.json         # NPM package dependencies and configuration scripts
├── tsconfig.json        # TypeScript compiler configurations
├── vite.config.ts       # Vite configuration file
└── README.md            # Project documentation (this file)
```

---

## 🚀 Running Locally

Follow these steps to run the application on your local machine:

### Prerequisites
Make sure you have [Node.js](https://nodejs.org/) installed (version 18+ is recommended).

### Steps
1.  **Clone/Download the repository** and open the folder.
2.  **Install dependencies:**
    ```bash
    npm install
    ```
3.  **Setup Environment Variables:**
    Duplicate the `.env.example` file and name it `.env.local` (or `.env`), then fill in your keys:
    ```bash
    GEMINI_API_KEY=your_gemini_api_key_here
    ```
4.  **Run the local development server:**
    ```bash
    npm run dev
    ```
    Open your browser and navigate to the local address displayed in the console (usually `http://localhost:3000`).

---

## 📦 Building and Deploying

To compile the production-ready assets and host it yourself:

### Build
Generate a highly-optimized production bundle in the `dist` directory:
```bash
npm run build
```

### Deploy to Firebase
If you have Firebase CLI installed and configured:
```bash
firebase deploy
```