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
    github: "https://github.com/aaron774900-beep",
    linkedin: "https://eatspos.vercel.app/",
  },
  achievements: [
    {
      label: "第一次段考班級排名",
      value: "第 1 名",
      prefix: "第 ",
      numValue: 1,
      suffix: " 名",
      direction: "down" as const,
    },
    {
      label: "第一次段考全校排名",
      value: "第 34 名",
      prefix: "第 ",
      numValue: 34,
      suffix: " 名",
      direction: "down" as const,
    },
    {
      label: "獨立開發代表作",
      value: "2+ 全端專案",
      prefix: "",
      numValue: 2,
      suffix: "+ 全端專案",
      direction: "up" as const,
    },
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
      link: "https://line-dev-6666-one.vercel.app/",
    },
  ],
  roadmap: [
    {
      period: "國一階段（現在進行式）",
      status: "in-progress" as const,
      title: "全端實戰與學業雙軌並進",
      description:
        "持續迭代 EatsPOS 點餐系統與 LINE 推播工具的穩定度，並維持段考班排前茅與校排前 35 名。",
      tags: ["EatsPOS v2", "Next.js 16", "學業保持"],
    },
    {
      period: "國二階段（中期目標）",
      status: "upcoming" as const,
      title: "演算法競賽與校園實用工具開發",
      description:
        "系統性練習 C++ / Python 資料結構與演算法，備戰資訊奧林匹亞（TOI）初選，並開發適合國中生的班級小工具。",
      tags: ["演算法競賽", "C++ / Python", "校園應用"],
    },
    {
      period: "國三與未來（長期藍圖）",
      status: "goal" as const,
      title: "AI 整合應用與黑客松挑戰",
      description:
        "將大型語言模型（LLM）與即時語音技術融入自研系統，參與青少年黑客松並打造能服務真實使用者的開源專案。",
      tags: ["AI Agent", "Hackathon", "Open Source"],
    },
  ],
};