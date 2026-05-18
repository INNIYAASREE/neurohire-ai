# NeuroHire AI — Mock Interview Platform

> An AI-powered mock interview platform built with React + Vite. Practice behavioral, technical, HR, and leadership interviews with instant AI feedback.

![NeuroHire AI](https://img.shields.io/badge/NeuroHire-AI%20Interviews-00D4FF?style=for-the-badge)
![React](https://img.shields.io/badge/React-18-61DAFB?style=for-the-badge&logo=react)
![Vite](https://img.shields.io/badge/Vite-5-646CFF?style=for-the-badge&logo=vite)

## Features

- 🧠 **4 Interview Types** — Behavioral, Technical, HR, Leadership
- 📊 **Real-time AI Scoring** — Clarity, Relevance, Structure, Confidence, Depth
- 🎙️ **Voice Simulation** — Simulated recording with waveform animation
- 📈 **Progress Dashboard** — Radar charts, bar charts, session history
- 📚 **Question Bank** — 22 curated questions with coaching tips
- 🏆 **Results Report** — Detailed breakdown with improvement suggestions
- 🌙 **Dark Theme** — Cyberpunk-inspired design system

## Tech Stack

| Tool | Purpose |
|------|---------|
| React 18 | UI framework |
| React Router v6 | Client-side routing |
| Vite | Build tool & dev server |
| Recharts | Data visualization |
| Framer Motion | Animations |
| Lucide React | Icons |
| CSS Modules | Scoped styling |

## Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

```bash
# Clone the repo
git clone https://github.com/yourusername/neurohire-ai.git
cd neurohire-ai

# Install dependencies
npm install

# Start dev server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) to see it running.

## Project Structure

```
neurohire-ai/
├── src/
│   ├── components/
│   │   ├── Layout.jsx          # Sidebar + nav shell
│   │   └── Layout.module.css
│   ├── pages/
│   │   ├── Landing.jsx         # Home / marketing page
│   │   ├── Dashboard.jsx       # Stats, history, quick start
│   │   ├── Interview.jsx       # Live interview session
│   │   ├── Practice.jsx        # Question bank browser
│   │   └── Results.jsx         # Post-session results
│   ├── data/
│   │   └── mockData.js         # Questions + AI feedback logic
│   ├── App.jsx                 # Router setup
│   ├── main.jsx                # Entry point
│   └── index.css              # Global styles + design tokens
├── public/
│   └── favicon.svg
├── index.html
├── vite.config.js
├── package.json
└── vercel.json
```

## Deploying to Vercel

### Option 1 — Vercel CLI
```bash
npm i -g vercel
vercel
```

### Option 2 — GitHub + Vercel Dashboard
1. Push to GitHub
2. Go to [vercel.com](https://vercel.com) → New Project
3. Import your repo
4. Vercel auto-detects Vite — click **Deploy**

The `vercel.json` is already configured for SPA routing.

## Pushing to GitHub

```bash
git init
git add .
git commit -m "feat: initial NeuroHire AI project"
git branch -M main
git remote add origin https://github.com/yourusername/neurohire-ai.git
git push -u origin main
```

## Pages & Routes

| Route | Page |
|-------|------|
| `/` | Landing — hero, features, testimonials |
| `/dashboard` | Dashboard — stats, radar chart, recent sessions |
| `/practice` | Practice — question bank with filters |
| `/interview/:type` | Interview — live Q&A with AI scoring |
| `/results/:id` | Results — detailed feedback report |

## Customization

To add your own questions, edit `src/data/mockData.js`:

```js
export const QUESTION_BANKS = {
  behavioral: [
    {
      id: 'b7',
      question: "Your question here?",
      tip: "Coaching tip here.",
      tags: ['Tag1', 'Tag2']
    },
    // ...
  ]
}
```

To connect a real AI backend, replace `generateAIFeedback()` in `mockData.js` with an API call to OpenAI, Anthropic, or your own endpoint.

## License

MIT — feel free to use, modify, and deploy.

---

Built with ❤️ using React + Vite
