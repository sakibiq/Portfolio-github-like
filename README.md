# MASTERJUDAH — Portfolio

> Phantom Programmer | Incognito Coder. Behind the screen, beyond the scene.

A GitHub README-inspired personal portfolio built with **Next.js 14**, **Tailwind CSS**, and **Framer Motion**.

---

## 🚀 Quick Deploy to Vercel

1. Push this repo to GitHub
2. Go to [vercel.com](https://vercel.com) → **New Project**
3. Import your GitHub repo
4. Click **Deploy** — done! Vercel auto-detects Next.js

---

## 💻 Local Development

```bash
# Install dependencies
npm install

# Start dev server
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000)

---

## 📁 Project Structure

```
├── app/
│   ├── layout.tsx        # Root layout + metadata
│   ├── page.tsx          # Main page
│   └── globals.css       # Global styles + CSS variables
├── components/
│   ├── ProfileSidebar.tsx
│   ├── HeroBanner.tsx
│   ├── SectionCard.tsx
│   ├── AboutSection.tsx
│   ├── GithubStats.tsx
│   ├── ToolsGrid.tsx
│   ├── RepoCards.tsx
│   ├── BadgeRow.tsx
│   ├── SupportSection.tsx
│   └── FooterScene.tsx
├── lib/
│   └── data.ts           # All portfolio data — edit this!
└── public/               # Static assets
```

---

## ✏️ Customization

All your personal data lives in **`lib/data.ts`** — edit that file to update:
- Name, username, links, email
- GitHub stats
- Languages & tools
- Repo cards
- Tech stack badges

---

## 🛠 Tech Stack

- [Next.js 14](https://nextjs.org/) — App Router
- [Tailwind CSS](https://tailwindcss.com/)
- [Framer Motion](https://www.framer.com/motion/)
- [Lucide React](https://lucide.dev/)
- Fonts: JetBrains Mono + Syne (Google Fonts)
