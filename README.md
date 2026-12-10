# Portfolio · React + TypeScript

Personal portfolio built with **React 18, TypeScript and Vite**, with no external UI libraries.
It features an aurora background with a cursor-following spotlight, a typewriter effect, 3D-tilt project cards,
a skills marquee, scroll animations, and support for `prefers-reduced-motion`.

## 1. Personalize your info

Edit **only** `src/data.ts`: name, role, projects, skills, education and links.
Also update the `<title>` in `index.html`.

## 2. Run locally

```bash
npm install
npm run dev
```

## 3. Publish to GitHub Pages (automatic)

1. Create a GitHub repository (it can be `your-username.github.io` or any name).
2. Push the project to the `main` branch:
   ```bash
   git init
   git add .
   git commit -m "feat: portfolio"
   git branch -M main
   git remote add origin https://github.com/your-username/your-repo.git
   git push -u origin main
   ```
3. On GitHub: **Settings → Pages → Source: GitHub Actions**.
4. Every push to `main` deploys the site via `.github/workflows/deploy.yml`.

## Structure

```
src/
  data.ts       ← your content (the only file you need to edit)
  App.tsx       ← sections and components
  hooks.ts      ← useTyping, useReveal, useActiveSection
  styles.css    ← design and animations
```

## Ideas to stand out even more

- Add screenshots or a GIF of each project to the cards.
- Add real metrics (test coverage, load times, users).
- Write a solid README in each project repo and pin them on your GitHub profile.
