import type { ComponentType, SVGProps } from 'react';
import { Code, ChartLineArrowUp, Pencil, Palette, Megaphone, Database, Briefcase, GraduationCap } from '@gravity-ui/icons';

type Icon = ComponentType<SVGProps<SVGSVGElement>>;

export type Category = { slug: string; name: string; icon: Icon; hue: number };

export const CATEGORIES: Category[] = [
  { slug: 'web-development', name: 'Web Development', icon: Code, hue: 268 },
  { slug: 'affiliate-marketing', name: 'Affiliate Marketing', icon: ChartLineArrowUp, hue: 42 },
  { slug: 'writing', name: 'Writing', icon: Pencil, hue: 200 },
  { slug: 'design', name: 'UI/UX Design', icon: Palette, hue: 320 },
  { slug: 'digital-marketing', name: 'Digital Marketing', icon: Megaphone, hue: 12 },
  { slug: 'data', name: 'Data & Analytics', icon: Database, hue: 230 },
  { slug: 'business', name: 'Business', icon: Briefcase, hue: 90 },
  { slug: 'other', name: 'Other', icon: GraduationCap, hue: 285 },
];

export const getCategory = (slug: string) => CATEGORIES.find(c => c.slug === slug) ?? CATEGORIES[CATEGORIES.length - 1];

export const LEVELS = ['Beginner', 'Intermediate', 'Advanced'] as const;

export type Course = {
  id: string;
  title: string;
  instructor: string;
  category: string;
  summary: string;
  description: string;
  outcomes: string[];
  level: string;
  duration: string;
  lessons: number;
  price: number;
  rating: number;
  students: number;
  featured?: boolean;
  images?: string[];
};

export const SAMPLE_COURSES: Course[] = [
  { id: 'fullstack-web-bootcamp', title: 'Full-Stack Web Development Bootcamp', instructor: 'Tolu Adebayo', category: 'web-development', summary: 'Go from zero to building and deploying real web apps with HTML, CSS, JavaScript and React.', description: 'A hands-on bootcamp for complete beginners. You will build five portfolio projects, learn how the web works, write modern JavaScript, build interfaces with React and deploy your work online so employers and clients can see it.', outcomes: ['Build responsive websites', 'Write modern JavaScript', 'Build apps with React', 'Deploy to the web'], level: 'Beginner', duration: '12 weeks', lessons: 86, price: 45000, rating: 4.9, students: 2140, featured: true, images: ['/images/course-fullstack-web-bootcamp.jpg'] },
  { id: 'nextjs-pro', title: 'React & Next.js for Real Projects', instructor: 'Chidi Okafor', category: 'web-development', summary: 'Ship fast, production-ready web apps with Next.js, APIs and databases.', description: 'Level up from React basics to shipping complete products. Covers routing, server rendering, APIs, authentication, databases and deployment, with a capstone SaaS project.', outcomes: ['Next.js App Router', 'Auth & databases', 'API design', 'Capstone SaaS project'], level: 'Intermediate', duration: '8 weeks', lessons: 54, price: 35000, rating: 4.8, students: 980, images: ['/images/course-nextjs-pro.jpg'] },
  { id: 'affiliate-marketing-mastery', title: 'Affiliate Marketing Mastery', instructor: 'Amaka Eze', category: 'affiliate-marketing', summary: 'Earn commissions online by promoting products the right way, step by step.', description: 'Learn how affiliate marketing really works: choosing a niche and offers, building an audience, creating content that converts, tracking results and scaling to a dependable side income.', outcomes: ['Pick profitable niches', 'Find quality offers', 'Content that converts', 'Track and scale'], level: 'Beginner', duration: '6 weeks', lessons: 40, price: 20000, rating: 4.7, students: 3310, featured: true, images: ['/images/course-affiliate-marketing-mastery.jpg'] },
  { id: 'freelance-writing', title: 'Freelance Writing: Get Paid to Write', instructor: 'Funmi Bello', category: 'writing', summary: 'Find clients, pitch with confidence and build a writing career from campus.', description: 'Everything you need to start earning as a freelance writer: finding your niche, writing samples, pitching clients, pricing your work and delivering articles clients love.', outcomes: ['Build a portfolio', 'Pitch clients', 'Price your work', 'Write publish-ready articles'], level: 'Beginner', duration: '5 weeks', lessons: 32, price: 15000, rating: 4.8, students: 1650, featured: true, images: ['/images/course-freelance-writing.jpg'] },
  { id: 'copywriting-that-sells', title: 'Copywriting That Sells', instructor: 'Ngozi Umeh', category: 'writing', summary: 'Write ads, landing pages and emails that turn readers into buyers.', description: 'Master the psychology and structure behind persuasive copy. Write headlines, sales pages, emails and social ads, with real briefs and feedback on every assignment.', outcomes: ['Headline formulas', 'Sales page structure', 'Email sequences', 'Ad copy'], level: 'Intermediate', duration: '6 weeks', lessons: 38, price: 25000, rating: 4.9, students: 1220, images: ['/images/course-copywriting-that-sells.jpg'] },
  { id: 'ui-ux-design', title: 'UI/UX Design with Figma', instructor: 'Kemi Alade', category: 'design', summary: 'Design beautiful, usable apps and websites — from research to prototype.', description: 'Learn the full design process: user research, wireframes, visual design and interactive prototypes in Figma. Finish with three case studies for your portfolio.', outcomes: ['User research', 'Wireframing', 'Visual design in Figma', 'Portfolio case studies'], level: 'Beginner', duration: '8 weeks', lessons: 48, price: 30000, rating: 4.8, students: 1470, images: ['/images/course-ui-ux-design.jpg'] },
  { id: 'social-media-marketing', title: 'Social Media Marketing & Content', instructor: 'Ifeoma Nwosu', category: 'digital-marketing', summary: 'Grow brands on Instagram, TikTok and X with content that performs.', description: 'Plan, create and grow. Learn content strategy, short-form video, captions, analytics and paid ads, and land your first social media management client.', outcomes: ['Content strategy', 'Short-form video', 'Paid ads basics', 'Land clients'], level: 'Beginner', duration: '6 weeks', lessons: 36, price: 18000, rating: 4.6, students: 2050, images: ['/images/course-social-media-marketing.jpg'] },
  { id: 'data-analysis-excel', title: 'Data Analysis with Excel & SQL', instructor: 'Emeka Obi', category: 'data', summary: 'Turn raw data into clear insights with spreadsheets, SQL and dashboards.', description: 'Learn to clean, analyse and visualise data. Covers Excel formulas and pivot tables, SQL queries and building dashboards that answer real business questions.', outcomes: ['Excel & pivot tables', 'SQL queries', 'Dashboards', 'Present insights'], level: 'Beginner', duration: '7 weeks', lessons: 44, price: 28000, rating: 4.7, students: 1130, images: ['/images/course-data-analysis-excel.jpg'] },
  { id: 'student-startup', title: 'Start a Business While in School', instructor: 'Seyi Lawal', category: 'business', summary: 'Validate an idea, find customers and launch a lean student business.', description: 'A practical course for student founders: finding a problem worth solving, validating it cheaply, pricing, simple branding and getting your first paying customers.', outcomes: ['Validate ideas', 'Price & sell', 'Lean branding', 'First customers'], level: 'Beginner', duration: '4 weeks', lessons: 24, price: 12000, rating: 4.6, students: 870, images: ['/images/course-student-startup.jpg'] },
];

