export const profileData = {
  name: "李長弘",
  englishName: "Chang-Hong Li",
  role: "國一全端開發者 / 學業與程式雙棲創作者",
  typedRoles: [
    "7th Grade Full-Stack Developer",
    "EatsPOS 點餐系統開發者",
    "LINE 官方帳號推播系統開發者",
    "第一次段考 班排 1 / 校排 34",
  ],
  bio: "嗨！我是李長弘，目前就讀國中一年級。除了在課業上保持頂尖表現（第一次段考班排 1、校排 34），更熱愛透過程式設計解決生活中的真實問題，獨立開發了「EatsPOS 智慧點餐系統」與「LINE 官方帳號自動推播工具」等全端應用。",
  email: "your.email@example.com", // 換成你的常用信箱
  socials: {
    github: "https://github.com/你的GitHub帳號",
    linkedin: "https://eatspos.vercel.app/",
  },
  achievements: [
    { label: "第一次段考班級排名", value: "第 1 名" },
    { label: "第一次段考全校排名", value: "第 34 名" },
    { label: "獨立開發代表作", value: "2+ 全端專案" },
  ],
  skills: [
    "Next.js",
    "React",
    "TypeScript",
    "Tailwind CSS",
    "Framer Motion",
    "LINE Messaging API",
    "Vercel 部署",
  ],
  projects: [
    {
      title: "EatsPOS 智慧點餐系統",
      description:
        "獨立設計與開發的線上點餐與 POS 管理系統，具備流暢的菜單瀏覽、購物車結算與訂單處理體驗，已正式部署於 Vercel 雲端平台。",
      tags: ["Next.js", "Full-Stack", "POS System", "Vercel"],
      link: "https://eatspos.vercel.app/",
    },
    {
      title: "LINE 官方帳號即時推播工具",
      description:
        "串接 LINE Messaging API 打造的網頁端訊息推播系統，使用者在網頁輸入內容後，即可自動透過 LINE 官方帳號即時發送通知，大幅簡化跨平台訊息傳遞流程。",
      tags: ["LINE Messaging API", "Webhook", "Next.js", "自動化推播"],
      link: "https://line-dev-6666-one.vercel.app/", // 這裡可以換成該作品的網址或 GitHub 專案連結
    },
  ],
};