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
];
