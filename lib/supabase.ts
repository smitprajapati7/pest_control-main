import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export type Service = {
  id: string;
  name: string;
  slug: string;
  description: string;
  benefits: string[];
  treatment_process: string[];
  image_url: string | null;
  before_image_url: string | null;
  after_image_url: string | null;
  price_range: string | null;
  is_featured: boolean;
  created_at: string;
  updated_at: string;
};

export type Testimonial = {
  id: string;
  customer_name: string;
  customer_photo_url: string | null;
  rating: number;
  review_text: string;
  location: string | null;
  service_type: string | null;
  is_approved: boolean;
  created_at: string;
};

export type BlogPost = {
  id: string;
  title: string;
  slug: string;
  excerpt: string | null;
  content: string;
  featured_image_url: string | null;
  category: string | null;
  meta_title: string | null;
  meta_description: string | null;
  published: boolean;
  published_at: string | null;
  created_at: string;
  updated_at: string;
};

export type Booking = {
  id: string;
  name: string;
  mobile_number: string;
  email: string | null;
  address: string;
  city: string | null;
  pest_type: string;
  property_type: string;
  preferred_date: string | null;
  preferred_time: string | null;
  message: string | null;
  status: 'pending' | 'confirmed' | 'completed' | 'cancelled';
  source: string;
  estimated_price: number | null;
  notes: string | null;
  created_at: string;
  updated_at: string;
};

export type ContactInquiry = {
  id: string;
  name: string;
  email: string;
  phone: string | null;
  subject: string | null;
  message: string;
  status: string;
  created_at: string;
};

export type GalleryItem = {
  id: string;
  title: string;
  category: 'before_treatment' | 'after_treatment' | 'team_at_work' | 'equipment' | 'customer_sites';
  image_url: string;
  description: string | null;
  service_id: string | null;
  created_at: string;
};

export type PricingPackage = {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  price: number;
  price_unit: string;
  features: string[];
  is_popular: boolean;
  service_id: string | null;
  created_at: string;
};

export type FAQ = {
  id: string;
  question: string;
  answer: string;
  category: string | null;
  sort_order: number;
  is_active: boolean;
  created_at: string;
};

export type SiteStatistic = {
  id: string;
  stat_key: string;
  stat_value: number;
  display_text: string;
  updated_at: string;
};

export type AdminUser = {
  id: string;
  email: string;
  name: string | null;
  role: string;
  last_login: string | null;
  is_active: boolean;
  created_at: string;
};
