import { Project, SkillCategory, Experience, ContactLink } from '@/types';

// 프로필 정보
export const profile = {
  name: '오중록',
  role: 'Full Stack Developer',
  bio: '사용자 경험을 최우선으로 생각하는 개발자입니다. 최신 기술을 활용하여 효율적이고 아름다운 웹 애플리케이션을 만듭니다.',
  image: '/profile.jpg',
  email: 'your.email@example.com',
};

// 스킬 데이터
export const skills: SkillCategory[] = [
  {
    category: 'Frontend',
    skills: [
      { name: 'React', level: 5 },
      { name: 'Next.js', level: 5 },
      { name: 'TypeScript', level: 4 },
      { name: 'Tailwind CSS', level: 5 },
      { name: 'HTML/CSS', level: 5 },
    ],
  },
  {
    category: 'Backend',
    skills: [
      { name: 'Node.js', level: 4 },
      { name: 'Express', level: 4 },
      { name: 'PostgreSQL', level: 3 },
      { name: 'MongoDB', level: 3 },
      { name: 'REST API', level: 4 },
    ],
  },
  {
    category: 'Tools',
    skills: [
      { name: 'Git', level: 4 },
      { name: 'Docker', level: 3 },
      { name: 'Figma', level: 4 },
      { name: 'VS Code', level: 5 },
      { name: 'Vercel', level: 4 },
    ],
  },
];

// 경력 데이터
export const experiences: Experience[] = [
  {
    id: '1',
    company: '테크 컴퍼니',
    position: 'Senior Frontend Developer',
    period: '2022.03 - 현재',
    description: [
      'Next.js 기반 웹 애플리케이션 개발 및 유지보수',
      '성능 최적화를 통한 로딩 속도 40% 개선',
      '재사용 가능한 컴포넌트 라이브러리 구축',
    ],
    achievements: [
      'Lighthouse 성능 점수 90점 이상 달성',
      '월간 활성 사용자 200% 증가',
    ],
  },
  {
    id: '2',
    company: '스타트업',
    position: 'Full Stack Developer',
    period: '2020.01 - 2022.02',
    description: [
      '웹 서비스 전반적인 개발 및 배포',
      'RESTful API 설계 및 구현',
      'AWS 인프라 구축 및 관리',
    ],
    achievements: [
      'MVP 개발 3개월 내 완료',
      '시리즈 A 투자 유치 성공',
    ],
  },
];

// 프로젝트 데이터
export const projects: Project[] = [
  {
    id: 'ecommerce-platform',
    title: '이커머스 플랫폼',
    category: 'development',
    description: '현대적인 UI/UX를 갖춘 전자상거래 플랫폼',
    problem: '기존 쇼핑몰의 복잡한 UI와 느린 성능 문제',
    goal: '직관적인 인터페이스와 빠른 성능을 제공하는 쇼핑 플랫폼 구축',
    role: 'Frontend Lead Developer',
    contribution: '전체 프론트엔드 아키텍처 설계 및 개발 (70%)',
    techStack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Redux Toolkit', 'Stripe'],
    links: {
      github: 'https://github.com/yourusername/ecommerce',
      demo: 'https://demo.example.com',
    },
    features: [
      '실시간 재고 관리 시스템',
      '결제 시스템 통합 (Stripe)',
      '반응형 디자인',
      '장바구니 및 위시리스트 기능',
    ],
    achievements: [
      '초기 로딩 속도 2초 이내 달성',
      '모바일 전환율 35% 향상',
    ],
    image: '/projects/ecommerce.jpg',
  },
  {
    id: 'portfolio-builder',
    title: '포트폴리오 빌더',
    category: 'development',
    description: '드래그 앤 드롭으로 포트폴리오를 만드는 서비스',
    problem: '개발자들이 포트폴리오를 만드는데 시간이 오래 걸림',
    goal: '누구나 쉽게 전문적인 포트폴리오를 만들 수 있는 도구 제공',
    role: 'Full Stack Developer',
    contribution: '기획부터 배포까지 전체 개발 (100%)',
    techStack: ['React', 'Node.js', 'MongoDB', 'Express', 'AWS'],
    links: {
      github: 'https://github.com/yourusername/portfolio-builder',
      demo: 'https://portfolio-builder.example.com',
    },
    features: [
      '드래그 앤 드롭 인터페이스',
      '다양한 템플릿 제공',
      '실시간 미리보기',
      'PDF 내보내기 기능',
    ],
    achievements: [
      '출시 3개월 내 1,000명 사용자 확보',
      '평균 제작 시간 80% 단축',
    ],
    image: '/projects/portfolio.jpg',
  },
  {
    id: 'task-management',
    title: '태스크 관리 앱',
    category: 'development',
    description: '팀 협업을 위한 프로젝트 관리 도구',
    problem: '기존 도구들의 복잡한 기능과 높은 가격',
    goal: '심플하고 효율적인 팀 협업 도구 개발',
    role: 'Frontend Developer',
    contribution: 'UI/UX 개선 및 실시간 동기화 기능 개발 (60%)',
    techStack: ['React', 'TypeScript', 'Firebase', 'Material-UI'],
    links: {
      github: 'https://github.com/yourusername/task-app',
      demo: 'https://tasks.example.com',
    },
    features: [
      '실시간 협업 기능',
      '칸반 보드 뷰',
      '알림 시스템',
      '파일 첨부 기능',
    ],
    achievements: [
      '팀 생산성 50% 향상',
      '일일 활성 사용자 500명 달성',
    ],
    image: '/projects/tasks.jpg',
  },
];

// 연락처 링크
export const contactLinks: ContactLink[] = [
  {
    name: 'Email',
    url: 'mailto:your.email@example.com',
    icon: 'email',
  },
  {
    name: 'GitHub',
    url: 'https://github.com/yourusername',
    icon: 'github',
  },
  {
    name: 'LinkedIn',
    url: 'https://linkedin.com/in/yourusername',
    icon: 'linkedin',
  },
];

