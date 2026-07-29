import {
  Users, BookOpen, ShieldCheck, Sparkles, Library, FlaskConical, Cpu, Trophy, Bus, Monitor,
  Target, Eye, Heart, Award, Clock, FileText, Download, GraduationCap, MapPin, Phone, Mail,
  type LucideIcon,
} from 'lucide-react';

export const SCHOOL = {
  name: 'Indian Public School',
  city: 'Hajipur',
  full: 'Indian Public School, Hajipur',
  est: 1998,
  affiliation: 'Central Board of Secondary Education (CBSE), New Delhi',
  phone: '+91 90000 00000',
  emergency: '+91 91000 00000',
  email: 'info@ipshajipur.edu.in',
  admissionsEmail: 'admissions@ipshajipur.edu.in',
  address: 'Gandhi Maidan Road, Hajipur, Bihar 844101',
  hours: 'Monday – Saturday · 8:00 AM – 3:00 PM',
  officeHours: 'Monday – Friday · 9:00 AM – 1:00 PM',
};

export const HERO_IMG =
  'https://images.pexels.com/photos/8926848/pexels-photo-8926848.jpeg?auto=compress&cs=tinysrgb&w=1600';

export const PRINCIPAL_IMG =
  'https://images.pexels.com/photos/8423069/pexels-photo-8423069.jpeg?auto=compress&cs=tinysrgb&w=700';

export const CAMPUS_IMG =
  'https://images.pexels.com/photos/5147366/pexels-photo-5147366.jpeg?auto=compress&cs=tinysrgb&w=1000';

export type NavKey = 'home' | 'about' | 'academics' | 'facilities' | 'gallery' | 'admissions' | 'contact';

export const NAV_ITEMS: { key: NavKey; label: string }[] = [
  { key: 'home', label: 'Home' },
  { key: 'about', label: 'About' },
  { key: 'academics', label: 'Academics' },
  { key: 'facilities', label: 'Facilities' },
  { key: 'gallery', label: 'Gallery' },
  { key: 'admissions', label: 'Admissions' },
  { key: 'contact', label: 'Contact' },
];

export const WHY_CHOOSE: { icon: LucideIcon; title: string; desc: string }[] = [
  { icon: Users, title: 'Experienced Faculty', desc: 'Qualified, caring teachers with an average of 15+ years of experience.' },
  { icon: BookOpen, title: 'Modern Learning', desc: 'Smart classrooms and updated teaching methods aligned with NEP 2020.' },
  { icon: ShieldCheck, title: 'Safe Campus', desc: 'CCTV-monitored campus with trained staff and secure entry points.' },
  { icon: Sparkles, title: 'Holistic Development', desc: 'A balance of academics, sports, arts and life-skills for every child.' },
];

export const PRINCIPAL = {
  name: 'Dr. Anita Verma',
  role: 'Principal, Indian Public School Hajipur',
  quote:
    'At IPS Hajipur, we believe every child has unique potential. Our role is to nurture that potential in a safe, joyful environment — blending strong values with modern learning so students grow into confident, responsible citizens.',
};

export const HIGHLIGHTS: { value: number; suffix: string; label: string }[] = [
  { value: 2400, suffix: '+', label: 'Students' },
  { value: 120, suffix: '+', label: 'Faculty' },
  { value: 26, suffix: '', label: 'Years' },
  { value: 98, suffix: '%', label: 'Board Results' },
];

export const FACILITIES_PREVIEW: { icon: LucideIcon; title: string; desc: string; img: string }[] = [
  { icon: Library, title: 'Library', desc: '12,000+ books and digital archives.', img: 'https://images.pexels.com/photos/256517/pexels-photo-256517.jpeg?auto=compress&cs=tinysrgb&w=700' },
  { icon: FlaskConical, title: 'Science Lab', desc: 'Physics, Chemistry & Biology labs.', img: 'https://images.pexels.com/photos/8471913/pexels-photo-8471913.jpeg?auto=compress&cs=tinysrgb&w=700' },
  { icon: Cpu, title: 'Computer Lab', desc: 'Modern labs with high-speed access.', img: 'https://images.pexels.com/photos/7743253/pexels-photo-7743253.jpeg?auto=compress&cs=tinysrgb&w=700' },
  { icon: Trophy, title: 'Sports', desc: 'Courts, fields and trained coaches.', img: 'https://images.pexels.com/photos/8337470/pexels-photo-8337470.jpeg?auto=compress&cs=tinysrgb&w=700' },
  { icon: Bus, title: 'Transport', desc: 'GPS-enabled fleet across 30 routes.', img: 'https://images.pexels.com/photos/10584546/pexels-photo-10584546.jpeg?auto=compress&cs=tinysrgb&w=700' },
  { icon: Monitor, title: 'Smart Classroom', desc: 'Interactive digital teaching aids.', img: 'https://images.pexels.com/photos/18012456/pexels-photo-18012456.jpeg?auto=compress&cs=tinysrgb&w=700' },
];

