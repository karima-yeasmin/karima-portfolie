export const profile = {
  name: "Karima Yeasmin",
  shortName: "Karima",
  designation: "Frontend Web Developer",
  tagline: "Always Learning • Always Building • Problem Solver",
  intro:
    " I build responsive and user-friendly web interfaces using React,JavaScript, and modern CSS. I enjoy learning new technologies,solving problems, and turning ideas into real-world projects. ",

  location: "Rajshahi, Bangladesh",
  availability: "Available for Full-Time & Freelance Projects",
  photo: "../../dist/images/karima.jpg",
  resumeUrl: "../../dist/Karima-Yeasmin-Resume-Final.pdf",
  resumeFileName: "Karima-Yeasmin-Resume-Final.pdf",
};

export const socials = [
  {
    name: "GitHub",
    handle: "@karima-dev",
    url: "https://github.com/karima-yeasmin",
    colorClass:
      "hover:border-zinc-900 hover:bg-zinc-900 hover:text-white dark:hover:border-zinc-100 dark:hover:bg-zinc-100 dark:hover:text-zinc-900",
  },
  {
    name: "LinkedIn",
    handle: "in/karima-rahman",
    url: "https://www.linkedin.com/in/karima-yeasmin/",
    colorClass: "hover:border-[#0A66C2] hover:bg-[#0A66C2] hover:text-white",
  },
  // {
  //   name: 'Twitter',
  //   handle: '@karima_codes',
  //   url: 'https://x.com/',
  //   colorClass: 'hover:border-sky-600 hover:bg-sky-600 hover:text-white',
  // },
  {
    name: "Facebook",
    handle: "karima.rahman.dev",
    url: "https://www.facebook.com/yeasmin.julie.2025",
    colorClass: "hover:border-[#1877F2] hover:bg-[#1877F2] hover:text-white",
  },
];

export const about = {
  headline:
    "Curious mind, clean components, and a lifelong love for building things that feel effortless.",
  journey:
    "My journey into programming started with a curiosity about how websites work and how ideas can be turned into real digital experiences.I started learning HTML, CSS, and JavaScript. Later, I explored React, Next.js, and Tailwind CSS to build modern and responsive user interfaces.As I continued learning, I became interested in backend development, APIs, and databases. I am now improving my skills through hands-on projects and continuous practice.I believe programming is a journey of learning, problem-solving, and growth. My goal is to become a skilled developer and build useful applications that solve real-world problems.",
  workEnjoyed:
    "I enjoy building clean, responsive, and user-friendly websites. I like working with React, JavaScript, and Tailwind CSS, creating reusable components, solving coding problems, and learning new technologies. I also enjoy exploring backend development and understanding how complete web applications work.",
  hobbies: [
   {
    title: 'Sketching',
    detail: 'I enjoy sketching and expressing my creativity through art and drawing.',
  },
  {
    title: 'Cooking',
    detail: 'I love trying new recipes and exploring different foods.',
  },
  {
    title: 'Travelling',
    detail: 'I enjoy exploring new places, discovering new experiences, and learning about different cultures.',
  },
  ],
  personalityTraits: [
    "Curious and eager to learn",
    "Patient when solving problems",
    "Creative and open to new ideas",
    "Focused on improving my skills",
  ],
};

