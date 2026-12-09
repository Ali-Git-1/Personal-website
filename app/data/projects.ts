export interface ProjectSection {
  title: string;
  paragraphs?: string[];
  items?: string[];
}

export interface ProjectFaq {
  q: string;
  a: string;
}

export interface ProjectLocale {
  title: string;
  subtitle: string;
  description: string;
  intro: string[];
  sections: ProjectSection[];
  faq: ProjectFaq[];
}

export interface Project {
  id: string;
  featured: boolean;
  fa: ProjectLocale;
  en: ProjectLocale;
  tags: string[];
  images: string[];
  github: string;
  demo: string;
}

export const projects: Project[] = [
  {
    id: "monox",
    featured: true,
    fa: {
      title: "Monox | فروشگاه آنلاین پوشاک",
      subtitle: "یک تجربه فروشگاهی مدرن با Vue.js و Node.js",
      description:
        "فروشگاه اینترنتی تخصصی پوشاک با رابط کاربری مدرن و واکنش‌گرا، قابلیت جست‌وجو و فیلتر پیشرفته محصولات، مدیریت سبد خرید و علاقه‌مندی‌ها. این پروژه علاوه بر توسعه فرانت‌اند با Vue.js، شامل بک‌اند مبتنی بر Node.js و Express.js، پایگاه داده MongoDB، طراحی API و ساختار احراز هویت با شماره موبایل و کد یک‌بارمصرف است.",
      intro: [
        "Monox یک پروژه فروشگاه اینترنتی تخصصی در حوزه پوشاک است که با هدف پیاده‌سازی یک تجربه خرید ساده، سریع و کاربرپسند توسعه داده شده است. این پروژه تنها به طراحی رابط کاربری محدود نمی‌شود و ساختار آن شامل بخش‌های مختلف فرانت‌اند، بک‌اند و مدیریت اطلاعات محصولات است.",
        "در توسعه Monox تلاش شده است قابلیت‌هایی مانند نمایش و دسته‌بندی محصولات، جست‌وجو و فیلتر پیشرفته، مشاهده جزئیات هر محصول و مدیریت سبد خرید در کنار یک رابط کاربری واکنش‌گرا و ساختار نرم‌افزاری قابل توسعه پیاده‌سازی شوند.",
        "یکی از بخش‌های مهم این پروژه، توسعه بک‌اند با Node.js و Express.js و استفاده از MongoDB برای ساختاردهی و مدیریت داده‌هاست. همچنین ساختار احراز هویت مبتنی بر شماره موبایل و کد یک‌بارمصرف (OTP) در سمت سرور پیاده‌سازی شده است.",
        "Monox با رویکرد توسعه یک پروژه Full-Stack طراحی شده تا علاوه بر نمایش مهارت‌های طراحی و توسعه فرانت‌اند، توانایی پیاده‌سازی منطق سمت سرور، ارتباط با پایگاه داده و طراحی API را نیز نشان دهد.",
      ],
      sections: [
        {
          title: "فروشگاه و محصولات",
          items: [
            "نمایش محصولات در قالب کارت‌های فروشگاهی",
            "صفحه اختصاصی جزئیات هر محصول",
            "دسته‌بندی و مرتب‌سازی محصولات",
            "جست‌وجوی محصولات",
            "فیلتر محصولات بر اساس ویژگی‌هایی مانند رنگ، سایز و قیمت",
            "نمایش اطلاعات و تصاویر محصولات",
            "طراحی واکنش‌گرا برای موبایل، تبلت و دسکتاپ",
          ],
        },
        {
          title: "تجربه کاربری و خرید",
          items: [
            "مدیریت سبد خرید",
            "افزودن و حذف محصولات از علاقه‌مندی‌ها",
            "مدیریت وضعیت سبد خرید",
            "بخش حساب کاربری",
            "بخش سفارش‌ها و کیف پول در رابط کاربری پروژه",
          ],
        },
        {
          title: "معماری و بک‌اند",
          items: [
            "توسعه سرور با Node.js و Express.js",
            "طراحی ساختار REST API",
            "اتصال به MongoDB با استفاده از Mongoose",
            "تعریف ساختار داده و مدل محصولات",
            "پیاده‌سازی مسیر دریافت اطلاعات محصولات",
            "ایجاد مسیرهای درخواست و تأیید کد یک‌بارمصرف OTP",
            "استفاده از متغیرهای محیطی برای تنظیمات حساس",
            "تفکیک ساختار کلاینت و سرور در قالب یک پروژه Monorepo",
          ],
        },
        {
          title: "توسعه بک‌اند",
          paragraphs: [
            "بک‌اند Monox با هدف مدیریت داده‌ها و فراهم‌کردن زیرساخت ارتباطی میان رابط کاربری و پایگاه داده توسعه داده شده است. در این بخش از Node.js به‌عنوان محیط اجرای JavaScript در سمت سرور و Express.js برای ایجاد سرور HTTP و تعریف مسیرهای API استفاده شده است.",
            "برای ذخیره‌سازی اطلاعات، MongoDB در نظر گرفته شده و ارتباط با دیتابیس از طریق Mongoose مدیریت می‌شود. ساختار پروژه نیز به شکلی تفکیک شده است که مسیرهای API، مدل‌های داده، تنظیمات پایگاه داده و منطق‌های مرتبط با احراز هویت در بخش‌های مجزا قرار بگیرند.",
          ],
        },
        {
          title: "احراز هویت با شماره موبایل و OTP",
          paragraphs: [
            "یکی از قابلیت‌های در نظر گرفته‌شده در بک‌اند، ورود و تأیید هویت کاربر با شماره تلفن همراه است. فرایند احراز هویت شامل دو مرحله اصلی است:",
            "ساختار مسیرهای درخواست و تأیید OTP و توابع کمکی مرتبط با تولید و بررسی کد در بک‌اند ایجاد شده‌اند. بخش ارسال پیامک در وضعیت فعلی به‌صورت آزمایشی در نظر گرفته شده و اتصال به سرویس پیامکی واقعی، قابلیت مستقلی برای تکمیل این فرایند است.",
          ],
          items: [
            "دریافت شماره موبایل و درخواست کد تأیید",
            "ارسال کد یک‌بارمصرف توسط کاربر و بررسی صحت آن در سمت سرور",
          ],
        },
        {
          title: "مدیریت محصولات و API",
          paragraphs: [
            "اطلاعات محصولات در ساختار مشخصی تعریف شده و مسیرهای سمت سرور امکان دریافت اطلاعات محصولات را فراهم می‌کنند. این ساختار باعث می‌شود منطق دریافت اطلاعات از رابط کاربری جدا باشد و در صورت اتصال کامل نسخه آنلاین به API، امکان توسعه و مدیریت متمرکز اطلاعات محصولات فراهم شود.",
          ],
        },
        {
          title: "ساختار پروژه",
          paragraphs: [
            "کدهای پروژه در دو بخش اصلی سازمان‌دهی شده‌اند. این تفکیک، توسعه و نگهداری بخش‌های مختلف پروژه را ساده‌تر می‌کند.",
          ],
          items: [
            "client/ — رابط کاربری و بخش فرانت‌اند",
            "server/ — منطق سمت سرور، APIها و ارتباط با پایگاه داده",
          ],
        },
        {
          title: "تکنولوژی‌های استفاده‌شده",
          items: [
            "Frontend: Vue.js 3، TypeScript، Vite، Bootstrap، JavaScript",
            "Backend: Node.js، Express.js، TypeScript / JavaScript",
            "Database: MongoDB، Mongoose",
            "Tools: Git، GitHub، REST API، GitHub Pages",
          ],
        },
        {
          title: "وضعیت نسخه آنلاین",
          paragraphs: [
            "نسخه نمایشی فرانت‌اند Monox روی GitHub Pages منتشر شده است. برای اطمینان از در دسترس بودن نسخه دمو، اطلاعات محصولات در نسخه آنلاین از فایل JSON ارائه می‌شوند.",
            "سورس بک‌اند نیز در مخزن پروژه قرار دارد و شامل ساختار سرور، مسیرهای API، مدل‌های داده و منطق احراز هویت OTP است. اجرای کامل ارتباط آنلاین میان فرانت‌اند و بک‌اند به استقرار عمومی سرور و تنظیمات پایگاه داده نیاز دارد.",
          ],
        },
      ],
      faq: [
        {
          q: "چرا برای توسعه این پروژه از Vue.js استفاده شده است؟",
          a: "Vue.js به دلیل ساختار کامپوننت‌محور، سادگی توسعه رابط‌های تعاملی و امکان مدیریت بخش‌های مختلف رابط کاربری انتخاب شده است. این ساختار به تفکیک بخش‌هایی مانند هدر، کارت محصولات، فیلترها و صفحات مختلف کمک می‌کند.",
        },
        {
          q: "چرا برای بک‌اند از Node.js و Express.js استفاده شده است؟",
          a: "Node.js امکان استفاده از JavaScript در سمت سرور را فراهم می‌کند و Express.js نیز ابزار مناسبی برای ایجاد سرور، تعریف مسیرهای API و مدیریت درخواست‌های HTTP است.",
        },
        {
          q: "اطلاعات محصولات چگونه مدیریت می‌شوند؟",
          a: "ساختار داده محصولات در پروژه تعریف شده و بک‌اند از MongoDB و Mongoose برای مدیریت داده‌ها استفاده می‌کند. در نسخه نمایشی آنلاین فعلی، اطلاعات محصولات از فایل JSON دریافت می‌شوند تا نمایش فروشگاه بدون وابستگی به سرور عمومی امکان‌پذیر باشد.",
        },
        {
          q: "احراز هویت OTP چگونه کار می‌کند؟",
          a: "کاربر شماره موبایل خود را ارسال می‌کند و سرور فرایند درخواست کد تأیید را مدیریت می‌کند. سپس کد واردشده توسط کاربر در مسیر تأیید بررسی می‌شود. اتصال ارسال پیامک واقعی در نسخه فعلی فعال نیست و بخش ارسال پیامک حالت آزمایشی دارد.",
        },
        {
          q: "آیا فرانت‌اند و بک‌اند به‌صورت کامل به یکدیگر متصل هستند؟",
          a: "ساختار ارتباط از طریق API در پروژه پیاده‌سازی شده است؛ با این حال نسخه آنلاین فعلی برای نمایش محصولات از فایل JSON استفاده می‌کند و بک‌اند هنوز به‌صورت عمومی مستقر نشده است.",
        },
        {
          q: "چرا ساختار پروژه به دو بخش Client و Server تقسیم شده است؟",
          a: "این روش باعث جداسازی رابط کاربری از منطق سمت سرور می‌شود. در نتیجه هر بخش می‌تواند مستقل‌تر توسعه داده شود و نگهداری پروژه در آینده ساده‌تر خواهد بود.",
        },
        {
          q: "آیا سورس کد پروژه در دسترس است؟",
          a: "بله. سورس کد فرانت‌اند و بک‌اند در مخزن GitHub پروژه قرار گرفته است و ساختار پیاده‌سازی بخش‌های مختلف قابل بررسی است.",
        },
        {
          q: "آیا امکان توسعه قابلیت‌های بیشتر وجود دارد؟",
          a: "بله. ساختار پروژه قابلیت توسعه بخش‌هایی مانند مدیریت سفارش‌ها، پنل مدیریت، اتصال درگاه پرداخت، سرویس پیامکی واقعی و امکانات تکمیلی حساب کاربری را دارد.",
        },
      ],
    },
    en: {
      title: "Monox | Online Clothing Store",
      subtitle: "A modern shopping experience with Vue.js and Node.js",
      description:
        "A clothing e-commerce site with a modern, responsive UI, advanced product search and filters, cart and favorites management. Besides the Vue.js frontend, it includes a Node.js and Express.js backend, MongoDB database, API design, and a mobile-number and OTP authentication structure.",
      intro: [
        "Monox is an online clothing store built to deliver a simple, fast, and user-friendly shopping experience. It goes beyond UI design and includes frontend, backend, and product data management.",
        "Monox implements features such as product listing and categories, search and advanced filters, product detail pages, and cart management, along with a responsive UI and an extensible software structure.",
        "A key part of the project is the backend, built with Node.js and Express.js and using MongoDB for data management. A mobile-number and one-time password (OTP) authentication structure is also implemented on the server.",
        "Monox is designed as a Full-Stack project to show not only frontend skills, but also server-side logic, database integration, and API design.",
      ],
      sections: [
        {
          title: "Store and Products",
          items: [
            "Product listing as store cards",
            "Dedicated detail page for each product",
            "Product categories and sorting",
            "Product search",
            "Filters by attributes such as color, size, and price",
            "Product information and image display",
            "Responsive design for mobile, tablet, and desktop",
          ],
        },
        {
          title: "Shopping Experience",
          items: [
            "Cart management",
            "Add and remove products from favorites",
            "Cart state management",
            "User account section",
            "Orders and wallet sections in the UI",
          ],
        },
        {
          title: "Architecture and Backend",
          items: [
            "Server built with Node.js and Express.js",
            "REST API structure",
            "MongoDB connection using Mongoose",
            "Data structure and product model",
            "Endpoint for retrieving product data",
            "Routes for requesting and verifying OTP codes",
            "Environment variables for sensitive settings",
            "Client and server separated in one Monorepo",
          ],
        },
        {
          title: "Backend Development",
          paragraphs: [
            "The Monox backend manages data and provides the communication layer between the UI and the database. Node.js runs JavaScript on the server, and Express.js creates the HTTP server and defines API routes.",
            "MongoDB is used for storage, and Mongoose manages the database connection. The project is organized so that API routes, data models, database configuration, and authentication logic live in separate modules.",
          ],
        },
        {
          title: "Authentication with Mobile Number and OTP",
          paragraphs: [
            "One of the planned backend features is signing in and verifying users with their mobile number. The authentication flow has two main steps:",
            "Routes for requesting and verifying OTP, along with helper functions for generating and checking codes, are implemented on the backend. The SMS sending part is currently a test stub; connecting a real SMS provider is a separate task to complete this flow.",
          ],
          items: [
            "Submit a mobile number and request a verification code",
            "The user submits the code and the server verifies it",
          ],
        },
        {
          title: "Product Management and API",
          paragraphs: [
            "Product data is defined in a clear structure, and server routes provide access to it. This keeps data fetching separate from the UI, so when the online version is fully connected to the API, product data can be managed centrally.",
          ],
        },
        {
          title: "Project Structure",
          paragraphs: [
            "The code is organized in two main parts. This separation makes it easier to develop and maintain each part.",
          ],
          items: [
            "client/ — UI and frontend",
            "server/ — server logic, APIs, and database connection",
          ],
        },
        {
          title: "Technologies Used",
          items: [
            "Frontend: Vue.js 3, TypeScript, Vite, Bootstrap, JavaScript",
            "Backend: Node.js, Express.js, TypeScript / JavaScript",
            "Database: MongoDB, Mongoose",
            "Tools: Git, GitHub, REST API, GitHub Pages",
          ],
        },
        {
          title: "Online Version Status",
          paragraphs: [
            "The frontend demo of Monox is published on GitHub Pages. To keep the demo available, product data in the online version is loaded from a JSON file.",
            "The backend source is in the repository, including the server structure, API routes, data models, and OTP authentication logic. Full online communication between frontend and backend requires public server deployment and database setup.",
          ],
        },
      ],
      faq: [
        {
          q: "Why did you use Vue.js for this project?",
          a: "Vue.js was chosen for its component-based structure, simplicity in building interactive interfaces, and ease of managing different UI parts. It helps separate parts such as the header, product cards, filters, and pages.",
        },
        {
          q: "Why did you use Node.js and Express.js for the backend?",
          a: "Node.js lets you use JavaScript on the server, and Express.js is a suitable tool for creating the server, defining API routes, and handling HTTP requests.",
        },
        {
          q: "How is product data managed?",
          a: "Product data structure is defined in the project, and the backend uses MongoDB and Mongoose to manage it. In the current online demo, product data is loaded from a JSON file so the store can be displayed without depending on a public server.",
        },
        {
          q: "How does OTP authentication work?",
          a: "The user submits a mobile number, and the server handles the code request. The code the user enters is then verified on the verification route. Real SMS sending is not active in the current version; the SMS part runs in test mode.",
        },
        {
          q: "Are the frontend and backend fully connected?",
          a: "The API communication structure is implemented in the project. However, the current online version uses a JSON file to show products, and the backend is not yet deployed publicly.",
        },
        {
          q: "Why is the project split into Client and Server?",
          a: "This separates the UI from server logic. As a result, each part can be developed more independently, and maintaining the project will be easier in the future.",
        },
        {
          q: "Is the source code available?",
          a: "Yes. The frontend and backend source code is in the project's GitHub repository, so the implementation can be reviewed.",
        },
        {
          q: "Can more features be added?",
          a: "Yes. The structure supports adding order management, an admin panel, payment gateway integration, a real SMS service, and more account features.",
        },
      ],
    },
    tags: [
      "Vue.js",
      "TypeScript",
      "JavaScript",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Mongoose",
      "REST API",
      "Bootstrap",
      "Vite",
      "Responsive Design",
      "Full-Stack",
    ],
    images: [
      "/images/monox/monox1.png",
      "/images/monox/monox2.png",
      "/images/monox/monox3.png",
      "/images/monox/monox4.png",
      "/images/monox/monox5.png",
      "/images/monox/monox6.png",
    ],
    github: "https://github.com/Ali-Git-1/Monox",
    demo: "https://ali-git-1.github.io/Monox/",
  },
  {
    id: "personal-portfolio",
    featured: true,
    fa: {
      title: "Personal Portfolio | وب‌سایت شخصی و پورتفولیو",
      subtitle:
        "طراحی و توسعه یک فضای دیجیتال اختصاصی برای معرفی مهارت‌ها و نمایش پروژه‌های نرم‌افزاری",
      description:
        "وب‌سایت شخصی و پورتفولیوی تعاملی با طراحی اختصاصی در سبک سایبر، پشتیبانی از دو زبان فارسی و انگلیسی، پس‌زمینه متحرک مبتنی بر Canvas و جلوه‌های بصری پویا. توسعه‌یافته با Nuxt 3، Vue.js و TypeScript با ساختار کامپوننت‌محور و طراحی واکنش‌گرا.",
      intro: [
        "Personal Portfolio یک وب‌سایت شخصی و تعاملی است که با هدف معرفی حرفه‌ای، نمایش مهارت‌های فنی، ارائه پروژه‌های توسعه‌یافته و ایجاد یک هویت دیجیتال مستقل طراحی و پیاده‌سازی شده است.",
        "در توسعه این پروژه تلاش شده است فراتر از یک وب‌سایت معرفی ساده عمل شود و با ترکیب طراحی مدرن، جلوه‌های بصری اختصاصی و تعاملات پویا، تجربه‌ای متفاوت برای بازدیدکنندگان ایجاد شود.",
        "طراحی رابط کاربری با الهام از فضای سایبر و دنیای تکنولوژی انجام شده است. استفاده از پس‌زمینه‌های تیره، رنگ‌های سبز زمردی و فیروزه‌ای، انیمیشن‌های ظریف، جلوه‌های نوری و افکت‌های تعاملی، هویت بصری مشخصی به وب‌سایت بخشیده است.",
        "این وب‌سایت علاوه بر زبان فارسی، از زبان انگلیسی نیز پشتیبانی می‌کند و ساختار آن به‌گونه‌ای طراحی شده است که کاربران بتوانند به‌راحتی میان دو زبان جابه‌جا شوند.",
      ],
      sections: [
        {
          title: "رابط کاربری و تجربه کاربری",
          items: [
            "طراحی اختصاصی با سبک بصری Cyber / Developer Portfolio",
            "رابط کاربری واکنش‌گرا برای موبایل، تبلت و دسکتاپ",
            "پشتیبانی از زبان فارسی و انگلیسی",
            "تغییر خودکار جهت چیدمان متناسب با زبان انتخاب‌شده (RTL / LTR)",
            "منوی ناوبری تعاملی برای دسترسی سریع به بخش‌های مختلف",
            "پیمایش نرم و کنترل‌شده میان بخش‌های صفحه",
            "نمایش وضعیت فعال بخش‌های منو هنگام اسکرول",
          ],
        },
        {
          title: "جلوه‌های بصری و انیمیشن‌ها",
          items: [
            "پس‌زمینه متحرک با ذرات رنگی",
            "ایجاد خطوط ارتباطی میان ذرات نزدیک به یکدیگر",
            "افکت‌های نوری و گرادیان‌های رنگی",
            "انیمیشن‌های ظریف برای عناصر رابط کاربری",
            "افکت‌های گرافیکی الهام‌گرفته از محیط‌های برنامه‌نویسی",
            "استفاده از جلوه‌های بصری برای ایجاد هویت منحصربه‌فرد",
          ],
        },
        {
          title: "معرفی و نمایش محتوا",
          items: [
            "بخش معرفی شخصی و اطلاعات توسعه‌دهنده",
            "نمایش مهارت‌ها و تکنولوژی‌های مورد استفاده",
            "بخش اختصاصی معرفی نمونه‌کارها",
            "نمایش جزئیات پروژه‌ها و تصاویر آن‌ها",
            "گالری تصاویر با امکان جابه‌جایی میان تصاویر",
            "امکان مشاهده و دریافت رزومه",
          ],
        },
        {
          title: "توسعه رابط کاربری با Nuxt و Vue.js",
          paragraphs: [
            "ساختار اصلی وب‌سایت با Nuxt 3 و Vue.js توسعه داده شده است. معماری کامپوننت‌محور Vue امکان تفکیک بخش‌های مختلف رابط کاربری و مدیریت مستقل اجزای صفحه را فراهم کرده است.",
            "در این پروژه بخش‌هایی مانند معرفی، مهارت‌ها، نمونه‌کارها و فوتر در قالب کامپوننت‌های مجزا پیاده‌سازی شده‌اند تا ساختار کد منظم‌تر و توسعه بخش‌های مختلف ساده‌تر باشد.",
          ],
        },
        {
          title: "استفاده از TypeScript",
          paragraphs: [
            "TypeScript در بخش‌های مختلف پروژه برای ایجاد ساختار داده مشخص‌تر، تعریف نوع متغیرها، توابع و داده‌های مورد استفاده در کامپوننت‌ها به کار رفته است.",
            "استفاده از TypeScript به شناسایی زودهنگام برخی خطاهای برنامه‌نویسی، خوانایی بهتر کد و مدیریت ساختاریافته‌تر داده‌ها کمک می‌کند.",
          ],
        },
        {
          title: "طراحی و استایل‌دهی",
          paragraphs: [
            "برای پیاده‌سازی رابط کاربری از Tailwind CSS و Bootstrap استفاده شده است.",
            "Tailwind CSS امکان طراحی سریع و کنترل دقیق استایل عناصر را فراهم کرده و در کنار آن، CSS برای پیاده‌سازی برخی جلوه‌های اختصاصی، انیمیشن‌ها و جزئیات بصری مورد استفاده قرار گرفته است.",
          ],
        },
        {
          title: "پیاده‌سازی پس‌زمینه متحرک",
          paragraphs: [
            "یکی از بخش‌های بصری پروژه، پس‌زمینه تعاملی مبتنی بر HTML Canvas است.",
            "در این بخش، ذرات با سرعت و موقعیت متفاوت در فضای صفحه حرکت می‌کنند. با نزدیک شدن ذرات به یکدیگر، خطوطی ظریف میان آن‌ها رسم می‌شود. همچنین موقعیت نشانگر ماوس در محاسبات انیمیشن در نظر گرفته شده تا خطوط ارتباطی تعاملی ایجاد شوند.",
            "برای اجرای پیوسته انیمیشن از requestAnimationFrame استفاده شده و تغییر ابعاد Canvas هنگام تغییر اندازه پنجره نیز مدیریت می‌شود.",
          ],
        },
        {
          title: "پیاده‌سازی ناوبری و پیمایش",
          paragraphs: [
            "برای ایجاد تجربه پیمایش روان، حرکت میان بخش‌های مختلف صفحه به‌صورت کنترل‌شده مدیریت شده است.",
            "همچنین با استفاده از IntersectionObserver بخش فعال صفحه تشخیص داده می‌شود تا وضعیت منوی ناوبری متناسب با موقعیت اسکرول به‌روزرسانی شود.",
          ],
        },
        {
          title: "انتشار و استقرار",
          paragraphs: [
            "وب‌سایت روی GitHub Pages منتشر شده است. فرایند ساخت و انتشار نسخه نهایی نیز با استفاده از GitHub Actions مدیریت می‌شود تا پس از تغییرات و به‌روزرسانی‌های مخزن، امکان انتشار نسخه جدید فراهم باشد.",
          ],
        },
        {
          title: "چالش‌های فنی و راهکارها",
          paragraphs: [
            "ایجاد پس‌زمینه متحرک بدون استفاده از کتابخانه‌های سنگین: برای ایجاد جلوه ذرات و خطوط ارتباطی از Canvas API استفاده شده است تا کنترل بیشتری روی نحوه حرکت، رسم و تعامل ذرات وجود داشته باشد.",
            "هماهنگی رابط کاربری در دو زبان: تغییر زبان تنها به ترجمه متن‌ها محدود نشده و جهت کلی چیدمان نیز متناسب با زبان انتخاب‌شده مدیریت می‌شود.",
            "مدیریت پیمایش میان بخش‌ها: برای جلوگیری از حرکت‌های نامنظم هنگام جابه‌جایی میان قسمت‌های مختلف صفحه، منطق پیمایش نرم و تشخیص بخش فعال طراحی شده است.",
            "حفظ واکنش‌گرایی در کنار جلوه‌های بصری: در طراحی پروژه تلاش شده است انیمیشن‌ها و عناصر گرافیکی در کنار ساختار واکنش‌گرا قرار بگیرند تا تجربه کاربری در اندازه‌های مختلف صفحه حفظ شود.",
          ],
        },
        {
          title: "تکنولوژی‌ها و ابزارهای استفاده‌شده",
          items: [
            "Nuxt 3",
            "Vue.js 3",
            "TypeScript",
            "JavaScript",
            "Tailwind CSS",
            "Bootstrap",
            "HTML5",
            "CSS3",
            "Canvas API",
            "Git",
            "GitHub",
            "GitHub Actions",
          ],
        },
      ],
      faq: [
        {
          q: "این وب‌سایت با چه تکنولوژی‌هایی توسعه داده شده است؟",
          a: "ساختار اصلی پروژه با Nuxt 3 و Vue.js توسعه داده شده و از TypeScript برای مدیریت نوع داده‌ها و ساختار کد استفاده شده است. Tailwind CSS و Bootstrap نیز برای طراحی رابط کاربری به کار رفته‌اند.",
        },
        {
          q: "چرا از Nuxt استفاده شده است؟",
          a: "Nuxt بر پایه Vue.js ساخته شده و امکانات و ساختار مناسبی برای توسعه پروژه‌های مبتنی بر Vue فراهم می‌کند. همچنین سازمان‌دهی بخش‌های مختلف پروژه و مدیریت ساختار صفحات را ساده‌تر می‌کند.",
        },
        {
          q: "استفاده از TypeScript چه مزیتی در این پروژه داشته است؟",
          a: "TypeScript با مشخص کردن نوع داده‌ها و ساختار توابع، به کاهش خطاهای رایج، خوانایی بهتر و نگهداری ساده‌تر کد کمک می‌کند.",
        },
        {
          q: "پس‌زمینه متحرک چگونه پیاده‌سازی شده است؟",
          a: "این قابلیت با استفاده از HTML Canvas و JavaScript پیاده‌سازی شده است. ذرات به‌صورت پیوسته حرکت می‌کنند و با توجه به فاصله میان آن‌ها خطوط ارتباطی رسم می‌شود. موقعیت ماوس نیز در ایجاد تعامل با ذرات نقش دارد.",
        },
        {
          q: "آیا وب‌سایت از زبان انگلیسی پشتیبانی می‌کند؟",
          a: "بله. امکان تغییر میان زبان فارسی و انگلیسی وجود دارد و جهت نمایش محتوا نیز با زبان انتخاب‌شده هماهنگ می‌شود.",
        },
        {
          q: "آیا وب‌سایت در موبایل و تبلت قابل استفاده است؟",
          a: "بله. رابط کاربری با رویکرد واکنش‌گرا طراحی شده است تا بخش‌های مختلف در اندازه‌های متفاوت صفحه نمایش به‌درستی نمایش داده شوند.",
        },
        {
          q: "پروژه چگونه منتشر شده است؟",
          a: "نسخه آنلاین پروژه روی GitHub Pages میزبانی می‌شود و فرایند انتشار آن با GitHub Actions انجام می‌شود.",
        },
        {
          q: "آیا سورس کد پروژه در دسترس است؟",
          a: "بله. کد منبع پروژه در GitHub به‌صورت عمومی قرار گرفته و ساختار پیاده‌سازی آن قابل بررسی است.",
        },
      ],
    },
    en: {
      title: "Personal Portfolio | Personal Website & Portfolio",
      subtitle:
        "Designing and developing a dedicated digital space to showcase skills and software projects",
      description:
        "An interactive personal portfolio website with a custom cyber-style design, bilingual Persian/English support, Canvas-based animated background, and dynamic visual effects. Built with Nuxt 3, Vue.js, and TypeScript featuring a component-based architecture and responsive design.",
      intro: [
        "Personal Portfolio is an interactive personal website designed and developed to professionally introduce skills, showcase technical abilities, present developed projects, and establish an independent digital identity.",
        "In developing this project, the goal was to go beyond a simple introduction website by combining modern design, custom visual effects, and dynamic interactions to create a unique experience for visitors.",
        "The UI design is inspired by the cyber and technology world. The use of dark backgrounds, emerald green and turquoise colors, subtle animations, light effects, and interactive effects has given the website a distinct visual identity.",
        "In addition to Persian, this website also supports English, and its structure is designed so that users can easily switch between the two languages.",
      ],
      sections: [
        {
          title: "UI and UX",
          items: [
            "Custom design with Cyber / Developer Portfolio visual style",
            "Responsive UI for mobile, tablet, and desktop",
            "Persian and English language support",
            "Automatic layout direction switching based on selected language (RTL / LTR)",
            "Interactive navigation menu for quick access to different sections",
            "Smooth and controlled scrolling between page sections",
            "Active section indicator in the navigation menu while scrolling",
          ],
        },
        {
          title: "Visual Effects and Animations",
          items: [
            "Animated background with colored particles",
            "Connection lines between nearby particles",
            "Light effects and color gradients",
            "Subtle animations for UI elements",
            "Graphic effects inspired by programming environments",
            "Use of visual effects to create a unique identity",
          ],
        },
        {
          title: "Content Introduction and Display",
          items: [
            "Personal introduction section with developer information",
            "Skills and technologies display",
            "Dedicated portfolio section",
            "Project details and images display",
            "Image gallery with navigation between images",
            "Resume viewing and downloading",
          ],
        },
        {
          title: "UI Development with Nuxt and Vue.js",
          paragraphs: [
            "The main structure of the website has been developed with Nuxt 3 and Vue.js. Vue's component-based architecture allows separation of different UI parts and independent management of page components.",
            "In this project, sections such as introduction, skills, portfolio, and footer have been implemented as separate components to keep the code structure organized and simplify development of different parts.",
          ],
        },
        {
          title: "Use of TypeScript",
          paragraphs: [
            "TypeScript has been used in various parts of the project to create clearer data structures, define types for variables, functions, and data used in components.",
            "Using TypeScript helps with early detection of programming errors, better code readability, and more structured data management.",
          ],
        },
        {
          title: "Design and Styling",
          paragraphs: [
            "Tailwind CSS and Bootstrap have been used for implementing the user interface.",
            "Tailwind CSS provides rapid design and precise style control, while CSS is used for implementing some custom effects, animations, and visual details.",
          ],
        },
        {
          title: "Animated Background Implementation",
          paragraphs: [
            "One of the visual parts of the project is an interactive background based on HTML Canvas.",
            "In this section, particles move across the page with different speeds and positions. As particles get closer to each other, subtle lines are drawn between them. The mouse cursor position is also considered in the animation calculations to create interactive connection lines.",
            "requestAnimationFrame is used for continuous animation execution, and Canvas resizing is managed when the window size changes.",
          ],
        },
        {
          title: "Navigation and Scrolling Implementation",
          paragraphs: [
            "To create a smooth scrolling experience, movement between different page sections is managed in a controlled manner.",
            "Additionally, IntersectionObserver is used to detect the active page section so that the navigation menu status is updated according to the scroll position.",
          ],
        },
        {
          title: "Deployment",
          paragraphs: [
            "The website is published on GitHub Pages. The build and publishing process for the final version is also managed using GitHub Actions, so that after changes and updates to the repository, a new version can be published.",
          ],
        },
        {
          title: "Technical Challenges and Solutions",
          paragraphs: [
            "Creating an animated background without heavy libraries: Canvas API was used to create the particle and connection line effects for better control over particle movement, rendering, and interaction.",
            "UI coordination in two languages: Language switching is not limited to translating texts; the overall layout direction is also managed according to the selected language.",
            "Managing scrolling between sections: To prevent irregular movements when navigating between different parts of the page, smooth scrolling logic and active section detection have been designed.",
            "Maintaining responsiveness alongside visual effects: In the project design, animations and graphic elements are placed alongside the responsive structure to maintain user experience across different screen sizes.",
          ],
        },
        {
          title: "Technologies and Tools Used",
          items: [
            "Nuxt 3",
            "Vue.js 3",
            "TypeScript",
            "JavaScript",
            "Tailwind CSS",
            "Bootstrap",
            "HTML5",
            "CSS3",
            "Canvas API",
            "Git",
            "GitHub",
            "GitHub Actions",
          ],
        },
      ],
      faq: [
        {
          q: "What technologies was this website developed with?",
          a: "The main project structure was developed with Nuxt 3 and Vue.js, and TypeScript was used for managing data types and code structure. Tailwind CSS and Bootstrap were also used for UI design.",
        },
        {
          q: "Why was Nuxt used?",
          a: "Nuxt is built on top of Vue.js and provides suitable features and structure for developing Vue-based projects. It also simplifies organizing different project sections and managing page structure.",
        },
        {
          q: "What advantage did TypeScript provide in this project?",
          a: "TypeScript, by specifying data types and function structures, helps reduce common errors, improve code readability, and simplify code maintenance.",
        },
        {
          q: "How was the animated background implemented?",
          a: "This feature was implemented using HTML Canvas and JavaScript. Particles move continuously, and connection lines are drawn based on the distance between them. The mouse position also plays a role in creating interaction with the particles.",
        },
        {
          q: "Does the website support English?",
          a: "Yes. It is possible to switch between Persian and English, and the content display direction is also synchronized with the selected language.",
        },
        {
          q: "Is the website usable on mobile and tablet?",
          a: "Yes. The UI is designed with a responsive approach so that different sections are displayed correctly on various screen sizes.",
        },
        {
          q: "How was the project published?",
          a: "The online version of the project is hosted on GitHub Pages, and the publishing process is done with GitHub Actions.",
        },
        {
          q: "Is the project source code available?",
          a: "Yes. The project source code is publicly available on GitHub, and the implementation structure can be reviewed.",
        },
      ],
    },
    tags: [
      "Nuxt 3",
      "Vue.js 3",
      "TypeScript",
      "JavaScript",
      "Tailwind CSS",
      "Bootstrap",
      "HTML5",
      "CSS3",
      "Canvas API",
      "GitHub Actions",
      "Responsive Design",
      "RTL / LTR",
      "UI/UX",
      "Animation",
    ],
    images: [
      "/images/personal-web/pers1.png",
      "/images/personal-web/pers2.png",
      "/images/personal-web/pers3.png",
      "/images/personal-web/pers4.png",
      "/images/personal-web/pers5.png",
      "/images/personal-web/pers6.png",
      "/images/personal-web/pers7.png",
    ],
    github: "https://github.com/Ali-Git-1/Personal-website",
    demo: "https://ali-git-1.github.io/Personal-website/",
  },

  {
    id: "article-website",
    featured: true,
    fa: {
      title: "Article Website | پلتفرم انتشار مقالات",
      subtitle: "یک پلتفرم مدرن برای مطالعه و مدیریت مقالات با Next.js",
      description:
        "یک پلتفرم مدرن و واکنش‌گرا برای نمایش و مطالعه مقالات با استفاده از Next.js، React و TypeScript. شامل دسته‌بندی مقالات، جست‌وجو، صفحات اختصاصی مقاله، رابط ورود و ثبت‌نام، پروفایل کاربری و امکان ذخیره مقالات.",
      intro: [
        "Article Website یک پروژه وب در حوزه انتشار و نمایش محتوای متنی است که با هدف ایجاد تجربه‌ای ساده، مدرن و کاربرپسند برای مطالعه و جست‌وجوی مقالات توسعه داده شده است.",
        "در این پروژه تلاش شده است امکانات اصلی یک پلتفرم مقالات، از جمله نمایش مقالات، دسته‌بندی موضوعی، جست‌وجو، مشاهده جزئیات هر مقاله و مدیریت تعاملات کاربر در قالب یک رابط کاربری منظم پیاده‌سازی شوند.",
        "ساختار فرانت‌اند پروژه با Next.js، React و TypeScript توسعه داده شده و برای طراحی رابط کاربری از Tailwind CSS استفاده شده است.",
        "این پروژه در حال حاضر یک نمونه‌کار فرانت‌اند است و قابلیت‌های مربوط به حساب کاربری و ذخیره مقالات با استفاده از منطق سمت کاربر و فضای ذخیره‌سازی مرورگر پیاده‌سازی شده‌اند.",
      ],
      sections: [
        {
          title: "نمایش و مطالعه مقالات",
          items: [
            "نمایش مقالات در قالب کارت‌های اختصاصی",
            "صفحه جزئیات برای هر مقاله",
            "نمایش عنوان، توضیحات، نویسنده و زمان مطالعه",
            "استفاده از تصاویر اختصاصی برای مقالات",
            "طراحی صفحات مطالعه با ساختار منظم",
          ],
        },
        {
          title: "دسته‌بندی و جست‌وجو",
          items: [
            "دسته‌بندی مقالات بر اساس موضوع",
            "صفحات اختصاصی برای دسته‌بندی‌ها",
            "امکان جست‌وجو و پیدا کردن مقالات",
            "دسترسی آسان به موضوعات مختلف برنامه‌نویسی و فناوری",
          ],
        },
        {
          title: "حساب کاربری و تعاملات",
          items: [
            "صفحات ورود و ثبت‌نام کاربران",
            "صفحه بازیابی رمز عبور",
            "پروفایل اختصاصی کاربر",
            "ذخیره و حذف مقالات از فهرست علاقه‌مندی‌ها",
            "بررسی ورود کاربر پیش از ذخیره مقاله",
            "ذخیره اطلاعات کاربر در مرورگر",
          ],
        },
        {
          title: "توسعه با Next.js و React",
          paragraphs: [
            "ساختار رابط کاربری با Next.js و React توسعه داده شده است. استفاده از معماری کامپوننت‌محور باعث شده بخش‌هایی مانند هدر، کارت مقالات، بخش دسته‌بندی‌ها و سایر قسمت‌های رابط کاربری به‌صورت مجزا سازمان‌دهی شوند.",
            "از قابلیت‌های مسیریابی Next.js برای ایجاد صفحات مختلف پروژه، از جمله صفحه اصلی، مقالات، جزئیات مقاله، دسته‌بندی‌ها و صفحات حساب کاربری استفاده شده است.",
          ],
        },
        {
          title: "استفاده از TypeScript",
          paragraphs: [
            "TypeScript برای تعریف ساختار داده‌ها، مشخص‌کردن نوع مقالات و مدیریت دقیق‌تر اطلاعات مورد استفاده قرار گرفته است.",
            "این کار به خوانایی بهتر کد، کاهش خطاهای رایج و نگهداری ساده‌تر بخش‌های مختلف پروژه کمک می‌کند.",
          ],
        },
        {
          title: "طراحی رابط کاربری",
          paragraphs: [
            "برای طراحی رابط کاربری از Tailwind CSS استفاده شده است. تمرکز طراحی روی سادگی، خوانایی محتوا، فاصله‌گذاری مناسب و واکنش‌گرایی در اندازه‌های مختلف صفحه بوده است.",
            "همچنین از Lucide React برای نمایش آیکون‌های رابط کاربری استفاده شده است.",
          ],
        },
        {
          title: "مدیریت اطلاعات و احراز هویت",
          paragraphs: [
            "در نسخه فعلی، اطلاعات و وضعیت ورود کاربر با استفاده از localStorage و sessionStorage مرورگر مدیریت می‌شوند. برخی تعاملات نیز از طریق رویدادهای سمت کاربر کنترل می‌شوند.",
            "این پیاده‌سازی برای ارائه یک نمونه تعاملی فرانت‌اند در نظر گرفته شده است و هنوز به بک‌اند یا پایگاه داده آنلاین متصل نیست.",
          ],
        },
        {
          title: "تصاویر و بهینه‌سازی",
          items: [
            "استفاده از تصاویر اختصاصی برای مقالات",
            "تبدیل تصاویر به فرمت WebP",
            "بهینه‌سازی حجم تصاویر",
            "استفاده از قابلیت‌های تصویری Next.js",
          ],
        },
        {
          title: "انتشار و استقرار",
          paragraphs: [
            "نسخه آنلاین پروژه با استفاده از GitHub Pages منتشر شده است. برای تولید خروجی استاتیک از قابلیت Static Export در Next.js استفاده شده و فرایند ساخت و انتشار با GitHub Actions مدیریت می‌شود.",
            "تنظیمات basePath و مسیر فایل‌های استاتیک نیز برای سازگاری پروژه با ساختار آدرس GitHub Pages در نظر گرفته شده‌اند.",
          ],
        },
        {
          title: "تکنولوژی‌ها و ابزارهای استفاده‌شده",
          items: [
            "Next.js 16",
            "React",
            "TypeScript",
            "Tailwind CSS",
            "Lucide React",
            "Sharp",
            "HTML5 و CSS3",
            "Git و GitHub",
            "GitHub Actions",
          ],
        },
      ],
      faq: [
        {
          q: "این پروژه با چه تکنولوژی‌هایی توسعه داده شده است؟",
          a: "ساختار پروژه با Next.js و React توسعه داده شده و TypeScript برای مدیریت نوع داده‌ها استفاده شده است. Tailwind CSS نیز برای طراحی رابط کاربری به کار رفته است.",
        },
        {
          q: "آیا پروژه دارای بک‌اند و پایگاه داده است؟",
          a: "خیر. نسخه فعلی یک نمونه‌کار فرانت‌اند است و هنوز به بک‌اند یا پایگاه داده آنلاین متصل نشده است.",
        },
        {
          q: "اطلاعات کاربران چگونه ذخیره می‌شوند؟",
          a: "در نسخه فعلی، اطلاعات مربوط به کاربر و برخی وضعیت‌های برنامه با استفاده از localStorage و sessionStorage مرورگر مدیریت می‌شوند.",
        },
        {
          q: "آیا امکان ذخیره مقالات وجود دارد؟",
          a: "بله. کاربران می‌توانند مقالات را به فهرست ذخیره‌شده خود اضافه یا از آن حذف کنند. برای استفاده از این قابلیت ابتدا باید وارد حساب کاربری شوند.",
        },
        {
          q: "آیا پروژه واکنش‌گرا است؟",
          a: "بله. رابط کاربری برای نمایش مناسب در موبایل، تبلت و دسکتاپ طراحی شده است.",
        },
        {
          q: "پروژه چگونه منتشر شده است؟",
          a: "نسخه آنلاین با استفاده از خروجی استاتیک Next.js روی GitHub Pages منتشر شده و GitHub Actions فرایند ساخت و انتشار را مدیریت می‌کند.",
        },
        {
          q: "آیا سورس کد پروژه در دسترس است؟",
          a: "بله. سورس کد پروژه به‌صورت عمومی در مخزن GitHub قرار گرفته است.",
        },
      ],
    },
    en: {
      title: "Article Website | Modern Article Platform",
      subtitle: "A modern article platform built with Next.js",
      description:
        "A modern and responsive article platform built with Next.js, React, and TypeScript. Featuring article categories, search functionality, dedicated article pages, authentication interfaces, user profiles, and article bookmarking.",
      intro: [
        "Article Website is a web project focused on publishing and presenting written content. It was developed to provide a simple, modern, and user-friendly experience for reading and discovering articles.",
        "The project brings together essential features of an article platform, including article listings, category-based navigation, search, detailed article pages, and user interactions within an organized interface.",
        "The frontend is developed with Next.js, React, and TypeScript, while Tailwind CSS is used for styling the user interface.",
        "The current version is a frontend portfolio project. User account features and article bookmarking are implemented using client-side logic and browser storage.",
      ],
      sections: [
        {
          title: "Articles and Reading Experience",
          items: [
            "Article listings with dedicated cards",
            "Individual article detail pages",
            "Display of titles, descriptions, authors, and reading time",
            "Dedicated images for articles",
            "Organized article reading layouts",
          ],
        },
        {
          title: "Categories and Search",
          items: [
            "Articles organized by category",
            "Dedicated category pages",
            "Search functionality for discovering articles",
            "Easy access to different programming and technology topics",
          ],
        },
        {
          title: "User Accounts and Interactions",
          items: [
            "User login and registration pages",
            "Password recovery page",
            "Dedicated user profile",
            "Save and remove articles from bookmarks",
            "Authentication check before saving articles",
            "Browser-based user data storage",
          ],
        },
        {
          title: "Development with Next.js and React",
          paragraphs: [
            "The user interface is developed with Next.js and React. Its component-based architecture keeps elements such as the header, article cards, category sections, and other UI components organized and reusable.",
            "Next.js routing is used to create different pages, including the homepage, articles, article details, categories, and user account pages.",
          ],
        },
        {
          title: "TypeScript",
          paragraphs: [
            "TypeScript is used to define data structures, specify article types, and manage project information more consistently.",
            "This helps improve code readability, reduce common errors, and simplify maintenance.",
          ],
        },
        {
          title: "User Interface Design",
          paragraphs: [
            "Tailwind CSS is used to build the interface. The design focuses on simplicity, content readability, consistent spacing, and responsive layouts across different screen sizes.",
            "Lucide React is also used for interface icons.",
          ],
        },
        {
          title: "Data and Authentication Management",
          paragraphs: [
            "In the current version, user information and authentication state are managed using browser localStorage and sessionStorage. Other interactions are handled through client-side logic.",
            "This implementation is intended for an interactive frontend portfolio project and is not currently connected to a backend or online database.",
          ],
        },
        {
          title: "Images and Optimization",
          items: [
            "Dedicated images for articles",
            "Image conversion to WebP format",
            "Image size optimization",
            "Next.js image features",
          ],
        },
        {
          title: "Deployment",
          paragraphs: [
            "The online version is deployed on GitHub Pages. Next.js Static Export is used to generate the static output, while GitHub Actions manages the build and deployment workflow.",
            "The basePath and static asset paths are configured to support the GitHub Pages URL structure.",
          ],
        },
        {
          title: "Technologies and Tools Used",
          items: [
            "Next.js 16",
            "React",
            "TypeScript",
            "Tailwind CSS",
            "Lucide React",
            "Sharp",
            "HTML5 and CSS3",
            "Git and GitHub",
            "GitHub Actions",
          ],
        },
      ],
      faq: [
        {
          q: "What technologies are used in this project?",
          a: "The project is built with Next.js and React, with TypeScript for type management and Tailwind CSS for styling.",
        },
        {
          q: "Does the project have a backend or database?",
          a: "No. The current version is a frontend portfolio project and is not connected to a backend or online database.",
        },
        {
          q: "How is user information stored?",
          a: "In the current version, user information and some application states are managed using browser localStorage and sessionStorage.",
        },
        {
          q: "Can users save articles?",
          a: "Yes. Users can add articles to or remove them from their saved list. They must log in before using this feature.",
        },
        {
          q: "Is the project responsive?",
          a: "Yes. The interface is designed to work across mobile, tablet, and desktop screen sizes.",
        },
        {
          q: "How is the project deployed?",
          a: "The static Next.js export is deployed on GitHub Pages, with GitHub Actions managing the build and deployment process.",
        },
        {
          q: "Is the source code available?",
          a: "Yes. The project source code is publicly available on GitHub.",
        },
      ],
    },
    tags: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Lucide React",
      "Sharp",
      "HTML5",
      "CSS3",
      "GitHub Actions",
      "Static Export",
      "Responsive Design",
    ],
    images: [
      "/images/article-web/page.png",
      "/images/article-web/Screenshot 2026-12-09 184258.png",
      "/images/article-web/Screenshot 2026-12-09 184041.png",
      "/images/article-web/Screenshot 2026-12-09 184108.png",
      "/images/article-web/Screenshot 2026-12-09 184200.png",
    ],
    github: "https://github.com/Ali-Git-1/Article-WebsiteFull",
    demo: "https://ali-git-1.github.io/Article-WebsiteFull/",
  },
];
