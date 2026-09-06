# 📊 GitStats Studio

A self-hosted GitHub profile README card generator built with Next.js. It helps you create elegant, themeable SVG cards for stats, developer ranks, streaks, coding habits, achievements, contribution graphs, trophies, typing banners, pinned repos, and tech stacks for your profile README.

![GitStats Banner](https://img.shields.io/badge/GitStats-v3.0_Studio-38bdf8?style=for-the-badge&logo=github)
![Themes](https://img.shields.io/badge/Themes-24%2B_Palettes-bd93f9?style=for-the-badge)
![Styles](https://img.shields.io/badge/Styles-7_Layouts-ff79c6?style=for-the-badge)
![Widgets](https://img.shields.io/badge/Widgets-12_Endpoints-10b981?style=for-the-badge)

---

## ✨ What this project does

GitStats Studio is a modern card studio for GitHub profiles. It ships with:

- **Interactive Card Studio & Full README Composer:** Customize individual widgets or compose an entire profile README suite in one click.
- **12 Dynamic SVG Card Endpoints:** Profile stats, developer ranks, coding habits, trophies, typing banners, streaks, contribution heatmap, tech stack, pinned repo, top repos, achievements.
- **24+ Curated Themes & Live Custom Color Pickers:** Dracula, Cyberpunk, Nord, Catppuccin Mocha/Latte, One Dark, Rosé Pine, Gruvbox, Moonlight, Aurora, Matrix, and more.
- **Direct Asset Export:** One-click SVG and @2x Retina PNG download via client-side canvas rasterization.
- **Multi-PAT Token Load Balancing:** Automatic token rotation for high rate-limit resilience.

---

## 🔒 Access policy

> [!IMPORTANT]
> This deployment is restricted and is not open to everyone by default.

To get access:

1. Star this repository
2. Open a pull request adding your GitHub username to [USERS.md](./USERS.md)
3. Wait for approval and merge

---

## 🎨 Available themes

The following 24+ themes are supported through the `theme` parameter:

`default`, `dracula`, `nord`, `cyberpunk`, `synthwave`, `emerald`, `sunset`, `tokyonight`, `glass`, `light`, `catppuccin-mocha`, `catppuccin-latte`, `one-dark`, `rose-pine`, `gruvbox-dark`, `moonlight`, `hyper-neon`, `midnight-blue`, `aurora`, `matrix-green`, `blood-orange`, `cobalt`, `solarized-dark`, `monokai`.

## 🧩 Available styles

`modern`, `sleek`, `cyber`, `classic`, `minimal`, `compact`.

---

## 📦 API endpoints

### 1. Developer Rank & Score
```md
![Developer Rank](https://your-domain.vercel.app/api/rank?username=YOUR_USERNAME&theme=dracula&style=modern)
```

### 2. Profile stats
```md
![GitHub Stats](https://your-domain.vercel.app/api/stats?username=YOUR_USERNAME&theme=dracula&style=modern)
```

### 3. Diurnal Coding Habits
```md
![Coding Habits](https://your-domain.vercel.app/api/habits?username=YOUR_USERNAME&theme=tokyonight&style=modern)
```

### 4. Milestone Trophies
```md
![Trophies](https://your-domain.vercel.app/api/trophies?username=YOUR_USERNAME&theme=gruvbox-dark&style=modern)
```

### 5. Animated Typing Banner
```md
![Typing Banner](https://your-domain.vercel.app/api/typing?lines=Building+Next-Gen+Apps;Open+Source+Builder&theme=matrix-green)
```

### 6. Top languages
```md
![Top Languages](https://your-domain.vercel.app/api/top-langs?username=YOUR_USERNAME&theme=cyberpunk&style=sleek)
```

### 7. Contribution streak
```md
![GitHub Streak](https://your-domain.vercel.app/api/streak?username=YOUR_USERNAME&theme=synthwave&style=classic)
```

### 8. Pinned repository
```md
![Pinned Repo](https://your-domain.vercel.app/api/pin?username=YOUR_USERNAME&repo=YOUR_REPO&theme=emerald&style=modern)
```

### 9. Top repositories
```md
![Top Repos](https://your-domain.vercel.app/api/top-repos?username=YOUR_USERNAME&limit=5&theme=sunset&style=classic)
```

### 10. Contributions graph
```md
![Contributions](https://your-domain.vercel.app/api/contributions?username=YOUR_USERNAME&theme=emerald&style=modern)
```

### 11. Achievements
```md
![Achievements](https://your-domain.vercel.app/api/achievements?username=YOUR_USERNAME&theme=dracula&style=modern)
```

### 12. Tech stack
```md
![Tech Stack](https://your-domain.vercel.app/api/tech-stack?i=react,next,tailwind,nodejs,git,github,docker&theme=catppuccin-mocha&style=sleek)
```

---

## ⚙️ Common query parameters

| Parameter | Description | Example |
|---|---|---|
| `username` | GitHub username | `alrifatsabbir` |
| `theme` | Card color theme | `dracula`, `nord`, `cyberpunk` |
| `style` | Card layout style | `modern`, `sleek`, `classic` |
| `hide_border` | Hide outer border | `true` |
| `animate` | Enable floating pulse animation | `true` |
| `limit` | Number of repos to show | `5` |
| `repo` | Repository name for pinned repo | `GitStatsStudio` |
| `i` | Comma-separated skill list for tech stack cards | `react,nextjs,tailwind,nodejs` |

---

## 🛠️ Local development

```bash
npm install
cp .env.local.example .env.local
npm run dev
```

Then open:

```bash
http://localhost:3000
```

### Required environment variables

```bash
GITHUB_TOKEN=your_github_token
WHITELIST=alrifatsabbir
```

- `GITHUB_TOKEN` is used to query public GitHub data
- `WHITELIST` can be used to restrict access to specific usernames

---

## 🚀 Deploy on Vercel

1. Fork or push this repository to GitHub
2. Import the project in Vercel
3. Add environment variables:
   - `GITHUB_TOKEN`
   - `WHITELIST` (optional)
4. Deploy the project

---

## 📁 Project structure

```bash
app/
  api/          # Card generation endpoints
  page.js       # Studio builder UI
assets/
lib/            # Card and helper logic
public/         # Static files like favicon/logo
styles/
```

---

## 🤝 Contributing

Contributions are welcome. Please:

- Keep the project easy to self-host
- Preserve the card API compatibility
- Use the whitelist flow when adding access-related changes

---

## 📝 License

This project is distributed under the repository license. See [LICENSE.md](./LICENSE.md) for details.