export const skillCategories = [
  {
    id: "frontend",
    label: "Frontend Development",
    summary: "Building responsive and user-friendly web interfaces.",
    skills: [
      { name: "HTML5", tag: "Foundation" },
      { name: "CSS3", tag: "Styling" },
      { name: "JavaScript (ES6+)", tag: "Core" },
      { name: "React.js", tag: "UI Library" },
      { name: "Next.js", tag: "Framework" },
      { name: "Tailwind CSS", tag: "Styling" },
    ],
  },
  {
    id: "backend",
    label: "Backend Development",
    summary: "Learning server-side development, APIs, and databases.",
    skills: [
      { name: "Node.js", tag: "Runtime" },
      { name: "Express.js", tag: "Framework" },
      { name: "REST APIs", tag: "API" },
      { name: "MongoDB", tag: "Database" },
      { name: "PostgreSQL", tag: "Database" },
      { name: "JWT Authentication", tag: "Authentication" },
    ],
  },
  {
    id: "tools",
    label: "Tools & Technologies",
    summary: "Tools I use for coding, testing, and project development.",
    skills: [
      { name: "Git", tag: "Version Control" },
      { name: "GitHub", tag: "Code Hosting" },
      { name: "VS Code", tag: "Code Editor" },
      { name: "Postman", tag: "API Testing" },
      { name: "Vite", tag: "Build Tool" },
      { name: "Vercel", tag: "Deployment" },
    ],
  },
];

export const education = [
  
    {
    degree: "Diploma in Homoeopathic Medicine",
    institution: "Rajshahi Homoeopathic Medical College",
    period: "2nd Year — Currently Studying",
    grade: "Ongoing",
    highlights: [
      "Currently continuing my studies in Homoeopathic Medicine.",
    ]
  },
  {
    degree: "Bachelor of Arts (BA)",
    institution: "National College",
    period: "2nd Year — Currently Studying",
    grade: "Ongoing",
    highlights: [
      "Pursuing undergraduate studies in Arts.",
    ]
  },
  
  {
    degree: "Higher Secondary Certificate (HSC) — Science",
    institution: "Mundomala women's Degree College",
    period: "2021 – 2022",
    grade: "Completed",
    highlights: [
      "Focused on Higher Mathematics, Physics, and Information & Communication Technology (ICT).",
    ]
  },
];

// export const experience = [
//   {
//     role: "Frontend Developer (React)",
//     company: "PixelCraft Studio",
//     type: "Full-Time",
//     period: "Jun 2024 – Present",
//     location: "Dhaka (Hybrid)",
//     achievements: [
//       "Engineered modular React + Tailwind UI dashboards used by 8,000+ monthly active users across SaaS client portals.",
//       "Reduced initial JavaScript bundle payload by 32% through route-level code splitting and memoized data tables.",
//       "Partnered closely with product designers to ship WCAG AA-compliant forms, responsive navigation, and dark/light theme tokens.",
//     ],
//   },
//   {
//     role: "Web Development Intern",
//     company: "NextWave Digital",
//     type: "Internship",
//     period: "Jan 2024 – May 2024",
//     location: "Dhaka",
//     achievements: [
//       "Built 18+ reusable UI primitives (modals, filter drawers, toast notifications, data cards) documented for a 5-person dev team.",
//       "Integrated RESTful endpoints with optimistic loading states and graceful error boundaries.",
//       "Improved mobile Lighthouse accessibility and performance scores from 74 to 96 across flagship landing pages.",
//     ],
//   },
// ];

