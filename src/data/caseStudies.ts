// Case-study content, keyed by the project slug in projects.ts.
// A project only shows a "View case study" button if it has an entry here.
// Keep every sentence factual: add sections, edit text, or remove entries freely.
// gallery: "phone" shows the screenshots in a phone frame (for portrait app screenshots).
export type CaseSection = { title: string; body?: string; list?: string[] };
export type CaseStudy = {
  category: string;
  tagline?: string;
  gallery?: "phone";
  captions?: string[]; // one per screenshot, in file order
  sections: CaseSection[];
};

export const caseStudies: Record<string, CaseStudy> = {
  "meterbox": {
    category: "Dev3pack Global Hackathon (Nov 2026)",
    tagline: "Payment rails for AI agents.",
    sections: [
      {
        title: "Overview",
        body: "AI agents make thousands of tiny API calls. Subscriptions are too rigid, and one blockchain transaction per call is too slow and expensive. MeterBox uses Solana payment channels and signed cumulative vouchers, so an agent pays per request and the provider settles once on-chain.",
      },
      {
        title: "How it works",
        list: [
          "A user locks SOL in a channel, registers an agent key and sets spending limits.",
          "For each request, the server answers HTTP 402 with a price.",
          "The agent signs a voucher with a running total and an increasing nonce, and the provider verifies it instantly off-chain.",
          "The provider settles the final total in a single transaction, so five API calls need one on-chain settlement.",
        ],
      },
      {
        title: "On-chain program",
        body: "A Rust/Anchor program verifies the agent\u2019s Ed25519 signature and the exact voucher message on-chain. It checks the payee, the nonce and the spending limit, and it blocks replays and reuse of closed channels. Payers can top up, change limits, rotate the agent key and close the channel.",
      },
      {
        title: "What is included",
        body: "A payer dashboard, a provider dashboard, a live playground, a TypeScript SDK, a demo agent and docs.",
      },
      {
        title: "Prototype scope",
        body: "A hackathon prototype on Solana devnet. The hosted demo runs in demo mode, and wallet and settlement flows need a devnet API.",
      },
    ],
  },
  "edubridge-ai": {
    category: "Web application",
    tagline: "Study smarter with AI.",
    sections: [
      {
        title: "Overview",
        body: "An AI study companion for students. It turns pasted text or uploaded course files into structured notes, answers questions from the student\u2019s own material, builds quizzes and flashcards, and uses quiz results to suggest what to study next.",
      },
      {
        title: "What it does",
        list: [
          "Smart Notes from pasted text or uploaded PDF, Word, PowerPoint and text files, with slide and page references",
          "AI Study Tutor that answers from your own material, with levels, teaching styles and a check-my-answer mode",
          "AI Chat for general study questions",
          "Quizzes with several question types, difficulty levels, a timed mode and an explanation for every option",
          "Flashcards with spaced repetition and review reminders",
          "Learning Insights and a study-next recommendation based on quiz history",
          "Weekly study planner",
          "Library for saved files and notes, with subject tags",
          "Light and dark mode, and an Amharic answer-language setting",
        ],
      },
      {
        title: "How it is built",
        body: "Next.js (App Router) with TypeScript. Gemini API calls run only on the server, with a per-user hourly rate limit through Upstash Redis. Google sign-in and per-account data such as quiz history, saved notes, flashcards and files are stored in Supabase Postgres. Deployed on Vercel.",
      },
    ],
  },
  "amole": {
    category: "Mobile application",
    tagline: "Good food, delivered.",
    gallery: "phone",
    captions: ["Home", "Discovery", "Restaurant menu", "Dish details", "Cart & checkout", "Profile & orders"],
    sections: [
      {
        title: "Overview",
        body: "A Flutter prototype that explores a modern food ordering experience: discovering restaurants, browsing menus, viewing dish details, managing favorites, and working with a cart and checkout interface.",
      },
      {
        title: "Implemented features",
        list: [
          "Restaurant discovery and browsing",
          "Restaurant search, filtering and sorting",
          "Restaurant menus and dish details",
          "Favorites management",
          "Shopping cart",
          "Checkout interface",
          "Email and password authentication",
          "Email verification",
          "Saved customer addresses",
          "Server-loaded restaurant and dish catalog",
          "Demo order history and cancellation interface",
          "Offline sample-data fallback",
        ],
      },
      {
        title: "Backend and data",
        body: "Supabase authentication and a hosted PostgreSQL database handle account management, the restaurant catalog and saved customer addresses.",
      },
      {
        title: "Prototype scope",
        body: "Checkout and order history are demonstration interfaces. Payment processing and real order fulfillment are not implemented.",
      },
    ],
  },
  "ethiotour-connect": {
    category: "Desktop application",
    sections: [
      {
        title: "Overview",
        body: "A Java Swing prototype for managing Ethiopian destinations, tours, bookings, local pricing, payments and calendar information.",
      },
      {
        title: "Technology",
        body: "Built with Java and Swing, using Maven for the build, JDBC with PostgreSQL and SQLite for data, HikariCP for connections and FlatLaf for the interface look. Payments use Chapa test payments.",
      },
      { title: "Status", body: "Finished prototype." },
    ],
  },
  "wondie-car-rental": {
    category: "Web application",
    sections: [
      {
        title: "Overview",
        body: "A vehicle showcase site with a rental search preview and date validation.",
      },
      {
        title: "Technology",
        body: "Built with Next.js, React, TypeScript and Tailwind CSS, with Prisma and Neon for data, Three.js, Motion for animation and Zod for validation.",
      },
      {
        title: "Status",
        body: "In progress. Live availability, bookings and email delivery are not implemented yet.",
      },
    ],
  },
  "student-management-system": {
    category: "Desktop application",
    sections: [
      {
        title: "Overview",
        body: "A desktop application for managing student records, designed around a dashboard interface.",
      },
      {
        title: "Implementation",
        body: "The repository documents login and local role management, student CRUD, duplicate-ID protection, search, department filtering, sortable columns, dashboard statistics and CSV export.",
      },
      {
        title: "Storage and interface",
        body: "Uses SQLite persistence, light and dark appearance modes, a fade-in animation and a custom SVG application icon.",
      },
    ],
  },
  "codealpha-sudoku-solver": {
    category: "Desktop application",
    sections: [
      {
        title: "Overview",
        body: "A desktop Sudoku app that validates and solves 9\u00d79 puzzles.",
      },
      {
        title: "Features",
        body: "Saves puzzle files and exports CSV.",
      },
      {
        title: "Technology",
        body: "Written in C++17 with Qt 6 Widgets and Qt Concurrent, built with CMake and tested with QtTest.",
      },
    ],
  },
};
