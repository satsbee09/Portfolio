// ─────────────────────────────────────────────────────────────────────────────
// PROJECT CONFIG
// ─────────────────────────────────────────────────────────────────────────────
// To control which projects appear on the HOMEPAGE, set `featured: true`.
// All projects always appear on the /projects page regardless of this flag.
// Max recommended featured projects on homepage: 6
// ─────────────────────────────────────────────────────────────────────────────

export interface Project {
  title: string;
  description: string;
  longDescription: string;
  tech: string[];
  category: 'Full Stack' | 'Frontend' | 'Backend';
  github: string;
  demo: string;
  stars: number;
  forks: number;
  status: 'Live' | 'In Progress' | 'Archived';
  featured: boolean; // ← SET THIS to show/hide on homepage
}

export const projects: Project[] = [
  // ── FEATURED ON HOMEPAGE ──────────────────────────────────────────────────

  {
    title: 'Smart Traffic Management System',
    description:
      'Real-time smart traffic management platform with live signal control and traffic flow optimization. Live on Vercel.',
    longDescription:
      'A TypeScript-powered smart traffic management platform with a live demo deployed on Vercel. Features real-time traffic monitoring, intelligent signal control, and traffic flow optimization — built as a collaborative project with a live production deployment.',
    tech: ['TypeScript', 'React', 'Node.js', 'Vercel'],
    category: 'Full Stack',
    github: 'https://github.com/Shiv0-6/Smart-Traffic-management-System',
    demo: 'https://smart-traffic-management-system-jet.vercel.app/',
    stars: 0,
    forks: 0,
    status: 'Live',
    featured: true, // ✅ shown on homepage
  },

  {
    title: 'GigShield AI',
    description:
      'AI-powered platform built for the DEVTRAIL Hackathon — helps gig workers understand contracts and know their rights.',
    longDescription:
      'Built during the DEVTRAIL Hackathon, GigShield AI uses artificial intelligence to help gig workers understand their contracts, identify unfair clauses, and know their rights. A full-stack JavaScript application tackling a real-world problem under time pressure.',
    tech: ['JavaScript', 'Node.js', 'AI/ML', 'HTML', 'CSS'],
    category: 'Full Stack',
    github: 'https://github.com/satsbee09/GigShield-AI',
    demo: 'https://github.com/satsbee09/GigShield-AI',
    stars: 0,
    forks: 0,
    status: 'Live',
    featured: true, // ✅ shown on homepage
  },

  {
    title: 'Movie Recommender System',
    description:
      'Python ML project that recommends movies using content-based filtering and cosine similarity.',
    longDescription:
      'A machine learning project built in Python that uses content-based filtering and collaborative filtering techniques to recommend movies. Applies data science fundamentals including pandas, scikit-learn, and cosine similarity.',
    tech: ['Python', 'Machine Learning', 'pandas', 'scikit-learn'],
    category: 'Backend',
    github: 'https://github.com/satsbee09/movie_recomneder-system',
    demo: 'https://github.com/satsbee09/movie_recomneder-system',
    stars: 0,
    forks: 0,
    status: 'Live',
    featured: true, // ✅ shown on homepage
  },

  {
    title: 'ArticBlog',
    description:
      'A full-featured blog platform with article creation, categories, and a clean reading experience.',
    longDescription:
      'ArticBlog is a JavaScript-based blogging platform that supports article creation, rich content, and category-based browsing. Built to practice full-stack web development with a focus on clean UI and smooth user experience.',
    tech: ['JavaScript', 'Node.js', 'HTML', 'CSS'],
    category: 'Full Stack',
    github: 'https://github.com/satsbee09/ArticBlog',
    demo: 'https://github.com/satsbee09/ArticBlog',
    stars: 0,
    forks: 0,
    status: 'Live',
    featured: true, // ✅ shown on homepage
  },

  {
    title: 'Hotel Management System',
    description:
      'Web-based hotel management system for handling room bookings, guest check-in/check-out, and reservations.',
    longDescription:
      'A hotel management system built with HTML, CSS, and JavaScript that handles room booking, guest check-in/check-out, and reservation tracking. A practical project applying web fundamentals to a real-world business domain.',
    tech: ['HTML', 'CSS', 'JavaScript'],
    category: 'Frontend',
    github: 'https://github.com/satsbee09/HOTELMAANGEMT_SYSTEM',
    demo: 'https://github.com/satsbee09/HOTELMAANGEMT_SYSTEM',
    stars: 0,
    forks: 0,
    status: 'Live',
    featured: true, // ✅ shown on homepage
  },

  {
    title: 'DSA — LeetCode',
    description:
      'Curated collection of LeetCode solutions in C++ covering arrays, trees, graphs, dynamic programming, and more.',
    longDescription:
      'An ongoing repository of LeetCode problem solutions written in C++. Covers core data structures and algorithms topics including arrays, linked lists, binary trees, graphs, dynamic programming, and sliding window. Actively maintained as part of daily DSA practice.',
    tech: ['C++', 'Data Structures', 'Algorithms', 'LeetCode'],
    category: 'Backend',
    github: 'https://github.com/satsbee09/DSA--Leetcode',
    demo: 'https://github.com/satsbee09/DSA--Leetcode',
    stars: 0,
    forks: 0,
    status: 'In Progress',
    featured: true, // ✅ shown on homepage
  },

  // ── NOT FEATURED (visible on /projects page only) ─────────────────────────

  {
    title: 'Backend Project',
    description:
      'Production-grade backend application covering REST APIs, JWT authentication, and database design patterns.',
    longDescription:
      'A comprehensive backend project built with Node.js and JavaScript, covering RESTful API design, JWT authentication, middleware patterns, and database integration. Focused on writing clean, scalable server-side code.',
    tech: ['JavaScript', 'Node.js', 'Express', 'REST API', 'JWT'],
    category: 'Backend',
    github: 'https://github.com/satsbee09/Backend-project',
    demo: 'https://github.com/satsbee09/Backend-project',
    stars: 0,
    forks: 0,
    status: 'In Progress',
    featured: false, // ○ hidden from homepage
  },

  {
    title: 'Backendall',
    description:
      'A comprehensive backend learning repository covering core server-side concepts with CSS-styled demos.',
    longDescription:
      'A learning-focused repository that consolidates backend development concepts — server setup, routing, middleware, and API patterns — alongside CSS-styled frontend demos. A hands-on reference built while mastering full-stack fundamentals.',
    tech: ['CSS', 'JavaScript', 'Node.js', 'HTML'],
    category: 'Backend',
    github: 'https://github.com/satsbee09/Backendall',
    demo: 'https://github.com/satsbee09/Backendall',
    stars: 0,
    forks: 0,
    status: 'In Progress',
    featured: false, // ○ hidden from homepage
  },

  {
    title: 'AR/VR Wildlife Project',
    description:
      'Immersive AR/VR experience bringing wildlife education to life through interactive 3D environments.',
    longDescription:
      'An augmented and virtual reality project focused on wildlife education. Users can explore interactive 3D animal environments and learn about ecosystems through immersive AR/VR experiences — blending technology with environmental awareness.',
    tech: ['AR/VR', 'Unity', '3D', 'Interactive'],
    category: 'Frontend',
    github: 'https://github.com/satsbee09/AR-VR_WlidLIfeProject',
    demo: 'https://github.com/satsbee09/AR-VR_WlidLIfeProject',
    stars: 0,
    forks: 0,
    status: 'In Progress',
    featured: false, // ○ hidden from homepage
  },

  {
    title: 'GitHub Portfolio Site',
    description:
      'Personal portfolio website hosted on GitHub Pages — the original HTML/CSS version of this portfolio.',
    longDescription:
      "The original version of Satyam's developer portfolio, built with pure HTML and CSS and deployed via GitHub Pages. Served as the foundation before this React-powered portfolio was created.",
    tech: ['HTML', 'CSS', 'GitHub Pages'],
    category: 'Frontend',
    github: 'https://github.com/satsbee09/satsbee09.github.io',
    demo: 'https://satsbee09.github.io',
    stars: 0,
    forks: 0,
    status: 'Live',
    featured: false, // ○ hidden from homepage
  },
];

// ─────────────────────────────────────────────────────────────────────────────
// Helpers — used by homepage and projects page
// ─────────────────────────────────────────────────────────────────────────────
export const featuredProjects = projects.filter((p) => p.featured);
export const allProjects = projects;
