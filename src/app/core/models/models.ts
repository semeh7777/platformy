// ============================================================
// PLATFORMY — Core Data Models
// ============================================================

export type CategoryType =
  | 'mathematics'
  | 'physics'
  | 'computer-science'
  | 'economics'
  | 'management'
  | 'languages'
  | 'other';

export type LevelType = 'beginner' | 'intermediate' | 'advanced';

export type ServiceType =
  | 'private-tutoring'
  | 'presentation-design'
  | 'cv-creation'
  | 'academic-support'
  | 'homework-assistance'
  | 'digital-services';

export interface Category {
  id: string;
  slug: CategoryType;
  name: string;           // Arabic
  description: string;    // Arabic
  icon: string;           // emoji or SVG path
  color: string;          // CSS gradient
  courseCount: number;
  teacherCount: number;
}

export interface Lesson {
  id: string;
  title: string;          // Arabic
  duration: string;       // e.g. "٤٥ دقيقة"
  isFree: boolean;
  type: 'video' | 'pdf' | 'quiz' | 'live';
}

export interface CurriculumSection {
  id: string;
  title: string;          // Arabic
  lessons: Lesson[];
}

export interface Review {
  id: string;
  authorName: string;     // Arabic
  authorAvatar: string;
  rating: number;
  comment: string;        // Arabic
  date: string;
}

export interface Course {
  id: string;
  title: string;          // Arabic
  shortDescription: string; // Arabic
  description: string;    // Arabic
  category: CategoryType;
  teacherId: string;
  teacherName?: string;
  level: LevelType;
  price: number;          // TND
  isFree: boolean;
  duration: string;       // Arabic: "٢٠ ساعة"
  lessonsCount: number;
  studentsCount: number;
  rating: number;
  reviewCount: number;
  thumbnail: string;
  tags: string[];         // Arabic
  objectives: string[];   // Arabic
  requirements: string[]; // Arabic
  curriculum: CurriculumSection[];
  reviews: Review[];
  language: string;
  certificate: boolean;
  featured: boolean;
  bestseller: boolean;
  lastUpdated: string;
  createdAt: string;
}

export interface Teacher {
  id: string;
  name: string;           // Arabic
  bio: string;            // Arabic
  shortBio: string;       // Arabic
  avatar: string;
  coverImage?: string;
  subjects: string[];     // Arabic
  skills: string[];       // Arabic tags
  categories: CategoryType[];
  rating: number;
  reviewCount: number;
  studentsCount: number;
  coursesCount: number;
  pricePerHour: number;   // TND
  whatsapp: string;
  phone: string;
  email: string;
  facebook?: string;
  instagram?: string;
  location: string;       // Arabic
  experience: number;     // years
  education: string;      // Arabic
  certifications: string[]; // Arabic
  availability: string[]; // Arabic days
  languages: string[];    // Arabic
  featured: boolean;
  verified: boolean;
  reviews: Review[];
}

export interface PlatformService {
  id: string;
  type: ServiceType;
  title: string;          // Arabic
  shortDescription: string; // Arabic
  description: string;    // Arabic
  icon: string;
  color: string;
  features: string[];     // Arabic
  price: number | null;   // null = contact for price
  priceLabel: string;     // Arabic e.g. "يبدأ من ٣٠ د.ت"
  deliveryTime: string;   // Arabic
  featured: boolean;
  providerId: string;     // teacher/freelancer id
}

export interface Testimonial {
  id: string;
  authorName: string;     // Arabic
  authorRole: string;     // Arabic
  authorAvatar: string;
  rating: number;
  comment: string;        // Arabic
  service: string;        // Arabic
  verified: boolean;
}

export interface BookingRequest {
  id?: string;
  courseId?: string;
  teacherId?: string;
  serviceId?: string;
  studentName: string;    // Arabic
  studentPhone: string;
  studentEmail: string;
  notes: string;          // Arabic
  selectedSlot?: string;
  paymentMethod: 'D17' | 'carte-postale' | 'cash';
  paymentDetails?: D17Payment | CartePostalePayment | null;
  totalAmount: number;
  status: 'pending' | 'confirmed' | 'cancelled';
  createdAt: string;
  referenceNumber?: string;
}

export interface D17Payment {
  phoneNumber: string;
  pin?: string; // Not stored in real app
}

export interface CartePostalePayment {
  ccpNumber: string;
  accountName: string;
}

export interface SearchState {
  query: string;
  category: CategoryType | null;
  level: LevelType | null;
  minPrice: number | null;
  maxPrice: number | null;
  sortBy: 'rating' | 'price-asc' | 'price-desc' | 'newest' | 'popular';
}
