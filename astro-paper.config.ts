import { defineAstroPaperConfig } from "./src/types/config";

export default defineAstroPaperConfig({
  site: {
    url: "https://shawncao2023.github.io",
    title: "Xiaoxu Cao",
    description:
      "Xiaoxu Cao studies agentic AI systems for scientific discovery, drawing on a background in robotics and autonomous driving.",
    author: "Xiaoxu Cao",
    profile: "https://www.researchgate.net/profile/Xiaoxu-Cao",
    ogImage: "profile.png",
    lang: "en",
    timezone: "Asia/Shanghai",
    dir: "ltr",
  },
  posts: {
    perPage: 4,
    scheduledPostMargin: 15 * 60 * 1000,
  },
  features: {
    lightAndDarkMode: true,
    showBackButton: true,
  },
  socials: [
    {
      name: "github",
      url: "https://github.com/ShawnCao2023",
      linkTitle: "Xiaoxu Cao on GitHub",
    },
  ],
});
