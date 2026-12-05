export type Lang = "zh" | "en";

export const translations = {
  zh: {
    nav: {
      projects: "開發作品",
      timeline: "成長時間軸",
      roadmap: "未來藍圖",
      terminal: "互動終端機",
      promo: "官方宣傳片",
      badge: "7TH GRADE DEV",
    },
    hero: {
      pill: "國一全端開發者 ・ 學業與程式雙棲",
      greeting: "你好，我是 ",
      ctaPrimary: "體驗 EatsPOS 點餐系統",
      ctaCopy: "複製聯絡信箱",
      ctaCopied: "已複製 Email！",
      skillsTitle: "技術武器庫",
      skillsDesc: "從前端介面動畫到後端 API 串接與雲端部署，獨立打造完整應用。",
      scrollHint: "Scroll Down to Explore",
    },
    projects: {
      title: "精選開發作品",
      subtitle: "從實際需求出發，獨立設計與上線的全端應用",
      tag: "3D INTERACTIVE CARDS",
    },
    timeline: {
      title: "開發與學習里程碑",
      subtitle: "一步步累積技術實力與學業成就的成長軌跡",
      items: [
        {
          period: "里程碑 01 ・ 啟程",
          title: "踏入全端網頁開發世界",
          description:
            "開始自學現代前端與後端技術，熟悉 Next.js、React 與 TypeScript，培養從零到一獨立解決問題的工程思維。",
          tag: "Self-Taught",
        },
        {
          period: "里程碑 02 ・ 自動化串接",
          title: "打造 LINE 官方帳號即時推播工具",
          description:
            "串接 LINE Messaging API，實現從網頁表單直接觸發官方帳號自動發送通知的功能，將程式能力應用於日常通訊自動化。",
          tag: "LINE API",
        },
        {
          period: "里程碑 03 ・ 產品上線",
          title: "獨立開發並部署 EatsPOS 點餐系統",
          description:
            "設計完整的線上點餐與 POS 結算介面，克服前後端資料流挑戰，成功部署至 Vercel 雲端平台（eatspos.vercel.app）。",
          tag: "Full-Stack",
        },
        {
          period: "里程碑 04 ・ 雙棲突破",
          title: "升上國一 ・ 第一次段考班排 1 / 校排 34",
          description:
            "在持續維護與精進程式專案的同時，兼顧國中課業表現，於國一第一次段考拿下全班第 1 名、全校第 34 名的佳績。",
          tag: "Academic & Code",
        },
      ],
    },
    roadmap: {
      title: "目標與未來藍圖",
      subtitle: "從國一到國三的技術進化與競賽規劃",
      tag: "FUTURE ROADMAP",
      inProgress: "進行中",
      planned: "規劃中",
    },
    strengths: {
      title: "我的開發與學習哲學",
      subtitle: "保持好奇心、動手做出真正有用的作品",
      items: [
        {
          title: "高效時間管理與自律",
          desc: "在課業與程式開發之間取得平衡，證明寫程式與保持頂尖學業成績可以相輔相成。",
        },
        {
          title: "從想法到上線的執行力",
          desc: "不只停留在練習語法，而是真正做出能解決問題的點餐系統與 LINE 自動化工具並部署上線。",
        },
        {
          title: "現代化全端技術視野",
          desc: "熟練運用 Next.js、Tailwind CSS、Framer Motion 與外部 API 串接，打造流暢互動體驗。",
        },
      ],
    },
    terminal: {
      title: "互動式開發者終端機",
      subtitle: "輸入指令或點擊快捷標籤，解鎖更多技術細節與隱藏彩蛋",
      tag: "INTERACTIVE SHELL",
    },
    promo: {
      title: "官方宣傳片",
      subtitle: "3D 空間運鏡實錄，一覽賽博極光視覺與核心功能亮點",
      tag: "OFFICIAL PROMO",
      mute: "點擊開啟音效",
      unmute: "音效已開啟",
    },
    likeBox: {
      badge: "INTERACTIVE APPLAUSE",
      title: "喜歡這個作品集嗎？",
      subtitle: "點擊下方按鈕送出賽博能量，幫我累積開發動力！",
      button: "送出賽博能量",
      likedToast: "+1 能量已送達！感謝支持 ⚡",
    },
    footer: {
      title: "想進一步交流程式開發或體驗作品嗎？",
      subtitle:
        "歡迎直接點選上方專案連結體驗我的「EatsPOS 點餐系統」，或複製我的聯絡信箱與我聯繫！",
      ctaPrimary: "前往 EatsPOS 點餐系統",
      ctaCopy: "複製聯絡信箱",
      ctaCopied: "已複製聯絡信箱！",
    },
  },
  en: {
    nav: {
      projects: "Projects",
      timeline: "Timeline",
      roadmap: "Roadmap",
      terminal: "Terminal",
      promo: "Promo Video",
      badge: "7TH GRADE DEV",
    },
    hero: {
      pill: "7th Grade Full-Stack Developer ・ Code & Academics",
      greeting: "Hi, I'm ",
      ctaPrimary: "Launch EatsPOS System",
      ctaCopy: "Copy Email",
      ctaCopied: "Email Copied!",
      skillsTitle: "Tech Arsenal",
      skillsDesc:
        "Building complete applications from interactive UI animations to backend APIs and cloud deployment.",
      scrollHint: "Scroll Down to Explore",
    },
    projects: {
      title: "Featured Projects",
      subtitle: "Real-world full-stack applications designed and deployed from scratch",
      tag: "3D INTERACTIVE CARDS",
    },
    timeline: {
      title: "Dev & Learning Milestones",
      subtitle: "Step-by-step growth across software engineering and academics",
      items: [
        {
          period: "Milestone 01 ・ Ignition",
          title: "Entered Full-Stack Web Development",
          description:
            "Started self-learning modern web technologies including Next.js, React, and TypeScript, building strong zero-to-one problem-solving skills.",
          tag: "Self-Taught",
        },
        {
          period: "Milestone 02 ・ Automation",
          title: "Built LINE Official Account Push Notifier",
          description:
            "Integrated LINE Messaging API to trigger automated push notifications directly from web forms for seamless communication.",
          tag: "LINE API",
        },
        {
          period: "Milestone 03 ・ Launch",
          title: "Engineered & Deployed EatsPOS Ordering System",
          description:
            "Architected an end-to-end online ordering and POS checkout system, overcoming data-flow challenges and deploying on Vercel.",
          tag: "Full-Stack",
        },
        {
          period: "Milestone 04 ・ Dual Excellence",
          title: "7th Grade ・ Rank #1 in Class / #34 in School",
          description:
            "Balanced active software development with junior high academics, achieving 1st in class and 34th in the entire grade on the first midterm.",
          tag: "Academic & Code",
        },
      ],
    },
    roadmap: {
      title: "Goals & Future Roadmap",
      subtitle: "Technical evolution and competition plans from 7th to 9th grade",
      tag: "FUTURE ROADMAP",
      inProgress: "In Progress",
      planned: "Planned",
    },
    strengths: {
      title: "Engineering & Learning Philosophy",
      subtitle: "Stay curious and build products that genuinely solve problems",
      items: [
        {
          title: "Disciplined Time Management",
          desc: "Balancing coursework and software engineering, proving coding and top academic performance fuel each other.",
        },
        {
          title: "Idea-to-Production Execution",
          desc: "Going beyond tutorials to ship real-world tools like EatsPOS and LINE automation bots to production.",
        },
        {
          title: "Modern Full-Stack Vision",
          desc: "Crafting fluid user experiences with Next.js, Tailwind CSS, Framer Motion, and third-party API integrations.",
        },
      ],
    },
    terminal: {
      title: "Interactive Developer Shell",
      subtitle: "Run commands or click quick tags to unlock tech specs and hidden Easter eggs",
      tag: "INTERACTIVE SHELL",
    },
    promo: {
      title: "Official Promo Video",
      subtitle: "3D spatial camera showcase featuring Cyber-Aurora visuals and core highlights",
      tag: "OFFICIAL PROMO",
      mute: "Unmute Audio",
      unmute: "Audio On",
    },
    likeBox: {
      badge: "INTERACTIVE APPLAUSE",
      title: "Enjoying This Portfolio?",
      subtitle: "Tap the button below to send cyber energy and fuel my next build!",
      button: "Send Cyber Energy",
      likedToast: "+1 Energy Sent! Thanks for the support ⚡",
    },
    footer: {
      title: "Want to Talk Code or Try Out My Projects?",
      subtitle:
        "Feel free to explore my EatsPOS ordering system above or copy my email to get in touch!",
      ctaPrimary: "Try EatsPOS System",
      ctaCopy: "Copy Contact Email",
      ctaCopied: "Contact Email Copied!",
    },
  },
};