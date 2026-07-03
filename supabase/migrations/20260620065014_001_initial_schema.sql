-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Services table
CREATE TABLE services (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  description TEXT NOT NULL,
  benefits TEXT[] DEFAULT '{}',
  treatment_process TEXT[] DEFAULT '{}',
  image_url TEXT,
  before_image_url TEXT,
  after_image_url TEXT,
  price_range TEXT,
  is_featured BOOLEAN DEFAULT false,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Testimonials table
CREATE TABLE testimonials (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  customer_name TEXT NOT NULL,
  customer_photo_url TEXT,
  rating INTEGER CHECK (rating >= 1 AND rating <= 5),
  review_text TEXT NOT NULL,
  location TEXT,
  service_type TEXT,
  is_approved BOOLEAN DEFAULT false,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Blog posts table
CREATE TABLE blog_posts (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  title TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  excerpt TEXT,
  content TEXT NOT NULL,
  featured_image_url TEXT,
  category TEXT,
  meta_title TEXT,
  meta_description TEXT,
  published BOOLEAN DEFAULT false,
  published_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Leads/Bookings table
CREATE TABLE bookings (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL,
  mobile_number TEXT NOT NULL,
  email TEXT,
  address TEXT NOT NULL,
  city TEXT,
  pest_type TEXT NOT NULL,
  property_type TEXT NOT NULL,
  preferred_date DATE,
  preferred_time TEXT,
  message TEXT,
  status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'confirmed', 'completed', 'cancelled')),
  source TEXT DEFAULT 'website',
  estimated_price DECIMAL(10,2),
  notes TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Contact inquiries table
CREATE TABLE contact_inquiries (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT,
  subject TEXT,
  message TEXT NOT NULL,
  status TEXT DEFAULT 'unread',
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Gallery items table
CREATE TABLE gallery_items (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  title TEXT NOT NULL,
  category TEXT NOT NULL CHECK (category IN ('before_treatment', 'after_treatment', 'team_at_work', 'equipment', 'customer_sites')),
  image_url TEXT NOT NULL,
  description TEXT,
  service_id UUID REFERENCES services(id),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Pricing packages table
CREATE TABLE pricing_packages (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  description TEXT,
  price DECIMAL(10,2),
  price_unit TEXT DEFAULT 'per treatment',
  features TEXT[] DEFAULT '{}',
  is_popular BOOLEAN DEFAULT false,
  service_id UUID REFERENCES services(id),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- FAQ table
CREATE TABLE faqs (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  question TEXT NOT NULL,
  answer TEXT NOT NULL,
  category TEXT,
  sort_order INTEGER DEFAULT 0,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Admin users table
CREATE TABLE admin_users (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  email TEXT UNIQUE NOT NULL,
  password_hash TEXT NOT NULL,
  name TEXT,
  role TEXT DEFAULT 'admin',
  last_login TIMESTAMPTZ,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Site statistics table
CREATE TABLE site_statistics (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  stat_key TEXT UNIQUE NOT NULL,
  stat_value INTEGER DEFAULT 0,
  display_text TEXT,
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Enable RLS on all tables
ALTER TABLE services ENABLE ROW LEVEL SECURITY;
ALTER TABLE testimonials ENABLE ROW LEVEL SECURITY;
ALTER TABLE blog_posts ENABLE ROW LEVEL SECURITY;
ALTER TABLE bookings ENABLE ROW LEVEL SECURITY;
ALTER TABLE contact_inquiries ENABLE ROW LEVEL SECURITY;
ALTER TABLE gallery_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE pricing_packages ENABLE ROW LEVEL SECURITY;
ALTER TABLE faqs ENABLE ROW LEVEL SECURITY;
ALTER TABLE admin_users ENABLE ROW LEVEL SECURITY;
ALTER TABLE site_statistics ENABLE ROW LEVEL SECURITY;

-- RLS Policies for services (public read)
CREATE POLICY "services_public_read" ON services FOR SELECT USING (true);
CREATE POLICY "services_admin_write" ON services FOR ALL USING (true);

-- RLS Policies for testimonials (public read approved only)
CREATE POLICY "testimonials_public_read" ON testimonials FOR SELECT USING (is_approved = true);
CREATE POLICY "testimonials_admin_all" ON testimonials FOR ALL USING (true);

-- RLS Policies for blog_posts (public read published only)
CREATE POLICY "blog_posts_public_read" ON blog_posts FOR SELECT USING (published = true);
CREATE POLICY "blog_posts_admin_all" ON blog_posts FOR ALL USING (true);

-- RLS Policies for bookings (admin only)
CREATE POLICY "bookings_admin_all" ON bookings FOR ALL USING (true);
CREATE POLICY "bookings_public_insert" ON bookings FOR INSERT WITH CHECK (true);

-- RLS Policies for contact_inquiries (admin only)
CREATE POLICY "contact_admin_all" ON contact_inquiries FOR ALL USING (true);
CREATE POLICY "contact_public_insert" ON contact_inquiries FOR INSERT WITH CHECK (true);

-- RLS Policies for gallery_items (public read)
CREATE POLICY "gallery_public_read" ON gallery_items FOR SELECT USING (true);
CREATE POLICY "gallery_admin_all" ON gallery_items FOR ALL USING (true);

-- RLS Policies for pricing_packages (public read)
CREATE POLICY "pricing_public_read" ON pricing_packages FOR SELECT USING (true);
CREATE POLICY "pricing_admin_all" ON pricing_packages FOR ALL USING (true);

-- RLS Policies for faqs (public read active)
CREATE POLICY "faqs_public_read" ON faqs FOR SELECT USING (is_active = true);
CREATE POLICY "faqs_admin_all" ON faqs FOR ALL USING (true);

-- RLS Policies for admin_users
CREATE POLICY "admin_users_all" ON admin_users FOR ALL USING (true);

-- RLS Policies for site_statistics (public read)
CREATE POLICY "stats_public_read" ON site_statistics FOR SELECT USING (true);
CREATE POLICY "stats_admin_all" ON site_statistics FOR ALL USING (true);

-- Insert initial services
INSERT INTO services (name, slug, description, benefits, treatment_process, price_range, is_featured) VALUES
('Termite Control', 'termite-control', 
 'Complete termite eradication with long-lasting protection for your property.',
 ARRAY['100% elimination guarantee', '5-year warranty available', 'Safe for family and pets', 'No drilling required'],
 ARRAY['Inspection & assessment', 'Treatment plan creation', 'Chemical barrier application', 'Follow-up inspection'],
 '₹2,500 - ₹15,000', true),
('Cockroach Control', 'cockroach-control',
 'Advanced cockroach treatment for homes and commercial spaces.',
 ARRAY['Same day results', 'Gel treatment method', 'Kitchen-safe chemicals', '30-day warranty'],
 ARRAY['Deep inspection', 'Gel application', 'Spray treatment', 'Prevention tips'],
 '₹999 - ₹3,999', true),
('Rodent Control', 'rodent-control',
 'Humane and effective rodent removal and prevention.',
 ARRAY['Humane traps used', 'Seal entry points', 'Sanitation advice', 'Monthly monitoring'],
 ARRAY['Site inspection', 'Trap placement', 'Entry sealing', 'Monitoring setup'],
 '₹1,500 - ₹8,000', true),
('Bed Bug Control', 'bed-bug-control',
 'Complete bed bug elimination with heat and chemical treatment.',
 ARRAY['Heat treatment option', 'Mattress safe', '90-day warranty', 'Same day service'],
 ARRAY['Room preparation', 'Heat/chemical treatment', 'Follow-up visit', 'Prevention guidance'],
 '₹2,000 - ₹10,000', true),
('Mosquito Control', 'mosquito-control',
 'Comprehensive mosquito control for outdoor and indoor spaces.',
 ARRAY['Larvae elimination', 'Outdoor fogging', 'Indoor spray', 'Monthly packages'],
 ARRAY['Breeding site identification', 'Larvicide treatment', 'Adult fogging', 'Ongoing prevention'],
 '₹799 - ₹2,500', true),
('Ant Control', 'ant-control',
 'Targeted ant control solutions for all ant species.',
 ARRAY['Natural options available', 'Kitchen-safe', 'Colony elimination', 'Pet-friendly options'],
 ARRAY['Species identification', 'Bait placement', 'Colony treatment', 'Entry point sealing'],
 '₹699 - ₹2,000', false),
('General Pest Control', 'general-pest-control',
 'Complete protection against common household pests.',
 ARRAY['Multiple pest coverage', 'Quarterly visits', 'Preventive approach', 'Year-round protection'],
 ARRAY['Full inspection', 'Treatment plan', 'Chemical application', 'Follow-up schedule'],
 '₹1,500 - ₹5,000', true),
('Commercial Pest Control', 'commercial-pest-control',
 'Industry-compliant pest management for businesses.',
 ARRAY['HACCP compliant', 'Documentation provided', 'Scheduled visits', 'Minimal downtime'],
 ARRAY['Compliance assessment', 'Custom protocol', 'Treatment execution', 'Documentation'],
 'Custom pricing', true),
('Residential Pest Control', 'residential-pest-control',
 'Complete home protection packages for families.',
 ARRAY['Family-safe chemicals', 'Single visit or AMC', 'All room coverage', 'Satisfaction guarantee'],
 ARRAY['Home inspection', 'Treatment plan', 'Application', 'Warranty'],
 '₹999 - ₹15,000', false);

-- Insert pricing packages
INSERT INTO pricing_packages (name, slug, description, price, price_unit, features, is_popular) VALUES
('Basic Package', 'basic', 'Essential pest control for small homes', 999, 'per treatment', 
 ARRAY['1 BHK coverage', 'Single pest treatment', '30-day warranty', 'Follow-up call'], false),
('Standard Package', 'standard', 'Comprehensive coverage for medium homes', 2499, 'per treatment',
 ARRAY['Up to 3 BHK', 'Multiple pest treatment', '60-day warranty', '2 follow-ups', 'Prevention spray'], true),
('Premium Package', 'premium', 'Complete protection for large properties', 4999, 'per treatment',
 ARRAY['Up to 4 BHK/Villa', 'All pests covered', '90-day warranty', '3 follow-ups', 'AMC discount', '24/7 support'], false),
('Annual Maintenance', 'amc', 'Year-round peace of mind', 19999, 'per year',
 ARRAY['Quarterly treatments', 'All pests covered', 'Unlimited callouts', 'Priority service', '15% renewal discount', 'Free inspection'], false);

-- Insert testimonials
INSERT INTO testimonials (customer_name, customer_photo_url, rating, review_text, location, service_type, is_approved) VALUES
('Rajesh Kumar', 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg', 5, 
 'Excellent service! The team arrived on time and completely eliminated the termite problem. Very professional and the warranty gives peace of mind.',
 'Gurgaon', 'Termite Control', true),
('Priya Sharma', 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg', 5,
 'Finally got rid of cockroaches after trying multiple services. Their gel treatment is really effective and kitchen-safe.',
 'Mumbai', 'Cockroach Control', true),
('Amit Singh', 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg', 4,
 'Good service for mosquito control. The team was knowledgeable and provided useful prevention tips. Rating is excellent.',
 'Delhi', 'Mosquito Control', true),
('Sneha Patel', 'https://images.pexels.com/photos/733872/pexels-photo-733872.jpeg', 5,
 'Bed bug problem was solved in just one visit. Very impressed with their heat treatment method. Highly recommend!',
 'Bangalore', 'Bed Bug Control', true),
('Vikram Mehta', 'https://images.pexels.com/photos/1681010/pexels-photo-1681010.jpeg', 5,
 'Using their AMC for our office. Professional team, proper documentation, and consistent service quality.',
 'Hyderabad', 'Commercial Pest Control', true);

-- Insert site statistics
INSERT INTO site_statistics (stat_key, stat_value, display_text) VALUES
('happy_customers', 15000, 'Happy Customers'),
('years_experience', 12, 'Years Experience'),
('projects_completed', 50000, 'Projects Completed'),
('cities_served', 45, 'Cities Served');

-- Insert FAQs
INSERT INTO faqs (question, answer, category, sort_order) VALUES
('What pests do you treat?', 'We provide treatment for all common pests including termites, cockroaches, rodents, bed bugs, mosquitoes, ants, spiders, and more.', 'general', 1),
('Are your chemicals safe for children and pets?', 'Yes, we use government-approved chemicals that are safe for your family and pets. We also offer eco-friendly and organic options.', 'safety', 2),
('How long does a treatment take?', 'Treatment duration depends on the pest type and property size. Generally, it takes 1-3 hours for residential properties.', 'process', 3),
('Do you provide warranty on your services?', 'Yes, we provide warranty ranging from 30 days to 5 years depending on the service and package chosen.', 'guarantee', 4),
('What is the cost of pest control service?', 'Our services start from ₹699 for basic treatments. Costs vary based on pest type, property size, and severity. Get a free inspection for accurate pricing.', 'pricing', 5),
('How often should I get pest control done?', 'For preventive maintenance, quarterly treatments are recommended. For active infestations, we may recommend monthly visits until resolved.', 'maintenance', 6),
('Do you offer same-day service?', 'Yes, we offer same-day service for most pest problems. For best results, we recommend allowing time for proper preparation.', 'service', 7),
('What should I do before pest control treatment?', 'We recommend covering food items, removing clutter, ensuring access to all areas, and keeping children and pets away during treatment.', 'preparation', 8),
('Are your technicians certified?', 'Yes, all our technicians are certified and undergo regular training on latest pest control techniques and safety protocols.', 'team', 9),
('Do you service commercial properties?', 'Yes, we provide comprehensive pest management for offices, restaurants, hotels, hospitals, and other commercial establishments.', 'commercial', 10),
('What is the difference between one-time and AMC?', 'One-time treatment is for immediate pest problems. AMC provides scheduled preventive treatments throughout the year with additional benefits.', 'amc', 11),
('How do I book a service?', 'You can book through our website, WhatsApp, or call our 24/7 helpline. We offer free inspection with booking.', 'booking', 12),
('What payment methods do you accept?', 'We accept cash, UPI, credit/debit cards, net banking, and EMI options for large treatments.', 'payment', 13),
('Do you provide free inspection?', 'Yes, we offer free inspection and consultation. Our expert will assess your property and recommend the best solution.', 'service', 14),
('How do I prevent pest infestation?', 'Regular cleaning, eliminating food sources, sealing entry points, and scheduling preventive treatments help prevent infestations.', 'prevention', 15),
('What makes your service different?', 'We use government-approved chemicals, provide written warranty, have certified technicians, offer 24/7 support, and guarantee results.', 'about', 16),
('Do you offer emergency services?', 'Yes, we provide 24/7 emergency pest control services. Call our helpline for immediate assistance.', 'service', 17),
('Is pest control required before moving into new home?', 'Yes, pre-occupancy pest control is highly recommended to eliminate existing infestations and prevent future problems.', 'general', 18),
('How long should I stay out after treatment?', 'Generally, you can re-enter after 2-4 hours once the treatment has dried. Our technician will provide specific instructions.', 'aftercare', 19),
('Do you offer discounts?', 'We offer seasonal discounts, referral benefits, and special prices for AMC customers. Check our website or ask our team for current offers.', 'pricing', 20);