export const projects = [
  {
    slug: "movie-world",
  name: "Movie World",
  category: "Frontend Development • Movie Discovery App",
  year: "2026",
    image: "../../dist/images/movie.png",
    shortSummary:
    "A movie discovery web application where users can explore movies and enjoy a movie-focused browsing experience.",
  description:
    "Movie World is a React-based web application built to explore and discover movies through a user-friendly interface.",
  techStack: [
    "React.js",
    "JavaScript",
    "CSS",
    "Vite",
  ],
  liveUrl: "https://movie-world-pi.vercel.app/",
  githubClientUrl: "https://github.com/karima-yeasmin/Movie-World",
  role: "Frontend Developer",
  highlights: [
    "Built a movie discovery web application.",
    "Created a user-friendly interface for exploring movies.",
    "Deployed the application using Vercel.",
  ],
  challenges: ["Understanding how to fetch and display movie data from an API.",
  "Managing loading and error states while fetching movie information.",
  "Creating a responsive layout that works well on different screen sizes.",
  "Organizing movie information into reusable React components.",
  "Improving the user experience through a clean and simple interface.",],
  futurePlans: [
    "Improve movie search and filtering.",
    "Enhance the responsive design.",
  ],
  },
 
{
  slug: "book-borrow",
  name: "Book Borrow",
  category: "Web Application • Book Borrowing Platform",
  year: "2026",
  image: "../../dist/images/book.png",
  shortSummary:
    "A book borrowing platform where users can explore featured books, discover reading options, and view book details.",
  description:
    "Book Borrow is a web application designed to make book discovery and borrowing easier. It features a clean interface, featured book collections, book details, and options to explore and add books.",
  techStack: [
    "Next.js",
    "JavaScript",
    "React",
    "Tailwind CSS",
  ],
  liveUrl: "https://book-borrow-yzbu.vercel.app/",
  githubClientUrl: "https://github.com/karima-yeasmin/Book-Borrow",
  role: "Frontend Developer",
  highlights: [
    "Created a book discovery platform with a clean interface.",
    "Displayed featured books with titles, authors, and descriptions.",
    "Added book browsing and details sections.",
    "Deployed the application using Vercel.",
  ],
  challenges: [
    "Designing a clean and user-friendly book browsing interface.",
    "Organizing book information into reusable components.",
    "Making the layout responsive across different screen sizes.",
  ],
  futurePlans: [
    "Improve book search and filtering.",
    "Add user authentication.",
    "Improve the book borrowing workflow.",
  ],
},

  {
    slug: "eventhive-backend",
    name: "EventHive",
    category: "Backend Development • Event Booking API",
    year: "2026",
    image: "../../dist/images/Screenshot.png",
     shortSummary:
      "A backend application for managing events and bookings with secure authentication and role-based access control.",
    description:
      "EventHive is an event management and booking backend application. Users can register, log in, explore events, book tickets, view their bookings, and cancel bookings. Organizers can create, update, and manage their events.",
    techStack: [
      "Node.js",
      "Express.js",
      "TypeScript",
      "PostgreSQL",
      "JWT",
      "Zod",
      "REST API",
    ],
    liveUrl: "https://event-hive-backend-8jd7.vercel.app/",
    githubClientUrl: "https://github.com/karima-yeasmin/eventHive-backend",
    role: "Backend Developer",
    highlights: [
      "Implemented user registration and login with JWT authentication.",
      "Added role-based access control for organizers and attendees.",
      "Built event creation, searching, updating, and deletion APIs.",
      "Implemented booking creation, cancellation, and seat management.",
      "Used PostgreSQL and parameterized SQL queries.",
    ],
    challenges: [
      "Implementing secure authentication and role-based authorization.",
      "Managing available seats when bookings are created or cancelled.",
      "Organizing the backend using route, controller, and service layers.",
    ],
    futurePlans: [
      "Improve API documentation.",
      "Add more automated tests.",
      "Improve deployment and error monitoring.",
    ],
  },
];


export const craftPrinciples = [
  {
    id: "clarity",
    title: "Clean & Meaningful Code",
    metric: "Clarity First",
    summary:
      "I believe good code should be easy to read, understand, and maintain. I focus on keeping my code simple and organized.",
    exampleTitle: "Small Components, Better Structure",
    exampleBody:
      "I enjoy breaking complex interfaces into smaller reusable React components. This helps me keep projects organized and makes future improvements easier.",
  },
  {
    id: "creativity",
    title: "Creativity Meets Design",
    metric: "Ideas into Interfaces",
    summary:
      "I enjoy turning creative ideas into clean, attractive, and user-friendly web experiences.",
    exampleTitle: "Design with Purpose",
    exampleBody:
      "I explore layouts, colors, typography, and small interactions to create interfaces that look good and feel comfortable to use.",
  },
  {
    id: "learning",
    title: "Always Learning",
    metric: "Grow Every Day",
    summary:
      "Technology keeps changing, and I enjoy learning new things and improving my development skills step by step.",
    exampleTitle: "Learning Through Projects",
    exampleBody:
      "I practice JavaScript, React, and modern web technologies by building projects, exploring new concepts, and learning from my mistakes.",
  },
  {
    id: "problem-solving",
    title: "Curiosity & Problem Solving",
    metric: "Learn by Solving",
    summary:
      "I see coding challenges as opportunities to understand problems and discover better solutions.",
    exampleTitle: "Turning Challenges into Learning",
    exampleBody:
      "When something does not work as expected, I try to understand the reason, explore different approaches, and improve my solution.",
  },
];


