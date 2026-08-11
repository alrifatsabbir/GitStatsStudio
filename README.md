# 📊 GitStats Studio — Self-Hosted GitHub README Stat Cards

Transform your GitHub profile README with stunning, real-time SVG stat cards! Built with Next.js App Router for instant Vercel deployment with zero configuration.

![GitStats Banner](https://img.shields.io/badge/GitStats-v2.0_Studio-38bdf8?style=for-the-badge&logo=github)
![Themes](https://img.shields.io/badge/Themes-10%2B_Palettes-bd93f9?style=for-the-badge)
![Styles](https://img.shields.io/badge/Styles-6_Layouts-ff79c6?style=for-the-badge)
![Access](https://img.shields.io/badge/Access-Star_%26_PR_Required-10b981?style=for-the-badge)

---

## 🔒 Access Policy & Whitelist Criteria

> [!IMPORTANT]
> **This service is restricted and NOT open to everyone by default.**
> Only whitelisted users can generate stat cards using this deployment.

### How to Get Whitelisted & Use This Service:

To request access to use these stat cards on your GitHub profile:

1. ⭐ **Star this repository** on GitHub.
2. 🔀 **Create a Pull Request (PR)** adding your GitHub username to the [`USERS.md`](./USERS.md) file.
3. ⏳ **Wait for Approval**: Once your Pull Request is reviewed and merged by the repository owner, your card access will be enabled!

> [!NOTE]
> Pull Requests from accounts that have not starred the repository will be closed automatically.

---

## 🎨 Themes & Layout Styles

### Available Color Themes (`theme` query parameter):
* `dracula` — Vampire dark slate with neon pink & purple accents
* `cyberpunk` — Cyber midnight black with hot pink & electric yellow
* `nord` — Frost arctic slate with icy turquoise
* `synthwave` — Sunset gradient with neon magenta & sky blue
* `emerald` — Matrix forest dark with emerald jade glow
* `sunset` — Twilight rose gold with warm peach accent
* `tokyonight` — Tokyo navy with violet and cyan highlights
* `glass` — Frosted dark glass gradient with subtle border glow
* `light` — Crisp modern light mode design
* `default` / `dark` — Classic deep slate navy with cyan highlights

### Available Layout Styles (`style` query parameter):
* `modern` — Metric card grid with floating stats boxes & vector icons
* `sleek` — Compact horizontal split layout with pill counters
* `cyber` — Sci-Fi HUD framing with bracket accents & status indicators
* `minimal` — Ultra-clean typography-driven minimal design
* `compact` — Single-line compact ribbon card
* `classic` — Standard structured grid with accent header bar

---

## 📦 API Endpoints & README Usage

### 1. Profile Stats Card
```md
![GitHub Stats](https://your-domain.vercel.app/api/stats?username=YOUR_USERNAME&theme=dracula&style=modern)
```

### 2. Top Languages Card
```md
![Top Languages](https://your-domain.vercel.app/api/top-langs?username=YOUR_USERNAME&theme=cyberpunk&style=sleek)
```

### 3. Contribution Streak Card
```md
![GitHub Streak](https://your-domain.vercel.app/api/streak?username=YOUR_USERNAME&theme=synthwave&style=classic)
```

### 4. Pinned Repository Card
```md
![Pinned Repo](https://your-domain.vercel.app/api/pin?username=YOUR_USERNAME&repo=YOUR_REPO&theme=emerald&style=modern)
```

### 5. Top Repositories Card
```md
![Top Repos](https://your-domain.vercel.app/api/top-repos?username=YOUR_USERNAME&limit=5&theme=sunset&style=classic)
```

---

## ⚙️ Custom Query Parameters

| Parameter | Description | Example Values |
|---|---|---|
| `username` | **Required**. GitHub username | `alrifatsabbir` |
| `theme` | Optional color theme | `dracula`, `nord`, `cyberpunk`, `synthwave`, `emerald`, `glass` |
| `style` | Optional layout style | `modern`, `sleek`, `cyber`, `minimal`, `compact`, `classic` |
| `hide_border` | Hide outer card border | `true` or `false` |
| `bg_color` | Custom background Hex color | `bg_color=0d1117` |
| `accent_color` | Custom accent Hex color | `accent_color=38bdf8` |

---

## 🛠️ Local Development & Self-Hosting

### 1. Run Locally
```bash
# 1. Clone repository & install dependencies
npm install

# 2. Configure environment variables
# Copy .env.local and add your GitHub token
GITHUB_TOKEN=your_personal_access_token
WHITELIST=alrifatsabbir

# 3. Start development server
npm run dev
```

Visit `http://localhost:3000` in your browser to open the interactive **Card Studio Builder**.

### 2. Deploy on Vercel
1. Fork or push this repository to your GitHub account.
2. Import the project into **Vercel**.
3. Set the Environment Variables:
   - `GITHUB_TOKEN`: GitHub Personal Access Token (*no scopes needed for public data*)
   - `WHITELIST`: Comma-separated usernames (*optional override*)
4. Click **Deploy**.

---

## 📝 License & Contributing

Contributions are welcome! Please ensure you star the repo before submitting access PRs to `USERS.md`.
