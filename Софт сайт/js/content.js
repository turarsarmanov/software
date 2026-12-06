/**
 * ============================================================================
 * TRILINGUAL CONTENT STORE (Kazakh / Russian / English)
 * ============================================================================
 * Personal portfolio of Turar Sarmanov (KBTU Software Engineering TSIS #01).
 *
 * PRIVACY RULE (KBTU TSIS #01):
 * Do NOT add private identifiers, exact home address, phone number, grades, or
 * official documents to this file.
 * ============================================================================
 */

window.SITE_CONFIG = {
  defaultLang: "en",
  supportedLangs: ["kk", "ru", "en"],
  // Public contact email (KBTU Outlook)
  contactEmail: "t_sarmanov@kbtu.kz",
  // Initials shown in the header logo mark & loader
  initials: "TS",
  // Live clock widget time zone
  timeZone: "Asia/Almaty",
  // Words in the scrolling skills marquee
  marquee: [
    "Freelancer",
    "Software Eng",
    "Web Dev",
    "Smart Homes",
    "UI Design",
    "JavaScript",
    "Three.js",
    "Python",
    "IoT & Automation",
    "HTML5",
    "CSS3",
    "SQL",
    "Git",
    "WebGL"
  ],
  // Faces of the 3D "Made with" cube
  cubeFaces: [
    { icon: "▲", name: "Antigravity" },
    { icon: "✦", name: "Gemini" },
    { icon: "✺", name: "Claude" },
    { icon: "◈", name: "Three.js" },
    { icon: "</>", name: "HTML · CSS · JS" },
    { icon: "☁", name: "Cloudflare" }
  ],
  // Decorative glyphs for project cards and icons for hobby cards
  projectGlyphs: ["⌂", "✳", "⬡"],
  hobbyIcons: ["🎵", "🎬", "🎮"],
  // Public contact & social channels
  socialLinks: [
    {
      key: "instagram",
      label: "Instagram",
      handle: "@turarsarmanov",
      url: "https://instagram.com/turarsarmanov"
    },
    {
      key: "telegram",
      label: "Telegram",
      handle: "@turarss",
      url: "https://t.me/turarss"
    },
    {
      key: "outlook",
      label: "Outlook",
      handle: "t_sarmanov@kbtu.kz",
      url: "mailto:t_sarmanov@kbtu.kz"
    }
  ]
};

