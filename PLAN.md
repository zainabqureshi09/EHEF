# Ezaan Health & Education Foundation (EHEF) - Website Plan

## 1. Project Overview
A world-class, premium multi-page NGO website built to international standards (UNICEF, WHO, Aga Khan Foundation).

## 2. Technical Stack
- **Framework:** Next.js 15 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS + Vanilla CSS (for complex animations)
- **UI Components:** Shadcn UI
- **Animations:** Framer Motion + GSAP
- **CMS:** Sanity CMS (Headless)
- **Icons:** Lucide React / Custom SVG
- **Deployment:** Vercel (recommended)

## 3. Design System
### Colors
- **Primary Green:** `#2BB34A` (Vitality, Growth, Healthcare)
- **Primary Navy:** `#23374D` (Trust, Authority, Corporate)
- **Accent Blue:** `#1089FF` (Innovation, Clarity)
- **Background White:** `#FFFFFF`
- **Section Background:** `#F7F9FB`
- **Text Dark:** `#1A1A1A`
- **Glassmorphism:** White with 10-20% opacity + backdrop-blur.

### Typography
- **Headings:** Montserrat (Bold/SemiBold)
- **Body:** Poppins (Regular/Medium)
- **Accent:** Avenir-style (Clean, Modern)

### Visual Style
- Soft shadows (Box Shadow: `0 10px 30px rgba(0,0,0,0.05)`)
- Rounded corners (`radius: 1rem`)
- Large whitespace for luxury feel
- Scroll-triggered reveal animations

## 4. Sitemap (30 Pages)

### Core
1.  **Home** - Impact-focused hero, stats, program highlights.
2.  **About Us** - Story, Timeline, Purpose.
3.  **Founder Message** - Premium editorial layout.
4.  **Leadership & Governance** - Board, Advisors, Framework.
5.  **Mission, Vision & Values** - Infographic-led strategy.

### Healthcare Pillar
6.  **Healthcare Overview** - Philosophy & Service Model.
7.  **Free Medical Camps** - Process & Impact.
8.  **Community Health Outreach** - Rural & Mobile programs.
9.  **Preventive Healthcare** - Screenings & Vaccinations.
10. **Women Health Programs** - Maternal care.
11. **Child Health Programs** - Wellness & Nutrition.
12. **Elderly Care Programs** - Senior support.
13. **Physiotherapy & Rehabilitation** - Patient outcomes.
14. **Health Awareness Campaigns** - Public events.
15. **Healthcare Impact** - Dashboard with charts (Recharts/Chart.js).
16. **Healthcare Success Stories** - Magazine-style case studies.

### Education Pillar
17. **Education Overview** - Philosophy & Goals.
18. **Scholarships & Student Support** - Assistance programs.
19. **Digital Literacy Programs** - Computer training.
20. **Youth Development Programs** - Leadership & Guidance.
21. **Skills Development** - Vocational training.
22. **Education Impact** - Dashboard.
23. **Education Success Stories** - Case studies.

### Community & Growth
24. **Community Welfare** - Emergency assistance.
25. **Volunteer Network** - Journey & Opportunities.
26. **Partnerships** - Collaboration models.
27. **CSR Partnership Opportunities** - Corporate focus, packages.
28. **Sustainability & Future Roadmap** - 2026-2030 strategy.

### Conversion
29. **Donate & Support** - Multi-option donation funnel.
30. **Contact Us** - Advanced form + Map.

## 5. Implementation Phases
### Phase 1: Setup & Foundation
- Initialize Next.js 15 project.
- Configure Tailwind with theme colors and fonts.
- Set up Shadcn UI and base components (Button, Card, Input).
- Build Layout (Sticky Header with Mega Menu, Footer).

### Phase 2: Core Identity (Pages 1-5)
- Implementation of Home, About, Founder, Leadership, Mission.

### Phase 3: Healthcare Vertical (Pages 6-16)
- Build all health-related pages.
- Create the "Impact Dashboard" component.

### Phase 4: Education Vertical (Pages 17-23)
- Build all education-related pages.

### Phase 5: Community & Partnerships (Pages 24-28)
- Focus on CSR and Volunteer pages.

### Phase 6: Conversion & Finalization (Pages 29-30)
- Build Donation funnel and Contact page.
- SEO optimization, accessibility checks, and final polish.

## 6. Component Hierarchy
- `Layout`: Shared wrapper for all pages.
- `Navigation`: Mega menu with pillar-based links.
- `Hero`: Reusable hero section with different styles.
- `StatsGrid`: Animated counter cards.
- `ImpactCard`: Premium card with hover effects.
- `StorySection`: Magazine-style layout for case studies.
- `ImpactDashboard`: Data visualization components.
- `CtaSection`: High-conversion donation/partner sections.
