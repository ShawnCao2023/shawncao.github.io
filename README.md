# Xiaoxu Cao — personal website

Personal academic website using the profile, section and design styles adapted from [Astro Scholar](https://github.com/mychiffonn/website) (Apache-2.0, see LICENSE-Astro-Scholar), with system fonts for Latin and Chinese text, built with [AstroPaper](https://github.com/satnaing/astro-paper) and Astro.

## Project structure

```text
shawncao.github.io/
├── public/
│   ├── favicon.svg       # 网站图标
│   ├── profile.png       # 个人头像
│   └── files/            # 论文 PDF
│
├── src/
│   ├── assets/           # 需要编译处理的资源
│   ├── components/       # 页面组件
│   ├── content/          # 博客、个人介绍、CV
│   ├── data/             # 论文、工作经历数据
│   ├── layouts/          # 页面布局
│   ├── pages/            # 页面和路由
│   ├── styles/           # 字体、颜色、样式
│   └── utils/            # 工具函数
│
└── dist/                 # 自动生成的最终网站
```

## Editing the site

| Content                                            | Where to edit                                                                         |
| -------------------------------------------------- | ------------------------------------------------------------------------------------- |
| Name, ResearchGate, social links and site metadata | `astro-paper.config.ts`                                                               |
| Homepage introduction and about page               | `src/content/pages/about.md`                                                          |
| Profile photo, headline and contact details        | `public/profile.png` and `src/components/Profile.astro`                               |
| Homepage experience                                | `src/data/experience.ts` (newest first, the first role also appears beside the photo) |
| Full CV                                            | `src/content/pages/cv.md`                                                             |
| Publications                                       | `src/data/publications.ts` (newest first, the first two appear on the homepage)       |
| Blog posts                                         | `src/content/posts/` (set `draft: true` to hide a post)                               |

Keep publication slugs stable to preserve existing links. Place local papers in `public/files/` and use a path such as `files/paper.pdf` for `localPaper`.

The shared header, footer and snowfall are rendered by `src/layouts/Layout.astro`. Fonts, colors and spacing live in `src/styles/theme.css`.

## Local preview

Requirements: Node.js 22.12 or newer and pnpm.

```bash
pnpm install
pnpm dev
```

Open <http://localhost:4321/shawncao.github.io/>.

## Production checks

```bash
pnpm run format:check
pnpm run lint
pnpm run build
pnpm preview
```

The production preview uses the same base path as GitHub Pages. Open <http://localhost:4321/shawncao.github.io/> unless the terminal prints a different port.

## Deployment

Merging to `master` triggers `.github/workflows/deploy.yml`. In the repository's GitHub Pages settings, the source must be set to **GitHub Actions**.

The site is configured for <https://shawncao2023.github.io/shawncao.github.io/>.

## Theme license

AstroPaper is used under the MIT License. See [LICENSE](LICENSE).
