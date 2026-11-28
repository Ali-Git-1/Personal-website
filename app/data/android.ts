export type AndroidType = "app" | "game";

export interface AndroidLocale {
  title: string;
  category: string;
  description: string;
}

export interface AndroidItem {
  id: string;
  type: AndroidType;
  image: string;
  icon: string;
  tags: string[];
  repoUrl: string;
  downloadUrl: string;
  marketUrl: string;
  isPublished: boolean;
  fa: AndroidLocale;
  en: AndroidLocale;
}

export const androidItems: AndroidItem[] = [
  {
    id: "calculator",
    type: "app",
    image: "/images/apps/calculator.png",
    icon: "",
    tags: [
      "Capacitor",
      "JavaScript",
      "HTML5",
      "vue.js",
      "CSS3",
      "Android Studio",
    ],
    repoUrl: "https://github.com/Ali-Git-1/App-Calculator",
    downloadUrl: "/downloads/calculator.apk",
    marketUrl: "#",
    isPublished: false,
    fa: {
      title: "ماشین حساب مدرن",
      category: "کاربردی / ابزارها",
      description:
        "اپلیکیشن ماشین حساب هوشمند با رابط کاربری مدرن و قابلیت محاسبه سریع عملیات ریاضی.",
    },
    en: {
      title: "Modern Calculator",
      category: "Utilities",
      description:
        "A smart calculator app with a modern interface and fast math operations.",
    },
  },
  {
    id: "puzzle",
    type: "game",
    image: "/icon.png",
    icon: "",
    tags: [
      "HTML",
      "CSS",
      "javascript",
      "vue.js",
      "Bootstrap",
      "Android Studio",
    ],
    repoUrl: "https://github.com/Ali-Git-1/Puzzle-game.git",
    downloadUrl: "/downloads/Game-Puzzle.apk",
    marketUrl: "https://myket.ir/app/com.ali.puzzle",
    isPublished: true,
    fa: {
      title: "پازل",
      category: "فکری",
      description:
        "یک بازی جذاب و باحال با عکس‌ها و استایل‌ها و مراحل متنوع طراحی شده برای سیستم‌عامل اندروید.",
    },
    en: {
      title: "Puzzle",
      category: "Brain game",
      description:
        "A fun puzzle game with varied images, styles and levels, built for Android.",
    },
  },
];