export const NEWS: { date: string; title: string; excerpt: string; tag: string; img: string }[] = [
  {
    date: 'Jul 28, 2025',
    title: 'Admissions Open for 2026-27 Session',
    excerpt: 'Limited seats available from Nursery to Class XI. Apply early to secure your child’s place.',
    tag: 'Admissions',
    img: 'https://images.pexels.com/photos/8471913/pexels-photo-8471913.jpeg?auto=compress&cs=tinysrgb&w=600',
  },
  {
    date: 'Jul 15, 2025',
    title: 'IPS Student Wins State Science Olympiad',
    excerpt: 'Aarav of Class X brought home the gold medal at the Bihar State Science Olympiad.',
    tag: 'Achievement',
    img: 'https://images.pexels.com/photos/7869084/pexels-photo-7869084.jpeg?auto=compress&cs=tinysrgb&w=600',
  },
  {
    date: 'Jul 02, 2025',
    title: 'New Robotics & AI Lab Inaugurated',
    excerpt: 'A state-of-the-art STEM lab now powers hands-on learning in robotics and artificial intelligence.',
    tag: 'Campus',
    img: 'https://images.pexels.com/photos/7025567/pexels-photo-7025567.jpeg?auto=compress&cs=tinysrgb&w=600',
  },
];

export const LEADERSHIP: { name: string; role: string; img: string }[] = [
  { name: 'Dr. Anita Verma', role: 'Principal', img: PRINCIPAL_IMG },
  { name: 'Mr. S. Prasad', role: 'Vice Principal', img: 'https://images.pexels.com/photos/5212317/pexels-photo-5212317.jpeg?auto=compress&cs=tinysrgb&w=400' },
  { name: 'Ms. R. Khan', role: 'Head — Senior Secondary', img: 'https://images.pexels.com/photos/5212321/pexels-photo-5212321.jpeg?auto=compress&cs=tinysrgb&w=400' },
];

export const TIMELINE: { year: string; title: string; desc: string }[] = [
  { year: '1998', title: 'Foundation', desc: 'Indian Public School Hajipur established with 120 students and 8 teachers.' },
  { year: '2006', title: 'CBSE Affiliation', desc: 'Granted CBSE affiliation up to secondary level.' },
  { year: '2012', title: 'Senior Secondary', desc: 'Expanded to Class XII with Science, Commerce and Arts streams.' },
  { year: '2019', title: 'Smart Campus', desc: 'Introduced smart classrooms and a modern computer lab.' },
  { year: '2024', title: 'Robotics & AI Lab', desc: 'Inaugurated a dedicated STEM and robotics learning centre.' },
];

export const VALUES: { icon: LucideIcon; title: string; desc: string }[] = [
  { icon: Heart, title: 'Integrity', desc: 'We uphold honesty and strong moral principles in everything we do.' },
  { icon: Target, title: 'Excellence', desc: 'We pursue the highest standards in academics and character.' },
  { icon: Users, title: 'Respect', desc: 'We value every individual and celebrate diversity in our community.' },
  { icon: Sparkles, title: 'Innovation', desc: 'We embrace creativity and modern methods in teaching and learning.' },
];

export const MISSION =
  'To provide a nurturing learning environment that empowers every student to achieve academic excellence, develop strong character, and become a responsible, compassionate citizen ready to contribute to society.';
export const VISION =
  'To be the most trusted CBSE school in Hajipur — recognised for academic rigour, holistic development, and a culture of care that prepares students for the challenges of a changing world.';

export const CLASSES_OFFERED: { name: string; grades: string; desc: string }[] = [
  { name: 'Pre-Primary', grades: 'Nursery – UKG', desc: 'Play-based, activity-led foundational learning in a joyful setting.' },
  { name: 'Primary', grades: 'Class I – V', desc: 'Strong literacy and numeracy with hands-on exploration.' },
  { name: 'Middle', grades: 'Class VI – VIII', desc: 'Concept-driven curriculum with experiential learning.' },
  { name: 'Secondary', grades: 'Class IX – X', desc: 'CBSE board preparation with regular assessments.' },
  { name: 'Senior Secondary', grades: 'Class XI – XII', desc: 'Science, Commerce & Arts streams with career guidance.' },
];

