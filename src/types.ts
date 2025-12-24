export interface Project {
  id: string;
  title: string;
  description: string;
  tech: string[];
  link: string;
  category: "Fullstack" | "Backend" | "Frontend";
  image: string;
}

export interface Skill {
  name: string;
  icon: string;
  category: "Frontend" | "Backend" | "Tools" | "Language";
}

export interface ChatMessage {
  role: "user" | "assistant";
  content: string;
}
