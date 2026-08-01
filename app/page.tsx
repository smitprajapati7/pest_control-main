"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { supabase } from "@/lib/supabase";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Phone,
  MessageCircle,
  ChevronRight,
  CheckCircle2,
  Star,
  ArrowRight,
  Building2,
  Home,
  Shield,
  Users,
  Award,
  Calendar,
  MapPin,
  Zap,
} from "lucide-react";
import { TrustBadges } from "@/components/trust-badges";
import type { Service, Testimonial, SiteStatistic } from "@/lib/supabase";

const defaultStats = [
  { stat_key: "happy_customers", stat_value: 15000, display_text: "Happy Customers" },
  { stat_key: "years_experience", stat_value: 12, display_text: "Years Experience" },
  { stat_key: "projects_completed", stat_value: 50000, display_text: "Projects Completed" },
  { stat_key: "cities_served", stat_value: 45, display_text: "Cities Served" },
];

const defaultServices = [
  {
    id: "1",
    name: "Termite Control",
    slug: "termite-control",
    description: "Complete termite eradication with 5-year warranty",
    image_url: "https://images.pexels.com/photos/6843972/pexels-photo-6843972.jpeg",
    price_range: "₹2,500 - ₹15,000",
  },
  {
    id: "2",
    name: "Cockroach Control",
    slug: "cockroach-control",
    description: "Advanced gel treatment for complete elimination",
    image_url: "https://images.pexels.com/photos/8252682/pexels-photo-8252682.jpeg",
    price_range: "₹999 - ₹3,999",
  },
  {
    id: "3",
    name: "Rodent Control",
    slug: "rodent-control",
    description: "Humane trapping and prevention solutions",
    image_url: "https://images.pexels.com/photos/8252682/pexels-photo-8252682.jpeg",
    price_range: "₹1,500 - ₹8,000",
  },
  {
    id: "4",
    name: "Bed Bug Control",
    slug: "bed-bug-control",
    description: "Heat and chemical treatment options",
    image_url: "https://images.pexels.com/photos/271624/pexels-photo-271624.jpeg",
    price_range: "₹2,000 - ₹10,000",
  },
  {
    id: "5",
    name: "Mosquito Control",
    slug: "mosquito-control",
    description: "Indoor and outdoor fogging solutions",
    image_url: "https://images.pexels.com/photos/8252682/pexels-photo-8252682.jpeg",
    price_range: "₹799 - ₹2,500",
  },
  {
    id: "6",
    name: "General Pest Control",
    slug: "general-pest-control",
    description: "Complete protection for all household pests",
    image_url: "https://images.pexels.com/photos/8252682/pexels-photo-8252682.jpeg",
    price_range: "₹1,500 - ₹5,000",
  },
];

const whyChooseUs = [
  {
    icon: Shield,
    title: "Safe Chemicals",
    description: "Government approved, eco-friendly chemicals safe for family and pets",
  },
  {
    icon: Users,
    title: "Expert Team",
    description: "Certified pest control specialists with years of experience",
  },
  {
    icon: Zap,
    title: "Fast Response",
    description: "Same day service available with 24/7 emergency support",
  },
  {
    icon: Award,
    title: "Service Warranty",
    description: "Up to 5 years warranty on select treatments for peace of mind",
  },
  {
    icon: CheckCircle2,
    title: "Guaranteed Results",
    description: "100% satisfaction guarantee or we'll re-treat for free",
  },
  {
    icon: Calendar,
    title: "Flexible Scheduling",
    description: "Book online or call anytime. We work around your schedule",
  },
];