export const CURRICULUM = [
  'CBSE curriculum aligned with NEP 2020',
  'NCERT-prescribed textbooks and resources',
  'Continuous and comprehensive evaluation',
  'Activity-based and project-based learning',
  'Focus on core literacy, numeracy and reasoning',
  'Integrated co-scholastic and life-skills education',
];

export const METHODOLOGY = [
  { icon: Target, title: 'Learner-Centred', desc: 'Lessons designed around each child’s pace and curiosity.' },
  { icon: BookOpen, title: 'Experiential Learning', desc: 'Learning by doing through labs, projects and field activities.' },
  { icon: Users, title: 'Collaborative', desc: 'Group work and peer learning build communication skills.' },
  { icon: Award, title: 'Continuous Assessment', desc: 'Regular feedback instead of one-time high-stakes exams.' },
];

export const EXAM_SYSTEM = [
  'Two terms per academic year with mid-term and annual exams.',
  'Periodic tests and unit assessments for steady tracking.',
  'Internal marks for projects, notebooks and co-scholastic areas.',
  'CBSE board examinations in Class X and Class XII.',
  'Detailed report cards shared with parents each term.',
];

export const DOWNLOADS: { title: string; size: string }[] = [
  { title: 'Admission Form 2026-27', size: 'PDF · 420 KB' },
  { title: 'Fee Structure', size: 'PDF · 180 KB' },
  { title: 'School Brochure', size: 'PDF · 2.1 MB' },
  { title: 'Academic Calendar', size: 'PDF · 310 KB' },
  { title: 'Syllabus — Class IX & X', size: 'PDF · 540 KB' },
  { title: 'Syllabus — Class XI & XII', size: 'PDF · 620 KB' },
];

export const FACILITIES_FULL: { icon: LucideIcon; title: string; desc: string; img: string }[] = [
  { icon: Library, title: 'Library', desc: 'A well-stocked library with 12,000+ books, journals, reference material and a digital reading corner that nurtures a lifelong love of reading.', img: 'https://images.pexels.com/photos/256517/pexels-photo-256517.jpeg?auto=compress&cs=tinysrgb&w=800' },
  { icon: FlaskConical, title: 'Science Laboratories', desc: 'Dedicated Physics, Chemistry and Biology labs with modern equipment where students learn through hands-on experimentation.', img: 'https://images.pexels.com/photos/8471913/pexels-photo-8471913.jpeg?auto=compress&cs=tinysrgb&w=800' },
  { icon: Cpu, title: 'Computer Lab', desc: 'High-speed internet, updated software and one-device-per-student access to build essential digital skills.', img: 'https://images.pexels.com/photos/7743253/pexels-photo-7743253.jpeg?auto=compress&cs=tinysrgb&w=800' },
  { icon: Trophy, title: 'Sports Complex', desc: 'Basketball and volleyball courts, a large playground and trained coaches encouraging fitness and teamwork.', img: 'https://images.pexels.com/photos/8337470/pexels-photo-8337470.jpeg?auto=compress&cs=tinysrgb&w=800' },
  { icon: Bus, title: 'Transport', desc: 'A GPS-enabled fleet of buses covering 30+ routes across Hajipur with trained attendants on every vehicle.', img: 'https://images.pexels.com/photos/10584546/pexels-photo-10584546.jpeg?auto=compress&cs=tinysrgb&w=800' },
  { icon: Monitor, title: 'Smart Classrooms', desc: 'Interactive digital boards and multimedia teaching aids that make lessons engaging and easy to understand.', img: 'https://images.pexels.com/photos/18012456/pexels-photo-18012456.jpeg?auto=compress&cs=tinysrgb&w=800' },
  { icon: Sparkles, title: 'Robotics & AI Lab', desc: 'A STEM-focused lab where students explore robotics, coding and artificial intelligence through projects.', img: 'https://images.pexels.com/photos/7869084/pexels-photo-7869084.jpeg?auto=compress&cs=tinysrgb&w=800' },
  { icon: BookOpen, title: 'Arts & Music Room', desc: 'Dedicated spaces for art, craft, vocal and instrumental music that support creative expression.', img: 'https://images.pexels.com/photos/8535238/pexels-photo-8535238.jpeg?auto=compress&cs=tinysrgb&w=800' },
];

export type GalleryCat = 'Campus' | 'Sports' | 'Events' | 'Annual Day' | 'Laboratories';
export const GALLERY_CATEGORIES: GalleryCat[] = ['Campus', 'Sports', 'Events', 'Annual Day', 'Laboratories'];