window.SITE_CONTENT = {
  /* ========================================================================
     ENGLISH (EN)
     ======================================================================== */
  en: {
    meta: {
      title: "Turar Sarmanov — Freelancer · Software & Web Engineer",
      description:
        "Personal portfolio of Turar Sarmanov — 3rd-year KBTU student, freelancer, software & web engineer, smart home specialist, and designer from Aktobe."
    },
    a11y: {
      skipToContent: "Skip to main content",
      langSwitcherLabel: "Language selector",
      primaryNavLabel: "Primary navigation",
      mobileNavLabel: "Mobile navigation",
      openMenu: "Open navigation menu",
      closeMenu: "Close navigation menu",
      toggleThemeToDark: "Switch to dark mode",
      toggleThemeToLight: "Switch to light mode",
      themeGroupLabel: "Color theme",
      themeDark: "Dark theme",
      themeLight: "Light theme",
      themeWinter: "Winter & Christmas theme",
      portraitAlt: "Stylized twilight anime art illustration of Turar Sarmanov on a mountain bridge against snowy pine peaks"
    },
    profile: {
      shortName: "Turar S.",
      fullName: "Turar Sarmanov"
    },
    nav: {
      education: "Education",
      courses: "Subjects",
      projects: "Projects",
      activities: "Activities",
      future: "Future",
      builtWith: "Made with",
      contact: "Contact"
    },
    hero: {
      badge: "KBTU · Year 3 · Aktobe → Almaty",
      role: "Freelancer · Software & Web Engineer · Smart Home Specialist · Designer",
      bio: "I'm a 3rd-year student at Kazakh-British Technical University (KBTU), originally from Aktobe. I work as a freelancer—building software and web experiences, dabbling in visual design, and working hands-on as a smart home specialist. A bit of everything, always curious.",
      ctaProjects: "Explore Projects",
      ctaContact: "Get in Touch",
      cardUniversityLabel: "University",
      cardUniversityValue: "KBTU · Year 3",
      cardMajorLabel: "Focus",
      cardMajorValue: "Freelancer · Smart Home",
      cardLanguagesLabel: "Languages",
      cardLanguagesValue: "KK · RU · EN (B2)",
      rolePrefix: "I build",
      rolesCycle: [
        "software & web apps",
        "smart home systems",
        "visual interfaces & design",
        "things that break routine"
      ],
      scrollHint: "Scroll to explore",
      dragHint: "Move your cursor — the shanyrak follows"
    },
    loader: {
      text: "Raising the shanyrak"
    },
    widgets: {
      title: "At a glance",
      clockLabel: "Local time · Almaty",
      idTitle: "KBTU · Profile",
      originValue: "Aktobe → Almaty",
      statusLabel: "Status",
      statusValue: "Open to freelance & smart home projects"
    },
    terminal: {
      title: "turar@kbtu: ~",
      lines: [
        { cmd: "whoami", out: "Turar Sarmanov — 3rd year @ KBTU · from Aktobe" },
        { cmd: "cat role.txt", out: "freelancer · software/web engineer · smart home specialist · bit of design" },
        { cmd: "ls languages/", out: "kazakh  russian  english(B2)  js  python" },
        { cmd: "echo $GOAL", out: "\"Build cool things and be genuinely happy.\"" }
      ]
    },
    builtWith: {
      kicker: "06 / Behind the Build",
      title: "How This Site Was Made",
      subtitle:
        "Vibe-coded from an empty folder through a conversation with AI agents — then customized with my own style, anime art portrait, and details.",
      cubeHint: "Drag the cube to spin it",
      stackTitle: "The toolchain",
      stack: [
        { name: "Google Antigravity", role: "Agentic IDE where the whole site was built through chat" },
        { name: "Gemini & Claude", role: "AI models that designed, wrote, and stylized the site & portrait" },
        { name: "Three.js", role: "WebGL engine rendering the 3D shanyrak in the hero" },
        { name: "HTML · CSS · JavaScript", role: "Plain, framework-free front-end — no build step" },
        { name: "Google Fonts", role: "Tektur, Inter & JetBrains Mono with full Kazakh glyph support" },
        { name: "Cloudflare Pages", role: "Fast global static HTTPS hosting and edge delivery" }
      ],
      stats: [
        { value: 3, suffix: "", label: "languages" },
        { value: 2, suffix: "", label: "AI models" },
        { value: 8, suffix: "", label: "project files" },
        { value: 2500, suffix: "+", label: "lines of code" }
      ],
      logTitle: "Vibe log — prompt replay",
      meLabel: "Turar",
      aiLabel: "AI agent",
      replay: "Replay",
      log: [
        { who: "me", text: "I need a web page for my Supervised Individual Study. Start however you want." },
        { who: "ai", text: "Built v1: trilingual portfolio, 7 sections, validated contact form." },
        { who: "me", text: "I don't like the colors. No blue — make it special." },
        { who: "ai", text: "Repainted as “Steppe Ember”: ink-plum night, coral and amber fire." },
        { who: "me", text: "Still too simple. Add 3D, widgets, fonts, animations & an anime art portrait." },
        { who: "ai", text: "Forged a 3D shanyrak in WebGL, spacious widgets, kinetic type, and Levi-inspired art — you're looking at it." }
      ]
    },
    education: {
      kicker: "01 / Academic Path",
      title: "Education",
      subtitle:
        "From high school in Aktobe to my 3rd year of software and web engineering at KBTU in Almaty.",
      items: [
        {
          period: "2024 — 2028 (Year 3)",
          institution: "Kazakh-British Technical University (KBTU)",
          program: "B.Sc. Student · School of Information Technology and Engineering (SITE)",
          description:
            "Combining university coursework in software engineering, web development, algorithms, and databases with real-world smart home engineering and creative UI design.",
          tags: ["Almaty, Kazakhstan", "3rd Year", "Software & Web Engineering"]
        },
        {
          period: "Graduated 2024",
          institution: "Secondary School #6, Aktobe",
          program: "High School Diploma · Aktobe, Kazakhstan",
          description:
            "Completed high school at School #6 in my hometown of Aktobe, developing curiosity for computers, digital creativity, and engineering before moving to KBTU.",
          tags: ["Aktobe", "School #6", "Class of 2024"]
        }
      ]
    },
    courses: {
      kicker: "02 / Learning Portfolio",
      title: "Completed Subjects",
      subtitle:
        "Selected university subjects and the key concepts practiced across my studies at KBTU (grades omitted for privacy).",
      filters: [
        { id: "all", label: "All Subjects" },
        { id: "se", label: "Software & Web" },
        { id: "cs", label: "Core CS" },
        { id: "math", label: "Math & Data" }
      ],
      items: [
        {
          code: "CSCI 3104",
          term: "Year 3",
          category: "se",
          title: "Software Engineering",
          description:
            "Requirements analysis, user stories, UML modeling, Agile iterations, traceability, agentic code review, and deployment."
        },
        {
          code: "CSCI 2108",
          term: "Year 2",
          category: "se",
          title: "Web Development",
          description:
            "Semantic HTML5, responsive CSS architecture, interactive JavaScript, UI/UX principles, and REST API integration."
        },
        {
          code: "CSCI 2106",
          term: "Year 2",
          category: "cs",
          title: "Algorithms and Data Structures",
          description:
            "Complexity analysis, trees, graphs, dynamic programming, and hash tables implemented in C++ and Python."
        },
        {
          code: "CSCI 1204",
          term: "Year 1",
          category: "cs",
          title: "Object-Oriented Programming",
          description:
            "Encapsulation, inheritance, polymorphism, design patterns, and modular software architecture."
        },
        {
          code: "CSCI 2201",
          term: "Year 2",
          category: "math",
          title: "Database Systems",
          description:
            "Relational modeling, ER diagrams, normalization, SQL querying, indexing, and transactions with PostgreSQL."
        },
        {
          code: "MATH 1203",
          term: "Year 1",
          category: "math",
          title: "Discrete Mathematics",
          description:
            "Logic, set theory, combinatorics, graph theory, and formal reasoning supporting software and systems design."
        }
      ]
    },
    projects: {
      kicker: "03 / Practice & Craft",
      title: "Projects & Skills",
      subtitle:
        "A mix of software, web, design, and smart-home automation work.",
      sourceLinkLabel: "Source Code",
      demoLinkLabel: "Live Preview",
      skillsTitle: "Technical Toolkit",
      items: [
        {
          title: "CubArt — Commercial Design & Signage",
          badge: "Live Website",
          description:
            "Production commercial website for CubArt in Almaty—showcasing exterior signage, interior commercial design, and spatial branding projects with a modern visual layout.",
          stack: ["Web Development", "UI Design", "Responsive", "Production"],
          repoUrl: "",
          demoUrl: "https://cubart.kz"
        },
        {
          title: "Business Solution — Consulting & Legal",
          badge: "Live Website",
          description:
            "Live corporate website for a Kazakhstan business consulting firm covering licensing, tender support, corporate legal services, and financial advisory.",
          stack: ["Web Development", "Corporate UI", "Responsive", "Production"],
          repoUrl: "",
          demoUrl: "https://businessolution.kz"
        },
        {
          title: "Smart Home Systems & Automation",
          badge: "Real-World Work",
          description:
            "Hands-on smart home setup and configuration: controllers, lighting and climate scenarios, sensors, local networks, and user-friendly control panels.",
          stack: ["Smart Home", "Automation", "IoT", "Freelance"],
          repoUrl: "",
          demoUrl: ""
        }
      ],
      skillGroups: [
        {
          name: "Software & Web",
          items: ["JavaScript (ES6+)", "HTML5 & CSS3", "Python", "SQL", "Three.js / WebGL"]
        },
        {
          name: "Smart Home & Hardware",
          items: ["Smart Home Setup", "Home Automation", "Sensors & Scenarios", "Network Setup", "Troubleshooting"]
        },
        {
          name: "Design & Tools",
          items: ["UI / Visual Design", "Git & GitHub", "PostgreSQL", "UML / Mermaid", "AI-Assisted Workflow"]
        }
      ]
    },
    activities: {
      kicker: "04 / Beyond the Code",
      title: "Experience, Activities & Interests",
      subtitle:
        "Real-world smart home engineering, freelance craft, and the worlds I unwind in.",
      achievementsTitle: "Work & Highlights",
      extracurricularTitle: "Languages & Personal Growth",
      hobbiesTitle: "Hobbies & Personal Interests",
      achievements: [
        {
          title: "Freelancer & Smart Home Specialist",
          year: "Present",
          description:
            "Working hands-on as a smart home specialist alongside freelance software, web, and design projects—turning ideas into working systems."
        },
        {
          title: "3rd-Year KBTU Engineering Student",
          year: "2024 — Present",
          description:
            "Balancing university studies in software engineering with hands-on technical work and web/design side projects."
        },
        {
          title: "Multidisciplinary Builder",
          year: "Ongoing",
          description:
            "Comfortable crossing between software code, web interfaces, visual design, and physical smart-home hardware."
        }
      ],
      extracurriculars: [
        {
          title: "Trilingual Communication",
          year: "KK · RU · EN (B2)",
          description:
            "Fluent in Kazakh and Russian with Upper-Intermediate (B2) English for technical documentation, global media, and teamwork."
        },
        {
          title: "Visual Design & Creative Exploration",
          year: "Ongoing",
          description:
            "Experimenting with layouts, color palettes, typography, and stylized digital art whenever an idea sparks."
        },
        {
          title: "Tech Curiosity",
          year: "Ongoing",
          description:
            "Following modern web tools, AI-assisted engineering workflows, and smart living technologies."
        }
      ],
      hobbies: [
        {
          title: "Music for Every Mood",
          description:
            "I don't stick to one genre—what plays in my headphones depends completely on the mood, the moment, and what I'm building."
        },
        {
          title: "Sci-Fi, Anime & Animated Worlds",
          description:
            "I love movies, anime, and animated series—especially science fiction and anything bold that breaks away from ordinary, boring everyday life."
        },
        {
          title: "Shooters & Survival Games",
          description:
            "In gaming I gravitate toward shooters and survival titles—fast decisions, atmosphere, and adapting under pressure."
        }
      ]
    },
    future: {
      kicker: "05 / Looking Ahead",
      title: "Future Plans",
      subtitle:
        "Growing as an engineer and creator—while keeping sight of what actually matters.",
      items: [
        {
          horizon: "2026 — 2027 · Near Term",
          title: "Sharpen Software, Web & Smart Tech",
          description:
            "Continue growing across web engineering, UI design, and smart home systems—turning practical field experience into stronger software skills."
        },
        {
          horizon: "2028 · Graduation",
          title: "Finish KBTU & Ship Original Work",
          description:
            "Graduate from KBTU with a portfolio of projects I'm genuinely proud of, blending solid engineering with expressive visual design."
        },
        {
          horizon: "Always · Core Goal",
          title: "Be Genuinely Happy",
          description:
            "Above any title or checklist, my main goal is simple and real: build a life I enjoy, work on things that excite me, and be happy."
        }
      ]
    },
    contact: {
      kicker: "07 / Connect Responsibly",
      title: "Contact & Privacy",
      subtitle:
        "Reach out for web projects, creative ideas, smart-home tech talk, or collaborations.",
      linksTitle: "Professional Links",
      linksNote:
        "Only public developer and academic channels are shared here.",
      formTitle: "Send a Message",
      formSubtitle:
        "Client-side validated form that prepares an email draft via your mail app—no personal data is stored on any server.",
      nameLabel: "Your Name",
      namePlaceholder: "e.g., Dana Kassymova",
      emailLabel: "Email Address",
      emailPlaceholder: "you@example.com",
      messageLabel: "Message",
      messagePlaceholder: "Share a brief note about a project, idea, or opportunity...",
      submitBtn: "Prepare Message",
      validation: {
        nameRequired: "Please enter your name.",
        nameTooShort: "Name should be at least 2 characters long.",
        emailRequired: "Please enter your email address.",
        emailInvalid: "Please enter a valid email address (e.g., name@example.com).",
        messageRequired: "Please write a message before sending.",
        messageTooShort: "Message should be at least 10 characters long.",
        formHasErrors: "Please fix the highlighted fields above and try again.",
        successText:
          "Validation passed! Your message draft is ready. Click below to open it in your email client:",
        openEmailDraft: "Open Email Draft",
        mailSubjectPrefix: "Portfolio Contact from"
      }
    },
    privacy: {
      badge: "Privacy First",
      title: "Privacy Statement",
      body: "This website shares only safe academic and professional information. Private identifiers, exact birth date, home address, phone number, grades, and official documents are intentionally omitted. No third-party analytics or tracking cookies are used; browser local storage is used exclusively to remember your chosen language and light/dark theme."
    },
    footer: {
      builtFor: "Built for KBTU Software Engineering — Supervised Individual Study #01",
      notice:
        "Original stylized portrait art & personal portfolio by Turar Sarmanov.",
      backToTop: "Back to top ↑"
    }
  },

  /* ========================================================================
     RUSSIAN (RU)
     ======================================================================== */
  ru: {
    meta: {
      title: "Турар Сарманов — Фрилансер · Software & Web инженер",
      description:
        "Личный сайт Турара Сарманова — студента 3 курса КБТУ из Актобе, фрилансера, software/web-инженера, специалиста по умному дому и дизайнера."
    },
    a11y: {
      skipToContent: "Перейти к основному содержимому",
      langSwitcherLabel: "Выбор языка",
      primaryNavLabel: "Основная навигация",
      mobileNavLabel: "Мобильная навигация",
      openMenu: "Открыть меню навигации",
      closeMenu: "Закрыть меню навигации",
      toggleThemeToDark: "Включить тёмную тему",
      toggleThemeToLight: "Включить светлую тему",
      themeGroupLabel: "Цветовая тема",
      themeDark: "Тёмная тема",
      themeLight: "Светлая тема",
      themeWinter: "Зимняя новогодняя тема",
      portraitAlt: "Стилизованный закатный аниме-арт Турара Сарманова на горном мосту на фоне заснеженных вершин"
    },
    profile: {
      shortName: "Турар С.",
      fullName: "Турар Сарманов"
    },
    nav: {
      education: "Образование",
      courses: "Предметы",
      projects: "Проекты",
      activities: "Опыт и хобби",
      future: "Планы",
      builtWith: "Как сделан",
      contact: "Контакты"
    },
    hero: {
      badge: "КБТУ · 3 курс · Актобе → Алматы",
      role: "Фрилансер · Software & Web инженер · Специалист по умному дому · Дизайнер",
      bio: "Я студент 3 курса Казахстанско-Британского технического университета (КБТУ), родом из Актобе. Работаю на фрилансе: занимаюсь разработкой ПО и веба, немного дизайном — всего понемножку, а также являюсь специалистом по умному дому.",
      ctaProjects: "Смотреть проекты",
      ctaContact: "Связаться",
      cardUniversityLabel: "Университет",
      cardUniversityValue: "КБТУ · 3 курс",
      cardMajorLabel: "Фокус",
      cardMajorValue: "Фрилансер · Умный дом",
      cardLanguagesLabel: "Языки",
      cardLanguagesValue: "ҚАЗ · РУС · ENG (B2)",
      rolePrefix: "Я создаю",
      rolesCycle: [
        "веб и софт-проекты",
        "системы «Умный дом»",
        "интерфейсы и дизайн",
        "вещи вне скучной рутины"
      ],
      scrollHint: "Листайте вниз",
      dragHint: "Подвигайте курсором — шанырак следует за ним"
    },
    loader: {
      text: "Поднимаем шанырак"
    },
    widgets: {
      title: "Коротко обо мне",
      clockLabel: "Местное время · Алматы",
      idTitle: "КБТУ · Профиль",
      originValue: "Актобе → Алматы",
      statusLabel: "Статус",
      statusValue: "Открыт к фрилансу и проектам по умному дому"
    },
    terminal: {
      title: "turar@kbtu: ~",
      lines: [
        { cmd: "whoami", out: "Турар Сарманов — 3 курс КБТУ · из Актобе" },
        { cmd: "cat role.txt", out: "фрилансер · software/web-инженер · специалист по умному дому · дизайн" },
        { cmd: "ls languages/", out: "казахский  русский  английский(B2)  js  python" },
        { cmd: "echo $GOAL", out: "«Делать крутые вещи и просто быть счастливым.»" }
      ]
    },
    builtWith: {
      kicker: "06 / За кулисами",
      title: "Как создан этот сайт",
      subtitle:
        "Сайт «навайбкожен» с пустой папки через диалог с ИИ-агентами — а затем настроен под мой стиль, аниме-портрет и реальный опыт.",
      cubeHint: "Потяните куб, чтобы вращать",
      stackTitle: "Инструменты",
      stack: [
        { name: "Google Antigravity", role: "Агентная IDE, в которой весь сайт создан через чат" },
        { name: "Gemini и Claude", role: "ИИ-модели, которые спроектировали, написали код и стилизовали портрет" },
        { name: "Three.js", role: "WebGL-движок, рендерящий 3D-шанырак на главном экране" },
        { name: "HTML · CSS · JavaScript", role: "Чистый фронтенд без фреймворков и сборки" },
        { name: "Google Fonts", role: "Tektur, Inter и JetBrains Mono с полной поддержкой казахских букв" },
        { name: "Cloudflare Pages", role: "Быстрый глобальный статический хостинг с HTTPS и CDN" }
      ],
      stats: [
        { value: 3, suffix: "", label: "языка" },
        { value: 2, suffix: "", label: "ИИ-модели" },
        { value: 8, suffix: "", label: "файлов проекта" },
        { value: 2500, suffix: "+", label: "строк кода" }
      ],
      logTitle: "Вайб-лог — повтор промптов",
      meLabel: "Турар",
      aiLabel: "ИИ-агент",
      replay: "Повторить",
      log: [
        { who: "me", text: "Мне нужна веб-страница для Supervised Individual Study. Начни как хочешь." },
        { who: "ai", text: "Собрал v1: трёхъязычное портфолио, 7 разделов, форма с валидацией." },
        { who: "me", text: "Не нравятся цвета. Без синего — сделай особенным." },
        { who: "ai", text: "Перекрасил в «Степной жар»: чернильная ночь, коралловый и янтарный огонь." },
        { who: "me", text: "Всё ещё просто. Добавь 3D, виджеты, шрифты, анимации и аниме арт-портрет." },
        { who: "ai", text: "Сделал 3D-шанырак на WebGL, воздушные виджеты, кинетичное имя и арт в стиле Леви — смотри сам." }
      ]
    },
    education: {
      kicker: "01 / Академический путь",
      title: "Образование",
      subtitle:
        "От школы в Актобе до 3 курса по разработке ПО и веба в КБТУ в Алматы.",
      items: [
        {
          period: "2024 — 2028 (3 курс)",
          institution: "Казахстанско-Британский технический университет (КБТУ)",
          program: "Бакалавриат · Школа информационных технологий и инженерии (SITE)",
          description:
            "Совмещаю учёбу по программной инженерии, веб-разработке, алгоритмам и базам данных с практической работой в сфере «Умный дом» и визуальным дизайном.",
          tags: ["Алматы, Казахстан", "3 курс", "Software & Web"]
        },
        {
          period: "Выпуск 2024",
          institution: "Средняя школа №6, г. Актобе",
          program: "Среднее образование · Актобе, Казахстан",
          description:
            "Окончил школу №6 в родном Актобе, где появился интерес к технологиям, играм, цифровому творчеству и инженерии перед поступлением в КБТУ.",
          tags: ["Актобе", "Школа №6", "Выпуск 2024"]
        }
      ]
    },
    courses: {
      kicker: "02 / Учебное портфолио",
      title: "Пройденные предметы",
      subtitle:
        "Избранные университетские дисциплины и ключевые навыки, освоенные в КБТУ (оценки скрыты ради приватности).",
      filters: [
        { id: "all", label: "Все предметы" },
        { id: "se", label: "ПО и Веб" },
        { id: "cs", label: "Базовый CS" },
        { id: "math", label: "Математика и данные" }
      ],
      items: [
        {
          code: "CSCI 3104",
          term: "3 курс",
          category: "se",
          title: "Программная инженерия (Software Engineering)",
          description:
            "Анализ требований, пользовательские истории, UML-моделирование, Agile-итерации, трассируемость, AI-ревью кода и развёртывание."
        },
        {
          code: "CSCI 2108",
          term: "2 курс",
          category: "se",
          title: "Веб-разработка",
          description:
            "Семантический HTML5, адаптивный CSS, интерактивный JavaScript, основы UI/UX и интеграция с REST API."
        },
        {
          code: "CSCI 2106",
          term: "2 курс",
          category: "cs",
          title: "Алгоритмы и структуры данных",
          description:
            "Анализ сложности, деревья, графы, динамическое программирование и хеш-таблицы на C++ и Python."
        },
        {
          code: "CSCI 1204",
          term: "1 курс",
          category: "cs",
          title: "Объектно-ориентированное программирование",
          description:
            "Инкапсуляция, наследование, полиморфизм, паттерны проектирования и модульная архитектура ПО."
        },
        {
          code: "CSCI 2201",
          term: "2 курс",
          category: "math",
          title: "Системы баз данных",
          description:
            "Реляционное моделирование, ER-диаграммы, нормализация, SQL-запросы, индексирование и транзакции в PostgreSQL."
        },
        {
          code: "MATH 1203",
          term: "1 курс",
          category: "math",
          title: "Дискретная математика",
          description:
            "Математическая логика, теория множеств, комбинаторика, теория графов и формальные доказательства."
        }
      ]
    },
    projects: {
      kicker: "03 / Практика и ремесло",
      title: "Проекты и навыки",
      subtitle:
        "Сочетание программной разработки, веба, дизайна и систем автоматизации «Умный дом».",
      sourceLinkLabel: "Исходный код",
      demoLinkLabel: "Демо",
      skillsTitle: "Технический стек",
      items: [
        {
          title: "CubArt — Коммерческий дизайн и реклама",
          badge: "Рабочий сайт",
          description:
            "Действующий сайт для студии CubArt в Алматы: наружная и фасадная реклама, коммерческий дизайн и оформление пространств с современной визуальной подачей.",
          stack: ["Веб-разработка", "UI-дизайн", "Адаптивность", "Продакшн"],
          repoUrl: "",
          demoUrl: "https://cubart.kz"
        },
        {
          title: "Business Solution — Консалтинг и право",
          badge: "Рабочий сайт",
          description:
            "Действующий корпоративный сайт консалтинговой компании в Казахстане: лицензирование, тендерное сопровождение, сделки с ТОО и финансовый консалтинг.",
          stack: ["Веб-разработка", "Корпоративный UI", "Адаптивность", "Продакшн"],
          repoUrl: "",
          demoUrl: "https://businessolution.kz"
        },
        {
          title: "Системы «Умный дом» и автоматизация",
          badge: "Реальный опыт",
          description:
            "Практическая настройка и запуск систем «Умный дом»: контроллеры, сценарии освещения и климата, датчики, локальные сети и удобные панели управления.",
          stack: ["Умный дом", "Автоматизация", "IoT", "Фриланс"],
          repoUrl: "",
          demoUrl: ""
        }
      ],
      skillGroups: [
        {
          name: "Софт и веб",
          items: ["JavaScript (ES6+)", "HTML5 и CSS3", "Python", "SQL", "Three.js / WebGL"]
        },
        {
          name: "Умный дом и железо",
          items: ["Настройка умного дома", "Домашняя автоматизация", "Датчики и сценарии", "Настройка сетей", "Диагностика"]
        },
        {
          name: "Дизайн и инструменты",
          items: ["UI / Визуальный дизайн", "Git и GitHub", "PostgreSQL", "UML / Mermaid", "AI-разработка"]
        }
      ]
    },
    activities: {
      kicker: "04 / Вне кода",
      title: "Опыт, активности и интересы",
      subtitle:
        "Реальная работа с умными домами, фриланс-практика и миры, в которых я отдыхаю.",
      achievementsTitle: "Опыт и ключевые моменты",
      extracurricularTitle: "Языки и саморазвитие",
      hobbiesTitle: "Хобби и личные интересы",
      achievements: [
        {
          title: "Фрилансер и специалист по умному дому",
          year: "Сейчас",
          description:
            "Работаю как специалист по умному дому и фрилансер: настраиваю системы автоматизации и разрабатываю софт и веб-интерфейсы для реальных задач."
        },
        {
          title: "Студент 3 курса КБТУ",
          year: "2024 — н.в.",
          description:
            "Совмещаю университетскую программу по программной инженерии с практической работой и веб/дизайн-проектами."
        },
        {
          title: "Универсальный подход («всего понемножку»)",
          year: "Постоянно",
          description:
            "Свободно переключаюсь между кодом, веб-интерфейсами, элементами дизайна и реальным оборудованием умных домов."
        }
      ],
      extracurriculars: [
        {
          title: "Свободное общение на трёх языках",
          year: "ҚАЗ · РУС · ENG (B2)",
          description:
            "Владею казахским, русским и английским (уровень B2) — для документации, зарубежного контента и командной работы."
        },
        {
          title: "Дизайн и визуальный вкус",
          year: "Постоянно",
          description:
            "Изучаю необычные сетки, палитры, типографику и арт-стили — люблю, когда интерфейсы выглядят живо и небанально."
        },
        {
          title: "Интерес к современным технологиям",
          year: "Постоянно",
          description:
            "Слежу за веб-технологиями, ИИ-инструментами для разработки и эволюцией систем автоматизации."
        }
      ],
      hobbies: [
        {
          title: "Музыка под настроение",
          description:
            "Слушаю самую разную музыку — жанр всегда зависит от настроения, момента и того, чем я занят."
        },
        {
          title: "Фантастика, аниме и мультсериалы",
          description:
            "Люблю фильмы, аниме и мультсериалы — особенно фантастику и всё, что ярко отличается от обычной скучной жизни."
        },
        {
          title: "Шутеры и выживалки",
          description:
            "В играх чаще всего выбираю шутеры и выживалки — за атмосферу, динамику, стратегию и умение быстро адаптироваться."
        }
      ]
    },
    future: {
      kicker: "05 / Взгляд в будущее",
      title: "Планы на будущее",
      subtitle:
        "Развиваться как инженер и создатель, не теряя главного ориентира.",
      items: [
        {
          horizon: "2026 — 2027 · Ближайшее время",
          title: "Рост в вебе, софте и умных системах",
          description:
            "Углублять навыки в software/web-инженерии и дизайне, объединяя практику с умными домами и современную разработку."
        },
        {
          horizon: "2028 · Выпуск из КБТУ",
          title: "Диплом и сильные авторские проекты",
          description:
            "Завершить обучение в КБТУ и собрать портфолио проектов, где крепкая инженерия сочетается с запоминающимся визуалом."
        },
        {
          horizon: "Всегда · Главная цель",
          title: "Быть счастливым",
          description:
            "Выше любых громких званий моя главная цель проста и честна: заниматься тем, что вдохновляет, жить полной жизнью и быть счастливым."
        }
      ]
    },
    contact: {
      kicker: "07 / Безопасная связь",
      title: "Контакты и конфиденциальность",
      subtitle:
        "Открыт к интересным веб-проектам, творческим идеям и общению по технологиям.",
      linksTitle: "Профессиональные ссылки",
      linksNote:
        "Ниже указаны только публичные академические и разработческие каналы.",
      formTitle: "Написать сообщение",
      formSubtitle:
        "Форма проверяет поля на стороне браузера и подготавливает черновик письма в вашем почтовом клиенте без сохранения данных на сервере.",
      nameLabel: "Ваше имя",
      namePlaceholder: "Например, Дана Касымова",
      emailLabel: "Электронная почта",
      emailPlaceholder: "you@example.com",
      messageLabel: "Сообщение",
      messagePlaceholder: "Напишите коротко о проекте, идее или предложении...",
      submitBtn: "Подготовить сообщение",
      validation: {
        nameRequired: "Пожалуйста, введите ваше имя.",
        nameTooShort: "Имя должно содержать не менее 2 символов.",
        emailRequired: "Пожалуйста, укажите адрес электронной почты.",
        emailInvalid: "Введите корректный адрес почты (например, name@example.com).",
        messageRequired: "Пожалуйста, введите текст сообщения.",
        messageTooShort: "Сообщение должно содержать не менее 10 символов.",
        formHasErrors: "Пожалуйста, исправьте отмеченные поля и попробуйте снова.",
        successText:
          "Проверка пройдена! Черновик сообщения готов. Нажмите ниже, чтобы открыть его в почтовом клиенте:",
        openEmailDraft: "Открыть черновик письма",
        mailSubjectPrefix: "Сообщение с сайта-портфолио от"
      }
    },
    privacy: {
      badge: "Приватность прежде всего",
      title: "Заявление о конфиденциальности",
      body: "На этом сайте размещены только безопасные учебные и профессиональные сведения. Персональные идентификаторы, точная дата рождения, домашний адрес, номер телефона, оценки и официальные документы намеренно исключены. Сторонняя аналитика и отслеживающие cookies не используются; локальное хранилище браузера применяется исключительно для сохранения выбранного языка и светлой/тёмной темы."
    },
    footer: {
      builtFor: "Создано для Supervised Individual Study #01 (Software Engineering, КБТУ)",
      notice:
        "Стилизованный арт-портрет и личное портфолио Турара Сарманова.",
      backToTop: "Наверх ↑"
    }
  },

  /* ========================================================================
     KAZAKH (KK)
     ======================================================================== */
  kk: {
    meta: {
      title: "Тұрар Сарманов — Фрилансер · Software & Web инженер",
      description:
        "Ақтөбеден шыққан ҚБТУ 3-курс студенті, фрилансер, software/web-инженер, «Ақылды үй» маманы және дизайнер Тұрар Сармановтың жеке портфолиосы."
    },
    a11y: {
      skipToContent: "Негізгі мазмұнға өту",
      langSwitcherLabel: "Тілді таңдау",
      primaryNavLabel: "Негізгі навигация",
      mobileNavLabel: "Мобильді навигация",
      openMenu: "Навигация мәзірін ашу",
      closeMenu: "Навигация мәзірін жабу",
      toggleThemeToDark: "Қараңғы режимге ауысу",
      toggleThemeToLight: "Жарық режимге ауысу",
      themeGroupLabel: "Түс тақырыбы",
      themeDark: "Қараңғы тақырып",
      themeLight: "Жарық тақырып",
      themeWinter: "Қысқы мерекелік тақырып",
      portraitAlt: "Қарлы таулар аясындағы көпірде тұрған Тұрар Сармановтың стильденген кешкі аниме-арты"
    },
    profile: {
      shortName: "Тұрар С.",
      fullName: "Тұрар Сарманов"
    },
    nav: {
      education: "Білім",
      courses: "Пәндер",
      projects: "Жобалар",
      activities: "Тәжірибе мен хобби",
      future: "Жоспарлар",
      builtWith: "Қалай жасалды",
      contact: "Байланыс"
    },
    hero: {
      badge: "ҚБТУ · 3-курс · Ақтөбе → Алматы",
      role: "Фрилансер · Software & Web инженер · «Ақылды үй» маманы · Дизайнер",
      bio: "Мен Ақтөбе қаласынан келген Қазақстан-Британ техникалық университетінің (ҚБТУ) 3-курс студентімін. Фрилансер ретінде бағдарламалық және веб-әзірлеумен, аздап дизайнмен — әр саладан біраз айналысамын, сондай-ақ «Ақылды үй» маманымын.",
      ctaProjects: "Жобаларды көру",
      ctaContact: "Байланысу",
      cardUniversityLabel: "Университет",
      cardUniversityValue: "ҚБТУ · 3-курс",
      cardMajorLabel: "Бағыт",
      cardMajorValue: "Фрилансер · Ақылды үй",
      cardLanguagesLabel: "Тілдер",
      cardLanguagesValue: "ҚАЗ · РУС · ENG (B2)",
      rolePrefix: "Мен жасаймын:",
      rolesCycle: [
        "веб және софт жобалар",
        "«Ақылды үй» жүйелері",
        "интерфейс пен дизайн",
        "қалыпты өмірден бөлек дүниелер"
      ],
      scrollHint: "Төмен айналдырыңыз",
      dragHint: "Курсорды жылжытыңыз — шаңырақ соңынан ереді"
    },
    loader: {
      text: "Шаңырақ көтерілуде"
    },
    widgets: {
      title: "Қысқаша мен туралы",
      clockLabel: "Жергілікті уақыт · Алматы",
      idTitle: "ҚБТУ · Профиль",
      originValue: "Ақтөбе → Алматы",
      statusLabel: "Мәртебе",
      statusValue: "Фриланс пен «Ақылды үй» жобаларына ашықпын"
    },
    terminal: {
      title: "turar@kbtu: ~",
      lines: [
        { cmd: "whoami", out: "Тұрар Сарманов — ҚБТУ 3-курс · Ақтөбеден" },
        { cmd: "cat role.txt", out: "фрилансер · software/web-инженер · «Ақылды үй» маманы · дизайн" },
        { cmd: "ls languages/", out: "қазақша  орысша  ағылшынша(B2)  js  python" },
        { cmd: "echo $GOAL", out: "«Қызықты дүниелер жасау және шынайы бақытты болу.»" }
      ]
    },
    builtWith: {
      kicker: "06 / Сахна артында",
      title: "Бұл сайт қалай жасалды",
      subtitle:
        "Сайт бос папкадан бастап ЖИ-агенттермен диалог арқылы «вайб-кодталды» — кейін менің стиліме, аниме арт-портретіме және нақты мәліметтеріме сай реттелді.",
      cubeHint: "Кубты айналдыру үшін тартыңыз",
      stackTitle: "Құралдар",
      stack: [
        { name: "Google Antigravity", role: "Бүкіл сайт чат арқылы жасалған агенттік IDE" },
        { name: "Gemini және Claude", role: "Кодты жазған, жобалаған және арт-портретті жасаған ЖИ-модельдер" },
        { name: "Three.js", role: "Басты экрандағы 3D шаңырақты бейнелейтін WebGL қозғалтқышы" },
        { name: "HTML · CSS · JavaScript", role: "Фреймворксіз және жинақтаусыз таза фронтенд" },
        { name: "Google Fonts", role: "Қазақ әріптерін толық қолдайтын Tektur, Inter және JetBrains Mono" },
        { name: "Cloudflare Pages", role: "HTTPS және CDN қолдайтын жылдам статикалық хостинг" }
      ],
      stats: [
        { value: 3, suffix: "", label: "тіл" },
        { value: 2, suffix: "", label: "ЖИ-модель" },
        { value: 8, suffix: "", label: "жоба файлы" },
        { value: 2500, suffix: "+", label: "код жолы" }
      ],
      logTitle: "Вайб-журнал — промпттар қайталанымы",
      meLabel: "Тұрар",
      aiLabel: "ЖИ-агент",
      replay: "Қайталау",
      log: [
        { who: "me", text: "Supervised Individual Study үшін веб-бет керек. Қалауыңша баста." },
        { who: "ai", text: "v1 дайын: үштілді портфолио, 7 бөлім, тексерілетін байланыс формасы." },
        { who: "me", text: "Түстер ұнамайды. Көк болмасын — ерекше қыл." },
        { who: "ai", text: "«Дала жалыны» стиліне боядым: сия-түн, маржан және янтарь от." },
        { who: "me", text: "Әлі де қарапайым. 3D, виджеттер, қаріптер, анимациялар және аниме арт-портрет қос." },
        { who: "ai", text: "WebGL-де 3D шаңырақ, кең виджеттер, кинетикалық есім және Леви стиліндегі арт жасадым." }
      ]
    },
    education: {
      kicker: "01 / Академиялық жол",
      title: "Білім",
      subtitle:
        "Ақтөбедегі мектептен Алматыдағы ҚБТУ-дың 3-курсына дейін.",
      items: [
        {
          period: "2024 — 2028 (3-курс)",
          institution: "Қазақстан-Британ техникалық университеті (ҚБТУ)",
          program: "Бакалавриат · Ақпараттық технологиялар және инженерия мектебі (SITE)",
          description:
            "Бағдарламалық инженерия, веб-әзірлеу, алгоритмдер және дерекқор пәндерін «Ақылды үй» саласындағы нақты тәжірибемен және UI дизайнмен ұштастырамын.",
          tags: ["Алматы, Қазақстан", "3-курс", "Software & Web"]
        },
        {
          period: "2024 жылғы түлек",
          institution: "Ақтөбе қаласының №6 орта мектебі",
          program: "Орта білім · Ақтөбе, Қазақстан",
          description:
            "Туған қалам Ақтөбедегі №6 мектепті бітіріп, ҚБТУ-ға түскенге дейін компьютерлерге, цифрлық шығармашылыққа және инженерияға қызығушылығым оянды.",
          tags: ["Ақтөбе", "№6 мектеп", "2024 түлегі"]
        }
      ]
    },
    courses: {
      kicker: "02 / Оқу портфолиосы",
      title: "Аяқталған пәндер",
      subtitle:
        "ҚБТУ-да оқыған негізгі пәндер мен меңгерілген басты инженерлік ұғымдар (құпиялылық үшін бағалар көрсетілмеген).",
      filters: [
        { id: "all", label: "Барлық пәндер" },
        { id: "se", label: "БЖ және Веб" },
        { id: "cs", label: "Негізгі CS" },
        { id: "math", label: "Математика және дерек" }
      ],
      items: [
        {
          code: "CSCI 3104",
          term: "3-курс",
          category: "se",
          title: "Бағдарламалық инженерия (Software Engineering)",
          description:
            "Талаптарды талдау, пайдаланушы оқиғалары, UML модельдеу, Agile итерациялары, бақыланушылық, AI код шолу және орналастыру."
        },
        {
          code: "CSCI 2108",
          term: "2-курс",
          category: "se",
          title: "Веб-әзірлеу",
          description:
            "Семантикалық HTML5, бейімделгіш CSS сәулеті, интерактивті JavaScript, UI/UX қағидаттары және REST API интеграциясы."
        },
        {
          code: "CSCI 2106",
          term: "2-курс",
          category: "cs",
          title: "Алгоритмдер және деректер құрылымдары",
          description:
            "Күрделілікті талдау, ағаштар, графтар, динамикалық бағдарламалау және хэш-кестелерді C++ пен Python тілдерінде іске асыру."
        },
        {
          code: "CSCI 1204",
          term: "1-курс",
          category: "cs",
          title: "Объектіге бағытталған бағдарламалау",
          description:
            "Инкапсуляция, мұрагерлік, полиморфизм, жобалау үлгілері және модульдік бағдарламалық сәулет."
        },
        {
          code: "CSCI 2201",
          term: "2-курс",
          category: "math",
          title: "Дерекқор жүйелері",
          description:
            "Реляциялық модельдеу, ER-диаграммалар, нормализация, SQL сұраныстары, индекстеу және PostgreSQL транзакциялары."
        },
        {
          code: "MATH 1203",
          term: "1-курс",
          category: "math",
          title: "Дискретті математика",
          description:
            "Математикалық логика, жиындар теориясы, комбинаторика, графтар теориясы және формалды дәлелдеулер."
        }
      ]
    },
    projects: {
      kicker: "03 / Тәжірибе және шеберлік",
      title: "Жобалар және дағдылар",
      subtitle:
        "Бағдарламалық әзірлеу, веб, дизайн және «Ақылды үй» автоматтандыру тәжірибесінің үйлесімі.",
      sourceLinkLabel: "Бастапқы код",
      demoLinkLabel: "Демо",
      skillsTitle: "Техникалық құралдар",
      items: [
        {
          title: "CubArt — Коммерциялық дизайн және жарнама",
          badge: "Жұмыс істеп тұрған сайт",
          description:
            "Алматыдағы CubArt студиясының ресми сайты: сыртқы жарнама, маңдайшалар, коммерциялық дизайн және кеңістікті безендіру жобалары.",
          stack: ["Веб-әзірлеу", "UI дизайн", "Бейімделгіштік", "Продакшн"],
          repoUrl: "",
          demoUrl: "https://cubart.kz"
        },
        {
          title: "Business Solution — Консалтинг және құқық",
          badge: "Жұмыс істеп тұрған сайт",
          description:
            "Қазақстандағы бизнес-консалтинг компаниясының корпоративтік сайты: лицензиялау, тендерлік сүйемелдеу, корпоративтік құқық және қаржылық кеңес.",
          stack: ["Веб-әзірлеу", "Корпоративтік UI", "Бейімделгіштік", "Продакшн"],
          repoUrl: "",
          demoUrl: "https://businessolution.kz"
        },
        {
          title: "«Ақылды үй» жүйелері және автоматтандыру",
          badge: "Нақты тәжірибе",
          description:
            "«Ақылды үй» жүйелерін баптау және қосу: контроллерлер, жарық пен климат сценарийлері, датчиктер, жергілікті желілер және басқару панельдері.",
          stack: ["Ақылды үй", "Автоматтандыру", "IoT", "Фриланс"],
          repoUrl: "",
          demoUrl: ""
        }
      ],
      skillGroups: [
        {
          name: "Софт және веб",
          items: ["JavaScript (ES6+)", "HTML5 және CSS3", "Python", "SQL", "Three.js / WebGL"]
        },
        {
          name: "Ақылды үй және жабдық",
          items: ["Ақылды үй баптау", "Үй автоматтандыру", "Датчиктер мен сценарий", "Желі баптау", "Диагностика"]
        },
        {
          name: "Дизайн және құралдар",
          items: ["UI / Визуалды дизайн", "Git және GitHub", "PostgreSQL", "UML / Mermaid", "AI әзірлеу"]
        }
      ]
    },
    activities: {
      kicker: "04 / Кодтан тыс өмір",
      title: "Тәжірибе, белсенділік және қызығушылықтар",
      subtitle:
        "«Ақылды үй» саласындағы нақты жұмыс, фриланс-тәжірибе және шабыт беретін әлемдер.",
      achievementsTitle: "Жұмыс және негізгі белестер",
      extracurricularTitle: "Тілдер және өзін-өзі дамыту",
      hobbiesTitle: "Хобби және жеке қызығушылықтар",
      achievements: [
        {
          title: "Фрилансер және «Ақылды үй» маманы",
          year: "Қазір",
          description:
            "«Ақылды үй» маманы және фрилансер ретінде автоматтандыру сценарийлерін баптап, нақты міндеттерге арналған софт пен веб-интерфейстер жасаймын."
        },
        {
          title: "ҚБТУ 3-курс студенті",
          year: "2024 — қазір",
          description:
            "Университеттегі бағдарламалық инженерия оқуын практикалық жұмыспен және веб/дизайн жобаларымен бірге алып жүрмін."
        },
        {
          title: "Әмбебап инженерлік тәсіл",
          year: "Тұрақты",
          description:
            "Код, веб-интерфейстер, визуалды дизайн және нақты ақылды үй жабдықтары арасында еркін жұмыс істей аламын."
        }
      ],
      extracurriculars: [
        {
          title: "Үш тілде еркін қарым-қатынас",
          year: "ҚАЗ · РУС · ENG (B2)",
          description:
            "Қазақ, орыс және ағылшын (B2 деңгейі) тілдерін техникалық құжаттама, әлемдік контент және командалық жұмыс үшін қолданамын."
        },
        {
          title: "Дизайн және визуалды талғам",
          year: "Тұрақты",
          description:
            "Ерекше торларды, түс палитраларын, типографиканы және арт-стильдерді зерттеп, интерфейстерді жанды етуге тырысамын."
        },
        {
          title: "Заманауи технологияларға қызығушылық",
          year: "Тұрақты",
          description:
            "Веб-технологиялар, ЖИ-көмекші әзірлеу әдістері және ақылды үй индустриясының жаңалықтарын бақылаймын."
        }
      ],
      hobbies: [
        {
          title: "Көңіл-күйге сай музыка",
          description:
            "Бір ғана жанрмен шектелмеймін — құлаққапта не ойнайтыны әрдайым көңіл-күйге және сәтке байланысты."
        },
        {
          title: "Фантастика, аниме және мультсериалдар",
          description:
            "Фильмдерді, аниме мен мультсериалдарды жақсы көремін — әсіресе фантастиканы және кәдімгі зеріктірер өмірден өзгеше әлемдерді."
        },
        {
          title: "Шутерлер мен тірі қалу ойындары",
          description:
            "Ойындардан көбіне шутерлер мен survival жанрын таңдаймын — жылдам шешім, атмосфера және жағдайға бейімделу үшін."
        }
      ]
    },
    future: {
      kicker: "05 / Алдағы мақсаттар",
      title: "Болашақ жоспарлар",
      subtitle:
        "Инженер әрі жасампаз ретінде даму және өмірдегі ең басты құндылықты жоғалтпау.",
      items: [
        {
          horizon: "2026 — 2027 · Жақын кезең",
          title: "Веб, софт және ақылды жүйелерде өсу",
          description:
            "Software/web инженерия мен дизайн дағдыларын тереңдетіп, «Ақылды үй» тәжірибесін заманауи цифрлық өнімдермен ұштастыру."
        },
        {
          horizon: "2028 · ҚБТУ түлегі",
          title: "Диплом және ерекше авторлық жобалар",
          description:
            "ҚБТУ-ды сәтті аяқтап, мықты инженерия мен есте қаларлық дизайнды біріктіретін жобалар портфолиосын жинау."
        },
        {
          horizon: "Әрдайым · Басты мақсат",
          title: "Шынайы бақытты болу",
          description:
            "Кез келген лауазымнан жоғары басты мақсатым қарапайым әрі шынайы: өзіме ұнайтын іспен айналысып, бақытты өмір сүру."
        }
      ]
    },
    contact: {
      kicker: "07 / Қауіпсіз байланыс",
      title: "Байланыс және құпиялылық",
      subtitle:
        "Веб-жобалар, шығармашылық идеялар немесе технология жайлы әңгіме үшін хабарласыңыз.",
      linksTitle: "Кәсіби сілтемелер",
      linksNote:
        "Төменде тек ашық академиялық және әзірлеуші арналары көрсетілген.",
      formTitle: "Хабарлама жіберу",
      formSubtitle:
        "Форма өрістерді браузерде тексереді және деректерді серверде сақтамай-ақ пошта бағдарламаңызда хат жобасын дайындайды.",
      nameLabel: "Аты-жөніңіз",
      namePlaceholder: "Мысалы, Дана Қасымова",
      emailLabel: "Электрондық пошта",
      emailPlaceholder: "you@example.com",
      messageLabel: "Хабарлама",
      messagePlaceholder: "Жоба, идея немесе ұсыныс туралы қысқаша жазыңыз...",
      submitBtn: "Хабарламаны дайындау",
      validation: {
        nameRequired: "Атыңызды енгізіңіз.",
        nameTooShort: "Атыңыз кемінде 2 таңбадан тұруы керек.",
        emailRequired: "Электрондық пошта мекенжайын енгізіңіз.",
        emailInvalid: "Дұрыс электрондық пошта енгізіңіз (мысалы, name@example.com).",
        messageRequired: "Жібермес бұрын хабарлама мәтінін жазыңыз.",
        messageTooShort: "Хабарлама кемінде 10 таңбадан тұруы керек.",
        formHasErrors: "Жоғарыда белгіленген өрістерді түзетіп, қайта көріңіз.",
        successText:
          "Тексеру сәтті өтті! Хабарлама жобасы дайын. Пошта бағдарламасында ашу үшін төмендегі сілтемені басыңыз:",
        openEmailDraft: "Хат жобасын ашу",
        mailSubjectPrefix: "Портфолио сайтынан хабарлама:"
      }
    },
    privacy: {
      badge: "Құпиялылық басты орында",
      title: "Құпиялылық туралы мәлімдеме",
      body: "Бұл сайтта тек қауіпсіз академиялық және кәсіби мәліметтер жарияланады. Жеке идентификаторлар, нақты туған күн, үй мекенжайы, телефон нөмірі, бағалар және ресми құжаттар әдейі енгізілмеген. Үшінші тарап аналитикасы немесе бақылау cookies файлдары қолданылмайды; браузердің жергілікті жады тек таңдалған тіл мен жарық/қараңғы режимді есте сақтау үшін пайдаланылады."
    },
    footer: {
      builtFor: "ҚБТУ Software Engineering — Supervised Individual Study #01 аясында жасалған",
      notice:
        "Тұрар Сармановтың стильденген арт-портреті және жеке портфолиосы.",
      backToTop: "Жоғарыға ↑"
    }
  }
};