export default function HomePage() {
  const [services, setServices] = useState<Service[]>([]);
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [stats, setStats] = useState<SiteStatistic[]>([]);
  const [loading, setLoading] = useState(true);
  const [counters, setCounters] = useState<{ [key: string]: number }>({});

  useEffect(() => {
    fetchData();
  }, []);

  useEffect(() => {
    if (stats.length > 0) {
      animateCounters();
    }
  }, [stats]);

  const fetchData = async () => {
    try {
      const [servicesRes, testimonialsRes, statsRes] = await Promise.all([
        supabase.from("services").select("*").eq("is_featured", true).limit(6),
        supabase.from("testimonials").select("*").eq("is_approved", true).limit(5),
        supabase.from("site_statistics").select("*"),
      ]);

      if (servicesRes.data) setServices(servicesRes.data as Service[]);
      if (testimonialsRes.data) setTestimonials(testimonialsRes.data as Testimonial[]);
      if (statsRes.data && statsRes.data.length > 0) {
        setStats(statsRes.data as SiteStatistic[]);
      } else {
        setStats(defaultStats as unknown as SiteStatistic[]);
      }
    } catch {
      console.log("Using default data");
    } finally {
      setLoading(false);
    }
  };

  const animateCounters = () => {
    const duration = 2000;
    const steps = 60;
    const interval = duration / steps;

    const statsData = stats.length > 0 ? stats : defaultStats;
    const targetCounters: { [key: string]: number } = {};
    statsData.forEach((stat) => {
      targetCounters[stat.stat_key] = stat.stat_value;
    });

    let currentStep = 0;
    const timer = setInterval(() => {
      currentStep++;
      const progress = currentStep / steps;
      const easeOutProgress = 1 - Math.pow(1 - progress, 3);

      const newCounters: { [key: string]: number } = {};
      Object.keys(targetCounters).forEach((key) => {
        newCounters[key] = Math.floor(targetCounters[key] * easeOutProgress);
      });
      setCounters(newCounters);

      if (currentStep >= steps) {
        clearInterval(timer);
      }
    }, interval);
  };

  const formatNumber = (num: number) => {
    if (num >= 1000) {
      return (num / 1000).toFixed(num >= 10000 ? 0 : 1) + "K+";
    }
    return num.toString() + "+";
  };

  const displayServices = services.length > 0 ? services : (defaultServices as unknown as Service[]);
  const displayTestimonials = testimonials.length > 0 ? testimonials : [];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center">
        <div className="absolute inset-0 z-0">
          <Image
            src="https://images.pexels.com/photos/6843972/pexels-photo-6843972.jpeg"
            alt="Professional pest control service"
            fill
            className="object-cover"
            priority
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-secondary/95 via-secondary/85 to-secondary/70" />
        </div>

        <div className="relative z-10 container-custom py-16 md:py-24">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-brand-green-600/20 rounded-full text-brand-green-400 text-sm font-medium mb-6">
              <CheckCircle2 className="w-4 h-4" />
              15,000+ Happy Customers Across India
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight font-heading">
              Professional Pest Control
              <span className="block text-brand-green-400">Services for Homes</span>
              <span className="block text-white">&amp; Businesses</span>
            </h1>

            <p className="text-lg md:text-xl text-gray-300 mb-8 max-w-2xl">
              Safe, Eco-Friendly &amp; Government Approved Treatments with warranty.
              Same day service available across major cities in India.
            </p>

            <div className="flex flex-wrap gap-4 mb-10">
              <Button asChild size="lg" className="bg-brand-green-600 hover:bg-brand-green-700 text-white px-8">
                <Link href="/booking">
                  Get Free Inspection
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="border-green-600 text-green-600 hover:bg-green-600 hover:text-white"
              >
                <a href="https://wa.me/9313045227" target="_blank" rel="noopener noreferrer">
                  <MessageCircle className="mr-2 w-5 h-5" />
                  WhatsApp Now
                </a>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="border-green-600 text-green-600 hover:bg-green-600 hover:text-white"
              >
                <a href="tel:+9313045227">
                  <Phone className="mr-2 w-5 h-5" />
                  Call Now
                </a>
              </Button>
            </div>

            <div className="flex flex-wrap gap-6 text-white/80 text-sm">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-brand-green-400" />
                <span>Certified Technicians</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-brand-green-400" />
                <span>Govt. Approved Chemicals</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-brand-green-400" />
                <span>Same Day Service</span>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10">
          <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center pt-2">
            <div className="w-1.5 h-3 bg-white/50 rounded-full animate-bounce" />
          </div>
        </div>
      </section>

      {/* Trust Badges */}
      <TrustBadges />

      {/* Statistics Section */}
      <section className="py-16 bg-gradient-to-br from-brand-green-600 to-brand-green-700">
        <div className="container-custom">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {(stats.length > 0 ? stats : defaultStats).map((stat, index) => (
              <div
                key={stat.stat_key || index}
                className="text-center text-white"
              >
                <div className="text-4xl md:text-5xl font-bold mb-2">
                  {formatNumber(counters[stat.stat_key] || stat.stat_value)}
                </div>
                <div className="text-sm md:text-base text-white/80">
                  {stat.display_text}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 bg-gray-50">
        <div className="container-custom">
          <div className="text-center mb-12">
            <span className="text-brand-green-600 font-semibold text-sm uppercase tracking-wider">
              Our Services
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-secondary mt-2 mb-4 font-heading">
              Complete Pest Control Solutions
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              From termites to rodents, we offer comprehensive pest control services
              for both residential and commercial properties.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {displayServices.map((service) => (
              <Link
                key={service.id}
                href={`/services/${service.slug}`}
                className="group"
              >
                <Card className="h-full overflow-hidden card-hover border-none shadow-md">
                  <div className="relative h-48 overflow-hidden">
                    <Image
                      src={service.image_url || "https://images.pexels.com/photos/6843972/pexels-photo-6843972.jpeg"}
                      alt={service.name}
                      fill
                      className="object-cover group-hover:scale-110 transition-transform duration-500"
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    />
                    {service.price_range && (
                      <div className="absolute top-4 right-4 bg-brand-green-600 text-white px-3 py-1 rounded-full text-sm font-medium">
                        {service.price_range}
                      </div>
                    )}
                  </div>
                  <CardContent className="p-6">
                    <h3 className="text-xl font-bold text-secondary mb-2 group-hover:text-brand-green-600 transition-colors">
                      {service.name}
                    </h3>
                    <p className="text-gray-600 text-sm line-clamp-2">
                      {service.description}
                    </p>
                    <div className="mt-4 flex items-center text-brand-green-600 font-medium text-sm">
                      Learn More
                      <ChevronRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>

          <div className="text-center mt-10">
            <Button asChild size="lg" variant="outline" className="border-brand-green-600 text-brand-green-600 hover:bg-brand-green-600 hover:text-white">
              <Link href="/services">
                View All Services
                <ArrowRight className="ml-2 w-5 h-5" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Property Type Section */}
      <section className="py-20 bg-white">
        <div className="container-custom">
          <div className="text-center mb-12">
            <span className="text-brand-green-600 font-semibold text-sm uppercase tracking-wider">
              Who We Serve
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-secondary mt-2 mb-4 font-heading">
              Pest Control for Every Need
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="relative group rounded-2xl overflow-hidden h-80">
              <Image
                src="https://images.pexels.com/photos/1643383/pexels-photo-1643383.jpeg"
                alt="Residential pest control"
                fill
                className="object-cover group-hover:scale-110 transition-transform duration-700"
                sizes="50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-secondary/90 via-secondary/50 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-8">
                <div className="flex items-center gap-3 mb-2">
                  <Home className="w-6 h-6 text-brand-green-400" />
                  <span className="text-brand-green-400 text-sm font-medium uppercase tracking-wider">
                    Residential
                  </span>
                </div>
                <h3 className="text-2xl font-bold text-white mb-3">
                  Home Pest Control
                </h3>
                <p className="text-gray-300 mb-4">
                  Protect your family with safe, effective treatments for homes and apartments.
                </p>
                <Button asChild className="bg-brand-green-600 hover:bg-brand-green-700">
                  <Link href="/booking?property_type=residential">
                    Book Home Service
                    <ArrowRight className="ml-2 w-4 h-4" />
                  </Link>
                </Button>
              </div>
            </div>

            <div className="relative group rounded-2xl overflow-hidden h-80">
              <Image
                src="https://images.pexels.com/photos/1643383/pexels-photo-1643383.jpeg"
                alt="Commercial pest control"
                fill
                className="object-cover group-hover:scale-110 transition-transform duration-700"
                sizes="50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-secondary/90 via-secondary/50 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-8">
                <div className="flex items-center gap-3 mb-2">
                  <Building2 className="w-6 h-6 text-brand-green-400" />
                  <span className="text-brand-green-400 text-sm font-medium uppercase tracking-wider">
                    Commercial
                  </span>
                </div>
                <h3 className="text-2xl font-bold text-white mb-3">
                  Business Pest Control
                </h3>
                <p className="text-gray-300 mb-4">
                  HACCP compliant solutions for offices, restaurants, hotels &amp; warehouses.
                </p>
                <Button asChild className="bg-brand-green-600 hover:bg-brand-green-700">
                  <Link href="/booking?property_type=commercial">
                    Get Commercial Quote
                    <ArrowRight className="ml-2 w-4 h-4" />
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-muted/50">
        <div className="container-custom">
          <div className="text-center mb-12">
            <span className="text-brand-green-600 font-semibold text-sm uppercase tracking-wider">
              Why Choose Us
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-secondary mt-2 mb-4 font-heading">
              India&apos;s Most Trusted Pest Control
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              With over a decade of experience and 15,000+ satisfied customers,
              we deliver results you can trust.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {whyChooseUs.map((item, index) => (
              <div
                key={index}
                className="p-6 bg-white rounded-xl shadow-sm hover:shadow-lg transition-shadow"
              >
                <div className="w-12 h-12 rounded-lg bg-brand-green-100 flex items-center justify-center mb-4">
                  <item.icon className="w-6 h-6 text-brand-green-600" />
                </div>
                <h3 className="text-lg font-bold text-secondary mb-2">{item.title}</h3>
                <p className="text-gray-600 text-sm">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-white">
        <div className="container-custom">
          <div className="text-center mb-12">
            <span className="text-brand-green-600 font-semibold text-sm uppercase tracking-wider">
              Testimonials
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-secondary mt-2 mb-4 font-heading">
              What Our Customers Say
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {displayTestimonials.length > 0 ? (
              displayTestimonials.map((testimonial) => (
                <Card key={testimonial.id} className="p-6 border-none shadow-md">
                  <div className="flex items-center gap-1 mb-4">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`w-5 h-5 ${
                          i < testimonial.rating
                            ? "text-yellow-400 fill-yellow-400"
                            : "text-gray-300"
                        }`}
                      />
                    ))}
                  </div>
                  <p className="text-gray-700 mb-4 text-sm leading-relaxed">
                    &quot;{testimonial.review_text}&quot;
                  </p>
                  <div className="flex items-center gap-3">
                    <div className="relative w-12 h-12 rounded-full overflow-hidden">
                      <Image
                        src={testimonial.customer_photo_url || "https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg"}
                        alt={testimonial.customer_name}
                        fill
                        className="object-cover"
                        sizes="48px"
                      />
                    </div>
                    <div>
                      <div className="font-semibold text-secondary">
                        {testimonial.customer_name}
                      </div>
                      <div className="text-sm text-gray-500">
                        {testimonial.location} | {testimonial.service_type}
                      </div>
                    </div>
                  </div>
                </Card>
              ))
            ) : (
              <div className="col-span-full text-center py-12">
                <p className="text-gray-500">No testimonials available yet.</p>
                <Button asChild variant="outline" className="mt-4">
                  <Link href="/testimonials">View All Reviews</Link>
                </Button>
              </div>
            )}
          </div>

          {displayTestimonials.length > 0 && (
            <div className="text-center mt-10">
              <Button asChild variant="outline">
                <Link href="/testimonials">
                  View All Reviews
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Link>
              </Button>
            </div>
          )}
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 bg-secondary text-white">
        <div className="container-custom">
          <div className="text-center mb-12">
            <span className="text-brand-green-400 font-semibold text-sm uppercase tracking-wider">
              How It Works
            </span>
            <h2 className="text-3xl md:text-4xl font-bold mt-2 mb-4 font-heading">
              Simple 4-Step Process
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { step: 1, icon: Phone, title: "Book Online/Call", desc: "Schedule a free inspection at your convenience" },
              { step: 2, icon: MapPin, title: "Free Inspection", desc: "Our expert assesses your property" },
              { step: 3, icon: Shield, title: "Treatment", desc: "Safe, effective pest elimination" },
              { step: 4, icon: CheckCircle2, title: "Follow-up", desc: "We ensure complete satisfaction" },
            ].map((item) => (
              <div key={item.step} className="text-center relative">
                <div className="relative inline-block mb-6">
                  <div className="w-20 h-20 rounded-full bg-brand-green-600/20 flex items-center justify-center">
                    <item.icon className="w-8 h-8 text-brand-green-400" />
                  </div>
                  <div className="absolute -top-2 -right-2 w-8 h-8 bg-brand-green-600 rounded-full flex items-center justify-center text-white font-bold text-sm">
                    {item.step}
                  </div>
                </div>
                <h3 className="text-lg font-semibold mb-2">{item.title}</h3>
                <p className="text-gray-400 text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-brand-green-600 to-brand-green-700">
        <div className="container-custom text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 font-heading">
            Ready to Get Rid of Pests?
          </h2>
          <p className="text-white/90 mb-8 max-w-2xl mx-auto">
            Get a free inspection and quote today. Our certified technicians are ready to help you reclaim your home or business from pests.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Button asChild size="lg" className="bg-white text-brand-green-600 hover:bg-gray-100 px-8">
              <Link href="/booking">
                Book Free Inspection
                <ArrowRight className="ml-2 w-5 h-5" />
              </Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="border-green-600 text-green-600 hover:bg-green-600/10"
            >
              <a href="tel:+9313045227">
                <Phone className="mr-2 w-5 h-5" />
                +91 93130 45227              </a>
            </Button>
          </div>
        </div>
      </section>

      {/* Blog Preview */}
      <section className="py-20 bg-muted/50">
        <div className="container-custom">
          <div className="text-center mb-12">
            <span className="text-brand-green-600 font-semibold text-sm uppercase tracking-wider">
              Latest Articles
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-secondary mt-2 mb-4 font-heading">
              Pest Control Tips &amp; Guides
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                title: "How to Get Rid of Termites in Your Home",
                excerpt: "Learn effective methods to eliminate termites and protect your property from damage.",
                image: "https://images.pexels.com/photos/6843972/pexels-photo-6843972.jpeg",
                slug: "how-to-get-rid-of-termites",
              },
              {
                title: "Best Cockroach Treatment Methods",
                excerpt: "Discover professional techniques for complete cockroach elimination.",
                image: "https://images.pexels.com/photos/8252682/pexels-photo-8252682.jpeg",
                slug: "best-cockroach-treatment",
              },
              {
                title: "Monsoon Pest Prevention Guide",
                excerpt: "Essential tips to keep your home pest-free during the rainy season.",
                image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSSZB6hLwVlZPf2hVyDMTQMVfcqFyMobe_Uq16P0yQlCA&s=10",
                slug: "monsoon-pest-prevention",
              },
            ].map((post) => (
              <Link key={post.slug} href={`/blog/${post.slug}`}>
                <Card className="h-full overflow-hidden card-hover border-none shadow-md">
                  <div className="relative h-48">
                    <Image
                      src={post.image}
                      alt={post.title}
                      fill
                      className="object-cover"
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    />
                  </div>
                  <CardContent className="p-6">
                    <h3 className="text-lg font-bold text-secondary mb-2 line-clamp-2">
                      {post.title}
                    </h3>
                    <p className="text-gray-600 text-sm line-clamp-2">{post.excerpt}</p>
                    <div className="mt-4 text-brand-green-600 font-medium text-sm flex items-center">
                      Read More <ChevronRight className="w-4 h-4 ml-1" />
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>

          <div className="text-center mt-10">
            <Button asChild variant="outline">
              <Link href="/blog">
                View All Articles
                <ArrowRight className="ml-2 w-4 h-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
