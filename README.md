# 포트폴리오 웹사이트

Next.js 기반의 모던한 포트폴리오 웹사이트입니다.

## 🚀 주요 기능

- **반응형 디자인**: 모바일, 태블릿, 데스크톱 모든 기기에 최적화
- **다크 모드**: 라이트/다크 테마 지원
- **부드러운 애니메이션**: Framer Motion을 활용한 인터랙티브한 UI
- **프로젝트 필터링**: 카테고리별 프로젝트 필터링 기능
- **SEO 최적화**: 검색 엔진 최적화 적용

## 📋 섹션 구성

1. **Hero**: 메인 랜딩 섹션
2. **About**: 자기소개, 스킬, 경력 타임라인
3. **Projects**: 프로젝트 카드 및 상세 정보
4. **Contact**: 연락처 정보 및 문의 폼

## 🛠️ 기술 스택

- **Framework**: Next.js 16
- **언어**: TypeScript
- **스타일링**: Tailwind CSS
- **애니메이션**: Framer Motion
- **아이콘**: React Icons
- **테마**: next-themes

## 📦 설치 및 실행

### 설치
```bash
npm install
```

### 개발 서버 실행
```bash
npm run dev
```

브라우저에서 [http://localhost:3000](http://localhost:3000)을 열어 확인하세요.

### 프로덕션 빌드
```bash
npm run build
npm start
```

## 📝 커스터마이징

### 1. 개인 정보 수정
`data/portfolio.ts` 파일에서 다음 정보를 수정하세요:
- 프로필 정보 (이름, 역할, 자기소개)
- 스킬 목록
- 경력 정보
- 프로젝트 정보
- 연락처 링크

### 2. 메타데이터 수정
`app/layout.tsx` 파일에서 SEO 메타데이터를 수정하세요.

### 3. 컬러 테마 수정
`components/ui/` 폴더의 컴포넌트들에서 Tailwind CSS 클래스를 수정하여 색상을 변경할 수 있습니다.

## 📁 프로젝트 구조

```
portpolio_app/
├── app/                    # Next.js 앱 디렉토리
│   ├── layout.tsx         # 루트 레이아웃
│   ├── page.tsx           # 메인 페이지
│   └── globals.css        # 전역 스타일
├── components/            # React 컴포넌트
│   ├── layout/           # 레이아웃 컴포넌트
│   ├── sections/         # 섹션 컴포넌트
│   └── ui/               # UI 컴포넌트
├── data/                 # 데이터 파일
│   └── portfolio.ts      # 포트폴리오 데이터
├── types/                # TypeScript 타입 정의
│   └── index.ts
└── providers/            # Context Providers
    └── ThemeProvider.tsx
```

## 🎨 디자인 특징

- **미니멀리즘**: 깔끔하고 전문적인 디자인
- **모바일 퍼스트**: 모바일 우선 반응형 디자인
- **부드러운 전환**: 섹션 간 스크롤 및 애니메이션
- **접근성**: 키보드 네비게이션 및 스크린 리더 지원

## 📱 반응형 브레이크포인트

- **sm**: 640px
- **md**: 768px
- **lg**: 1024px
- **xl**: 1280px

## 🔧 추가 개선 사항

향후 추가할 수 있는 기능:
- [ ] 이메일 폼 실제 연동 (EmailJS)
- [ ] 블로그 섹션 추가
- [ ] 다국어 지원 (i18n)
- [ ] 프로젝트 상세 페이지 동적 라우팅
- [ ] 이미지 최적화 (WebP)
- [ ] 애니메이션 성능 최적화

## 📄 라이선스

MIT License

## 👤 작성자

오중록
- Email: your.email@example.com
- GitHub: [@yourusername](https://github.com/yourusername)
- LinkedIn: [Your Name](https://linkedin.com/in/yourusername)