export const nowItems = [
  {
    label: "CURRENTLY LEARNING",
    value: "JavaScript, React, Next.js & Backend Development",
  },
  {
    label: "PRACTICING",
    value: "Building projects and improving my coding skills",
  },
  {
    label: "EXPLORING",
    value: "REST APIs, PostgreSQL & Full Stack Development",
  },
  {
    label: "FUTURE GOAL",
    value: "Becoming a skilled Full Stack Developer",
  },
];

export const blogPosts = [
  {
    slug: "exploring-new-places-through-travelling",
    title: "Exploring New Places Through Travelling",
    date: "December 14, 2026",
    readTime: "3 min read",
    category: "Personal Life • Travelling",
    excerpt:
      "Travelling gives me a chance to explore new places, enjoy different surroundings, and create beautiful memories.",
    story: [
      "Travelling is one of the hobbies I enjoy. I love exploring new places, seeing different environments, and experiencing something new.",
      "Every place has something different to offer. New surroundings, beautiful views, and different experiences make travelling exciting for me.",
      "Travelling also gives me a break from my daily routine. It helps me refresh my mind and enjoy the world around me.",
      "For me, travelling is not just about visiting new places. It is about creating memories, learning new things, and enjoying every journey."
    ],
  },
  {
    slug: "cooking-makes-me-happy",
    title: "Cooking: A Hobby That Makes Me Happy",
    date: "December 20, 2026",
    readTime: "3 min read",
    category: "Personal Life • Cooking",
    excerpt:
      "From trying new recipes to exploring different tastes, cooking is a fun and creative way to spend my time.",
    story: [
      "Cooking is one of my favorite hobbies. I enjoy preparing different dishes, trying new recipes, and exploring new tastes.",
      "Sometimes I follow a recipe, and sometimes I enjoy experimenting with different ingredients. Every cooking experience gives me something new to learn.",
      "I like the process of preparing food and seeing how simple ingredients can become something delicious.",
      "For me, cooking is more than just making food. It is a creative activity that brings happiness and makes my free time more enjoyable."
    ],
  },
  {
    slug: "sketching-expressing-creativity",
    title: "Sketching: Expressing Creativity Through Art",
    date: "December 17, 2026",
    readTime: "3 min read",
    category: "Personal Life • Creativity",
    excerpt:
      "Sketching gives me a peaceful moment to express my creativity, explore ideas, and enjoy the beauty of drawing.",
    story: [
      "Sketching is a hobby that allows me to express my creativity. I enjoy drawing different things and turning simple ideas into sketches.",
      "When I sketch, I can focus on small details and enjoy the process of creating something with my own hands.",
      "It also gives me a peaceful break from my daily routine. I do not always focus on making a perfect drawing. I simply enjoy learning and improving through practice.",
      "For me, sketching is not just about art. It is a way to express ideas, explore creativity, and enjoy my own little world."
    ],
  },
];


export const contactInfo = {
  email: "karimayeasminjulie01@gmail.com",
  phone: "+880 1759880612",
  whatsappDisplay: "+880 1759880612",
  whatsappUrl:
    "https://wa.me/8801759880612",
  location: "Rajshahi, Bangladesh (UTC+6)",
  responseNote: "Typically replies within a few hours.",
};
