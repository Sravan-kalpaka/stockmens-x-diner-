// THE CORE DATA BLUEPRINT FOR STOCKMEN'S X DINNER

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price?: number;     // <-- Added back to fix the errors!
  category: string; 
  image?: string;     // Made optional to prevent errors
  tags?: string[];    // Made optional to prevent errors
}

export interface DayHours {
  open: string;
  close: string;
  isClosed: boolean;
}

export interface BusinessHours {
  Monday: DayHours;
  Tuesday: DayHours;
  Wednesday: DayHours;
  Thursday: DayHours;
  Friday: DayHours;
  Saturday: DayHours;
  Sunday: DayHours;
}

export interface SiteContent {
  heroTitle: string;
  heroSubtitle: string;
  aboutHeadline: string;
  aboutStory: string;
  footerAbout?: string; // Made optional
  announcement?: string;
  testimonialsHeadline?: string;
  testimonialsSubheadline?: string;
  email?: string;
  phone?: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role?: string;      // Made optional
  text: string;
  rating: number;
  date?: string;      // <-- Added to fix the errors!
}

export interface GalleryImage {
  id: string;
  url: string;
  title?: string;
  caption?: string;   // <-- Added to fix the errors!
  category: string;
  size: 'small' | 'medium' | 'large';
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}