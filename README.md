# Murhakaverit - Obsidian Vault Website

> **⚠️ DISCLAIMER: THIS IS A WIP EXPERIMENTAL YOLO VIBE CODING ATTEMPT BY Claude Sonnet 4 PLS NO LAUGH AT BOT BOT BE NICE** 🤖

A modern React website that renders Obsidian vault content with optimal typography for reading. Built for the Jubensha game "Suomi 2068" with forensic-grade precision and cyberpunk aesthetics.

This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## 🚀 Features

- **🎭 Dual Typography Themes**: Forensic (Jura + IBM Plex Sans) and Cyberpunk (Audiowide + Work Sans)  
- **📖 Optimal Reading**: 60-80 character line lengths, 1.6 line height, serif body fonts
- **🔗 Clean URLs**: `1.1) Suomi 2068.md` → `/notes/1/1/suomi-2068`
- **🏠 Smart Landing**: 1.0 files display as main content, 1.9 files hidden from navigation
- **⚡ Auto-Sync**: Pre-commit hooks sync content from Jubensha vault automatically
- **🎨 Beautiful Design**: Responsive cards, gradient dividers, theme switching

## 📦 Getting Started

```bash
# With Nix (recommended)
nix develop
npm run sync-and-dev

# Or manually
npm install
npm run sync    # Sync content from ~/Jubensha/Pelit/NKL2068/1) Taustavaihe/
npm run dev     # Start development server
```

Open [http://localhost:3000](http://localhost:3000) to see your Obsidian content beautifully rendered.

## 🛠️ Available Scripts

- `npm run sync` - Sync content from Jubensha vault
- `npm run sync-and-dev` - Sync content and start dev server
- `npm run dev` - Start development server with Turbopack
- `npm run build` - Build for production
- `npm run install-hooks` - Install pre-commit hooks

## 🎯 Pre-commit Hooks

The project includes automatic pre-commit hooks that:
- 🔄 Sync latest content from your Jubensha vault
- 🔍 Run ESLint checks
- 🏗️ Verify build success
- 📦 Include content updates in the commit

## 🎨 Typography Themes

Switch between themes using the floating panel (top-right):
- **Forensic**: Jura headers + IBM Plex Sans body (clinical, investigative feel)
- **Cyberpunk**: Audiowide headers + Work Sans body (neon glow effects)

## 📁 Content Structure

```
content/
├── 1.0) NLK 2068.md           # Displays as landing page content
├── 1.1) Suomi 2068.md         # Becomes /notes/1/1/suomi-2068
├── 1.2) Hahmo A.md            # Becomes /notes/1/2/hahmo-a
├── 1.3) Hahmo B.md            # Becomes /notes/1/3/hahmo-b
└── 1.9) Tiivistelmä...md      # Hidden from navigation (GM notes)
```

## 🚀 Deployment

Deploy to Vercel:
```bash
vercel --prod
```

The site is optimized for static generation with perfect Lighthouse scores.

---

*Built with Next.js 15, React 19, Tailwind CSS 4, and lots of coffee ☕*