export type Mentor = {
  id: string;
  name: string;
  mentor: string;
  category: string;
  description: string;
  location: string;
  phone: string;
  whatsapp?: string;
  email?: string;
  priceFrom?: number;
};

export const SAMPLE_MENTORS: Mentor[] = [
  { id: 'm1', name: '1:1 Code Reviews & Debugging', mentor: 'Tolu Adebayo', category: 'web-development', description: 'Weekly sessions to review your code, fix bugs and plan your next project.', location: 'Online · Lagos', phone: '+234 807 990 1123', whatsapp: '2348079901123', priceFrom: 8000 },
  { id: 'm2', name: 'Affiliate Funnel Coaching', mentor: 'Amaka Eze', category: 'affiliate-marketing', description: 'Get your affiliate funnel and content plan reviewed by someone earning from it.', location: 'Online', phone: '+234 809 556 2210', whatsapp: '2348095562210', priceFrom: 10000 },
  { id: 'm3', name: 'Writing Portfolio Review', mentor: 'Funmi Bello', category: 'writing', description: 'Detailed feedback on your writing samples and pitches before you send them.', location: 'UNILAG · Online', phone: '+234 810 445 9087', email: 'funmi@skillyard.ng', priceFrom: 6000 },
  { id: 'm4', name: 'Design Critique Sessions', mentor: 'Kemi Alade', category: 'design', description: 'Live critique of your Figma designs and portfolio case studies.', location: 'Abuja · Online', phone: '+234 803 667 1290', whatsapp: '2348036671290', priceFrom: 9000 },
  { id: 'm5', name: 'Career & Internship Guidance', mentor: 'Seyi Lawal', category: 'business', description: 'CV reviews, mock interviews and help landing tech internships.', location: 'OAU Ile-Ife · Online', phone: '+234 815 334 2219', whatsapp: '2348153342219', priceFrom: 5000 },
  { id: 'm6', name: 'SQL & Excel Tutoring', mentor: 'Emeka Obi', category: 'data', description: 'Patient tutoring for data assignments, projects and interview prep.', location: 'UNN · Online', phone: '+234 816 772 0943', whatsapp: '2348167720943', priceFrom: 7000 },
];

export const naira = (n: number) => `₦${n.toLocaleString('en-NG')}`;

export const whatsappLink = (num: string, text: string) =>
  `https://wa.me/${num}?text=${encodeURIComponent(text)}`;

export const matches = (q: string, ...fields: string[]) => {
  const s = q.trim().toLowerCase();
  return !s || fields.some(f => f.toLowerCase().includes(s));
};
