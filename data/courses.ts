export interface Course {
  id: string;
  title: string;
  category: string;
  icon: string;
  color: string;
  description: string;
}

export const courses: Course[] = [
  {
    id: "1",
    title: "Web Development Masterclass",
    category: "Development",
    icon: "💻",
    color: "from-purple-600 to-blue-600",
    description:
      "Learn HTML, CSS, JavaScript and modern web development through practical lessons.",
  },
  {
    id: "2",
    title: "Python Programming",
    category: "Programming",
    icon: "🐍",
    color: "from-blue-600 to-cyan-500",
    description:
      "Learn Python programming, important concepts and practical coding skills.",
  },
  {
    id: "3",
    title: "UI/UX Design",
    category: "Design",
    icon: "🎨",
    color: "from-pink-600 to-purple-600",
    description:
      "Explore UI/UX principles, design tools and user-friendly interface creation.",
  },
];