export const GALLERY: { src: string; alt: string; cat: GalleryCat }[] = [
  { src: 'https://images.pexels.com/photos/5147366/pexels-photo-5147366.jpeg?auto=compress&cs=tinysrgb&w=800', alt: 'School campus building exterior', cat: 'Campus' },
  { src: 'https://images.pexels.com/photos/8926848/pexels-photo-8926848.jpeg?auto=compress&cs=tinysrgb&w=800', alt: 'Students and teacher in courtyard', cat: 'Campus' },
  { src: 'https://images.pexels.com/photos/8337470/pexels-photo-8337470.jpeg?auto=compress&cs=tinysrgb&w=800', alt: 'Students playing basketball', cat: 'Sports' },
  { src: 'https://images.pexels.com/photos/8926889/pexels-photo-8926889.jpeg?auto=compress&cs=tinysrgb&w=800', alt: 'Children on playground equipment', cat: 'Sports' },
  { src: 'https://images.pexels.com/photos/33852222/pexels-photo-33852222.jpeg?auto=compress&cs=tinysrgb&w=800', alt: 'School assembly with students in uniform', cat: 'Events' },
  { src: 'https://images.pexels.com/photos/33852220/pexels-photo-33852220.jpeg?auto=compress&cs=tinysrgb&w=800', alt: 'Outdoor school assembly', cat: 'Events' },
  { src: 'https://images.pexels.com/photos/12374479/pexels-photo-12374479.jpeg?auto=compress&cs=tinysrgb&w=800', alt: 'Cultural dance performance on stage', cat: 'Annual Day' },
  { src: 'https://images.pexels.com/photos/31762324/pexels-photo-31762324.jpeg?auto=compress&cs=tinysrgb&w=800', alt: 'Children in colourful costumes performing', cat: 'Annual Day' },
  { src: 'https://images.pexels.com/photos/8471913/pexels-photo-8471913.jpeg?auto=compress&cs=tinysrgb&w=800', alt: 'Science experiment in laboratory', cat: 'Laboratories' },
  { src: 'https://images.pexels.com/photos/7743253/pexels-photo-7743253.jpeg?auto=compress&cs=tinysrgb&w=800', alt: 'Students using computers in lab', cat: 'Laboratories' },
];

export const ADMISSION_STEPS = [
  { step: '1', title: 'Apply', desc: 'Submit the admission form online or at the school office with the required details.' },
  { step: '2', title: 'Document Verification', desc: 'Our team verifies the submitted documents and previous academic records.' },
  { step: '3', title: 'Interaction', desc: 'A friendly interaction with the child and parents to understand fit and goals.' },
  { step: '4', title: 'Admission Confirmation', desc: 'Complete the fee payment and welcome to the IPS Hajipur family.' },
];

export const FAQS = [
  { q: 'What is the age criteria for admission to Nursery?', a: 'A child must be 3 years old as on 31st March of the academic year for Nursery admission. Age scales up accordingly for higher classes.' },
  { q: 'Is IPS Hajipur affiliated to CBSE?', a: 'Yes, Indian Public School Hajipur is affiliated to the Central Board of Secondary Education (CBSE), New Delhi, and follows the NCERT curriculum.' },
  { q: 'What documents are required for admission?', a: 'Birth certificate, previous school report card, transfer certificate (if applicable), passport-size photographs and address proof of the parent or guardian.' },
  { q: 'Does the school provide transport facilities?', a: 'Yes, we operate a GPS-enabled fleet covering 30+ routes across Hajipur and nearby areas, with trained attendants on every bus.' },
  { q: 'What is the student-teacher ratio?', a: 'We maintain a healthy ratio of 20:1 in primary and 25:1 in senior classes to ensure personalised attention for every child.' },
  { q: 'Do you offer scholarships?', a: 'Yes, merit-cum-means scholarships are available for outstanding students. Contact the admissions office for details and eligibility.' },
];

export const QUICK_LINKS = [
  { label: 'Home', key: 'home' },
  { label: 'About', key: 'about' },
  { label: 'Academics', key: 'academics' },
  { label: 'Facilities', key: 'facilities' },
  { label: 'Gallery', key: 'gallery' },
  { label: 'Admissions', key: 'admissions' },
  { label: 'Contact', key: 'contact' },
] as const;

export const SOCIALS = [
  { label: 'Facebook', href: '#' },
  { label: 'Instagram', href: '#' },
  { label: 'YouTube', href: '#' },
  { label: 'Twitter', href: '#' },
];

export const ICONS = { GraduationCap, MapPin, Phone, Mail, Clock, FileText, Download };
