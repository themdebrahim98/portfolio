export interface Project {
  slug: string;
  title: string;
  description: string;
  longDescription: string;
  tags: string[];
  image?: string;
  link?: string;
  githubUrl?: string;
}

export const projects: Project[] = [

  {
    slug: "weshare-app",
    title: "WeShare",
    description: "Secure file and text sharing directly in the browser without login or signup.",
    longDescription: "WeShare facilitates instant peer-to-peer file and text sharing. By simply exchanging a unique 'Recipient ID', users can securely transfer data between devices without the need for registration or accounts. It prioritizes privacy and simplicity, making quick file swaps effortless.",
    tags: ["React.js", "WebSockets", "Node.js", "Express.js", "Material UI"],
    image: "https://images.unsplash.com/photo-1611606063065-ee7946f0787a?w=800&q=80",
    link: "https://weshare-yu73.onrender.com/",
    githubUrl: "https://github.com/themdebrahim98/WeShare"
  },
  {
    slug: "delicious-bites",
    title: "Delicious Bites",
    description: "An immersive food discovery and ordering application with a rich visual interface.",
    longDescription: "Delicious Bites is designed to make food discovery exciting. Users can explore various cuisines, view detailed recipes, and order their favorite meals. The application features a responsive design, smooth animations, and an intuitive user experience tailored for food enthusiasts.",
    tags: ["Next.js", "React.js", "Firebase", "Stripe"],
    image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=800&q=80",
    link: "#",
    githubUrl: "https://github.com/themdebrahim98/DeliciousBites"
  },
  {
    slug: "tic-tac-toe-ai",
    title: "Tic Tac Toe AI",
    description: "A challenging Tic-Tac-Toe game where you play against an unbeatable AI bot.",
    longDescription: "This project implements the Minimax algorithm to create an unbeatable Tic-Tac-Toe AI. It provides a fun yet challenging experience for users trying to outsmart the computer. The game features a clean UI, real-time game status updates, and logic to handle all edge cases of the classic game.",
    tags: ["JavaScript", "Minimax Algorithm", "Game Logic"],
    image: "https://images.unsplash.com/photo-1668901382969-8c73e450a1f5?w=800&q=80",
    link: "https://mdebrahim-tic-tac-toe-ai.netlify.app/",
    githubUrl: "https://github.com/themdebrahim98/TicTacToeAI"
  },
  {
    slug: "videoshare-app",
    title: "Videoshare",
    description: "A simple video sharing application like YouTube with upload and search features.",
    longDescription: "A fully functional video sharing platform inspired by YouTube. Users can securely log in via Email or Google, upload videos, search for content to watch, and view other users' uploads. It features a responsive video player and a clean content discovery interface.",
    tags: ["React.js", "Node.js", "Express.js", "MongoDB", "Firebase Auth", "mongoose"],
    image: "https://images.unsplash.com/photo-1611162616475-46b635cb6868?w=800&q=80",
    link: "https://videoshare-9qui.onrender.com/",
    githubUrl: "https://github.com/themdebrahim98/Videoshare"
  },
  {
    slug: "portfolio-website",
    title: "Personal Portfolio",
    description: "A modern, high-performance portfolio website built with Next.js and Tailwind CSS.",
    longDescription: "My personal professional portfolio showcasing my skills and projects. Features include a custom design system, dark mode support, complex animations with Framer Motion, and dynamic content management. Optimized for SEO and performance.",
    tags: ["Next.js", "Tailwind CSS", "Framer Motion"],
    image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=800&q=80",
    link: "#",
    githubUrl: "#"
  }
];

export interface ExperienceItem {
  type: "work" | "education";
  role: string;
  company: string;
  period: string;
  description: string;
}

export const experienceData: ExperienceItem[] = [
  {
    type: "work",
    role: "JavaScript Developer – React.js",
    company: "Webskitters Technology Solutions Pvt. Ltd.",
    period: "Jul 2024 – Present",
    description: "Developing responsive web apps with React.js/Next.js. Building reusable MUI components, integrating REST APIs & Firebase Auth, and implementing Stripe payments. Collaborating in Agile teams to optimize performance and fix bugs.",
  },
  {
    type: "work",
    role: "Front-End Developer",
    company: "Roulabs",
    period: "Aug 2023 – Jul 2024",
    description: "Built frontend functionality using React.js and Material UI. Integrated backend services via REST APIs, improved responsive design for cross-browser compatibility, and optimized component performance.",
  },
  {
    type: "education",
    role: "B.Tech in Computer Science",
    company: "Maulana Abul Kalam Azad University of Technology",
    period: "2019 – 2023",
    description: "Graduated with 8.76 CGPA. Gained strong foundation in Computer Science and Engineering principles.",
  },
];

export interface ServiceItem {
  icon: string; // We'll store icon name as string and map it in component, or keep it generic if using Lucide directly is tricky in data files without JSX
  title: string;
  description: string;
  tags: string[];
}

// Note: For Services, keeping the icon component in the data file requires the file to be .tsx or importing React. 
// For simplicity in a TS file, we might keep services in the component or genericize. 
// However, the user asked for "resume data" specifically. I'll add Experience data here first as it's purely text.

