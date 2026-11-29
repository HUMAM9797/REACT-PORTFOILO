// All the portfolio's project content lives here — edit this file to change what shows up.
// `cover` is the single image on the card; `gallery` is shown after clicking "more →".

export const projects = [
    {
        id: "qanoin",
        title: "Qanoin",
        tagline: "A legal services platform that connects people with lawyers",
        role: "Backend & Database",
        technologies: ["C#", "ASP.NET Core", "SQL", "REST API"],
        cover: "/images/work/qanoin/01.webp",
        description: [
            "Qanoin is a platform that makes legal help easier to reach. People can describe their case, pick the type of service they need (regular or urgent) and send a consultation request to a lawyer, all from their phone.",
            "My part was everything behind the screen: I designed the database and built the backend API. The schema covers users, lawyer profiles, consultation requests, contract templates and generated contracts, payments, and reviews.",
        ],
        highlights: [
            "Designed the relational database schema",
            "Built the REST API the mobile web app talks to",
            "Consultation requests, contract generation, payments and reviews",
        ],
        gallery: [
            { src: "/images/work/qanoin/01.webp", caption: "Database schema" },
            { src: "/images/work/qanoin/03.jpg", caption: "Mobile app: legal services home" },
            { src: "/images/work/qanoin/02.jpg", caption: "Mobile app: requesting a legal service" },
        ],
        links: [
            { label: "Backend on GitHub", url: "https://github.com/HUMAM9797/LegalTechSystem-Backend" },
        ],
    },
    {
        id: "codearena",
        title: "CodeArena",
        tagline: "A place to practice programming and compete in coding contests",
        role: "Frontend",
        technologies: ["Next.js", "React", "Arabic / English (RTL)"],
        cover: "/images/work/codearena/01.webp",
        description: [
            "CodeArena is a focused space to practice problem solving. You pick a challenge by difficulty or topic, write your solution right in the browser in Python or C++, and see the result of every attempt straight away.",
            "It also runs contests (we had one for University of Baghdad computer science students), has a leaderboard, personal profiles with attempt history, and an admin area for managing problems. The whole interface works in English and Arabic, including full right-to-left layout.",
        ],
        highlights: [
            "Built the whole frontend, in English and Arabic (RTL)",
            "Challenge browser with difficulty and tag filters",
            "In-browser code editor with attempt results",
            "Contests, leaderboard, profiles and an admin panel",
        ],
        gallery: [
            { src: "/images/work/codearena/01.webp", caption: "Landing page" },
            { src: "/images/work/codearena/02.webp", caption: "Browsing challenges" },
            { src: "/images/work/codearena/03.webp", caption: "A contest page" },
            { src: "/images/work/codearena/04.webp", caption: "Solving a problem in the browser" },
            { src: "/images/work/codearena/05.webp", caption: "Leaderboard (Arabic)" },
            { src: "/images/work/codearena/06.webp", caption: "User profile (Arabic)" },
            { src: "/images/work/codearena/07.webp", caption: "Admin: managing problems (Arabic)" },
        ],
        links: [
            { label: "Live demo", url: "http://codearena-iq.duckdns.org:4007" },
            { label: "Frontend on GitHub", url: "https://github.com/Techies-Lab-Projects-07-CodeArena/CodeArena-Frontend" },
        ],
    },
    {
        id: "dijla-house",
        title: "Dijla House",
        tagline: "A QR-code digital menu and ordering system for restaurants",
        role: "Full project",
        technologies: ["Next.js", "React", "Arabic / English"],
        cover: "/images/work/dijla-house/01.webp",
        description: [
            "Every table gets its own QR code. Guests scan it, browse the menu in Arabic or English, order, call the waiter or ask for the bill, with no app to install.",
            "Restaurant owners get a dashboard to manage categories and dishes, tables and QR codes, staff and their roles (cashier, kitchen, waiter, manager), payment methods, branches, and daily sales reports. It started as a blue-themed version for one restaurant and then I rebuilt it as a red, multi-branch v2.",
        ],
        highlights: [
            "Guest-facing menu in Arabic and English",
            "A QR code per table, with call waiter / request bill",
            "Staff roles, multiple branches and payment setup",
            "Daily sales reports",
        ],
        gallery: [
            { src: "/images/work/dijla-house/01.webp", caption: "Guest menu (English)" },
            { src: "/images/work/dijla-house/02.webp", caption: "Guest menu (Arabic)" },
            { src: "/images/work/dijla-house/03.webp", caption: "Dashboard: categories and dishes" },
            { src: "/images/work/dijla-house/04.webp", caption: "A QR code for every table" },
            { src: "/images/work/dijla-house/05.webp", caption: "Payment methods setup" },
            { src: "/images/work/dijla-house/06.webp", caption: "Sales reports" },
            { src: "/images/work/dijla-house/07.webp", caption: "Managing branches" },
        ],
        links: [
            { label: "v2 on GitHub (red)", url: "https://github.com/HUMAM9797/restaurant-menu-v2" },
            { label: "v1 on GitHub", url: "https://github.com/HUMAM9797/resturant-menu" },
        ],
    },
    {
        id: "pharmax",
        title: "Pharmax",
        tagline: "Find any medicine and the nearest pharmacy that has it",
        role: "Full project",
        technologies: ["Next.js", "React", "Arabic-first"],
        cover: "/images/work/pharmax/01.webp",
        description: [
            "Pharmax helps people in Iraq find medicines without running from pharmacy to pharmacy. Search by name (or by photo), browse by category, and see pharmacies near you on a map.",
            "There is also an AI assistant that answers everyday health questions, and a sign-up flow for pharmacies where they pin their location on the map.",
        ],
        highlights: [
            "Medicine search and category browsing",
            "Nearby pharmacies on an interactive map",
            "AI assistant for everyday health questions",
            "Pharmacy registration with a map location picker",
        ],
        gallery: [
            { src: "/images/work/pharmax/01.webp", caption: "Home" },
            { src: "/images/work/pharmax/02.webp", caption: "Search and find nearby pharmacies" },
            { src: "/images/work/pharmax/03.webp", caption: "Medicines list" },
            { src: "/images/work/pharmax/04.webp", caption: "AI health assistant" },
            { src: "/images/work/pharmax/05.webp", caption: "Pharmacy registration with map" },
        ],
        links: [
            { label: "On GitHub", url: "https://github.com/HUMAM9797/saydaliyati" },
        ],
    },
    {
        id: "taraf",
        title: "Taraf",
        tagline: "An online store for handmade natural soap",
        role: "Full project",
        technologies: ["Next.js", "React", "Arabic / English"],
        cover: "/images/work/taraf/01.webp",
        description: [
            "Taraf is a warm, friendly store for handmade natural soap. Visitors can browse the products, filter them, and order with delivery to all governorates and cash on delivery.",
            "I wanted it to feel as natural as the product: soft colours, big photos, lab certificates for the ingredients, and a clear help centre. It works in both Arabic (right-to-left) and English.",
        ],
        highlights: [
            "Product catalogue with filters and a cart",
            "Arabic (RTL) and English",
            "Ingredient certificates and a help centre / FAQ",
        ],
        gallery: [
            { src: "/images/work/taraf/01.webp", caption: "Home (English)" },
            { src: "/images/work/taraf/02.webp", caption: "Home (Arabic)" },
            { src: "/images/work/taraf/03.webp", caption: "Featured products" },
            { src: "/images/work/taraf/04.webp", caption: "Why Taraf" },
            { src: "/images/work/taraf/05.webp", caption: "All products with filters" },
            { src: "/images/work/taraf/06.webp", caption: "Sizes for every budget" },
            { src: "/images/work/taraf/07.webp", caption: "Help centre / FAQ" },
        ],
        links: [
            { label: "On GitHub", url: "https://github.com/HUMAM9797/soap-store" },
        ],
    },
];
