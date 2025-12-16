// 프로젝트 타입 정의
export interface Project {
  id: string;
  title: string;
  category: 'development' | 'design' | 'other';
  description: string;
  problem: string;
  goal: string;
  role: string;
  contribution: string;
  techStack: string[];
  links: {
    github?: string;
    demo?: string;
    figma?: string;
  };
  features: string[];
  achievements: string[];
  image: string;
  images?: string[];
}

// 스킬 타입 정의
export interface Skill {
  name: string;
  level: number; // 1-5
  icon?: string;
}

export interface SkillCategory {
  category: 'Frontend' | 'Backend' | 'Tools' | 'Other';
  skills: Skill[];
}

// 경력 타입 정의
export interface Experience {
  id: string;
  company: string;
  position: string;
  period: string;
  description: string[];
  achievements?: string[];
}

// 연락처 타입 정의
export interface ContactLink {
  name: string;
  url: string;
  icon: string;
}

