# 📊 GitStats Studio

A self-hosted GitHub profile README card generator built with Next.js. It helps you create elegant, themeable SVG cards for stats, streaks, achievements, contribution graphs, pinned repos, and tech stacks for your profile README.

![GitStats Banner](https://img.shields.io/badge/GitStats-v2.0_Studio-38bdf8?style=for-the-badge&logo=github)
![Themes](https://img.shields.io/badge/Themes-10%2B_Palettes-bd93f9?style=for-the-badge)
![Styles](https://img.shields.io/badge/Styles-6_Layouts-ff79c6?style=for-the-badge)
![Access](https://img.shields.io/badge/Access-Star_%26_PR_Required-10b981?style=for-the-badge)

---

## ✨ What this project does

GitStats Studio is a modern card studio for GitHub profiles. It ships with:

- A live browser UI to generate custom cards
- 10+ color themes and 6 layout styles
- SVG-based card generation for README embedding
- Support for profile stats, streaks, contribution graphs, achievements, tech stack, pinned repos, and top repos
- Easy self-hosting via Next.js + Vercel
- Whitelist flow for controlled access

---

## 🔒 Access policy

> [!IMPORTANT]
> This deployment is restricted and is not open to everyone by default.

To get access:

1. Star this repository
2. Open a pull request adding your GitHub username to [USERS.md](./USERS.md)
3. Wait for approval and merge

Users who have not starred the repository may have their PR closed automatically.

---

## 🎨 Available themes

The following themes are supported through the `theme` parameter:

- `default`
- `dracula`
- `nord`
- `cyberpunk`
- `synthwave`
- `emerald`
- `sunset`
- `tokyonight`
- `glass`
- `light`

## 🧩 Available styles

The following layout styles are supported through the `style` parameter:

- `classic`
- `modern`
- `sleek`
- `minimal`
- `cyber`
- `compact`

---

## 📦 API endpoints

### Profile stats
```md
![GitHub Stats](https://your-domain.vercel.app/api/stats?username=YOUR_USERNAME&theme=dracula&style=modern)
```

### Top languages
```md
![Top Languages](https://your-domain.vercel.app/api/top-langs?username=YOUR_USERNAME&theme=cyberpunk&style=sleek)
```

### Contribution streak
```md
![GitHub Streak](https://your-domain.vercel.app/api/streak?username=YOUR_USERNAME&theme=synthwave&style=classic)
```

### Pinned repository
```md
![Pinned Repo](https://your-domain.vercel.app/api/pin?username=YOUR_USERNAME&repo=YOUR_REPO&theme=emerald&style=modern)
```

### Top repositories
```md
![Top Repos](https://your-domain.vercel.app/api/top-repos?username=YOUR_USERNAME&limit=5&theme=sunset&style=classic)
```

### Contributions graph
```md
![Contributions](https://your-domain.vercel.app/api/contributions?username=YOUR_USERNAME&theme=emerald&style=modern)
```

### Achievements
```md
![Achievements](https://your-domain.vercel.app/api/achievements?username=YOUR_USERNAME&theme=dracula&style=modern)
```

### Tech stack
```md
![Tech Stack](https://your-domain.vercel.app/api/tech-stack?i=react,nextjs,tailwind,nodejs,git,github&theme=cyberpunk&style=sleek)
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
