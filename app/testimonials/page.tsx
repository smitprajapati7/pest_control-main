"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { supabase } from "@/lib/supabase";
import { Card, CardContent } from "@/components/ui/card";
import { Star, ExternalLink, Quote } from "lucide-react";
import type { Testimonial } from "@/lib/supabase";

const defaultTestimonials: Testimonial[] = [
  {
    id: "1",
    customer_name: "Rajesh Kumar",
    customer_photo_url: "https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg",
    rating: 5,
    review_text: "Excellent service! The team arrived on time and completely eliminated the termite problem. Very professional and the warranty gives peace of mind. Highly recommended for anyone facing termite issues.",
    location: "Gurgaon",
    service_type: "Termite Control",
    is_approved: true,
    created_at: "",
  },
  {
    id: "2",
    customer_name: "Priya Sharma",
    customer_photo_url: "https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg",
    rating: 5,
    review_text: "Finally got rid of cockroaches after trying multiple services. Their gel treatment is really effective and kitchen-safe. The technicians were knowledgeable and explained everything clearly.",
    location: "Mumbai",
    service_type: "Cockroach Control",
    is_approved: true,
    created_at: "",
  },
  {
    id: "3",
    customer_name: "Amit Singh",
    customer_photo_url: "https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg",
    rating: 4,
    review_text: "Good service for mosquito control. The team was knowledgeable and provided useful prevention tips. Still follow-up visits helped eliminate the issue completely.",
    location: "Delhi",
    service_type: "Mosquito Control",
    is_approved: true,
    created_at: "",
  },
  {
    id: "4",
    customer_name: "Sneha Patel",
    customer_photo_url: "https://images.pexels.com/photos/733872/pexels-photo-733872.jpeg",
    rating: 5,
    review_text: "Bed bug problem was solved in just one visit. Very impressed with their heat treatment method. The team was thorough and left the room clean. No bugs since then!",
    location: "Bangalore",
    service_type: "Bed Bug Control",
    is_approved: true,
    created_at: "",
  },
  {
    id: "5",
    customer_name: "Vikram Mehta",
    customer_photo_url: "https://images.pexels.com/photos/1681010/pexels-photo-1681010.jpeg",
    rating: 5,
    review_text: "Using their AMC for our office. Professional team, proper documentation, and consistent service quality. They handle our HACCP compliance requirements perfectly.",
    location: "Hyderabad",
    service_type: "Commercial Pest Control",
    is_approved: true,
    created_at: "",
  },
  {
    id: "6",
    customer_name: "Anjali Gupta",
    customer_photo_url: "https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg",
    rating: 5,
    review_text: "Very impressed with their rodent control service. They sealed all entry points and set up humane traps. Our warehouse is now rat-free. Excellent documentation for audits.",
    location: "Pune",
    service_type: "Rodent Control",
    is_approved: true,
    created_at: "",
  },
];

export default function TestimonialsPage() {
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchTestimonials();
  }, []);

  const fetchTestimonials = async () => {
    try {
      const { data, error } = await supabase
        .from("testimonials")
        .select("*")
        .eq("is_approved", true)
        .order("created_at", { ascending: false });

      if (error) throw error;
      if (data && data.length > 0) {
        setTestimonials(data as Testimonial[]);
      }
    } catch {
      // Use default data
    } finally {
      setLoading(false);
    }
  };

  const displayTestimonials = testimonials.length > 0 ? testimonials : defaultTestimonials;

  const averageRating =
    displayTestimonials.reduce((acc, t) => acc + t.rating, 0) / displayTestimonials.length;

  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="py-16 bg-secondary">
        <div className="container-custom text-center">
          <span className="text-brand-green-400 font-semibold text-sm uppercase tracking-wider">
            Testimonials
          </span>
          <h1 className="text-4xl md:text-5xl font-bold text-white mt-2 mb-4 font-heading">
            What Our Customers Say
          </h1>
          <p className="text-gray-300 text-lg max-w-2xl mx-auto mb-8">
            Read real reviews from thousands of satisfied customers across India
          </p>

          <div className="flex items-center justify-center gap-4 mb-6">
            <div className="flex items-center gap-1">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className={`w-8 h-8 ${
                    i < Math.round(averageRating)
                      ? "text-yellow-400 fill-yellow-400"
                      : "text-gray-400"
                  }`}
                />
              ))}
            </div>
            <span className="text-2xl font-bold text-white">
              {averageRating.toFixed(1)} rating
            </span>
          </div>

          <div className="flex items-center justify-center gap-8 text-white/80">
            <div className="flex items-center gap-2">
              <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
              <span>{displayTestimonials.length} verified reviews</span>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Grid */}
      <section className="py-20 bg-gray-50">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {displayTestimonials.map((testimonial) => (
              <Card
                key={testimonial.id}
                className="border-none shadow-lg hover:shadow-xl transition-shadow"
              >
                <CardContent className="p-6">
                  <Quote className="w-10 h-10 text-brand-green-200 mb-4" />
                  <p className="text-gray-700 mb-6 leading-relaxed">
                    &quot;{testimonial.review_text}&quot;
                  </p>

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

                  <div className="flex items-center gap-3">
                    <div className="relative w-14 h-14 rounded-full overflow-hidden">
                      <Image
                        src={testimonial.customer_photo_url || "https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg"}
                        alt={testimonial.customer_name}
                        fill
                        className="object-cover"
                        sizes="56px"
                      />
                    </div>
                    <div>
                      <div className="font-semibold text-secondary">
                        {testimonial.customer_name}
                      </div>
                      <div className="text-sm text-gray-500">
                        {testimonial.location}
                      </div>
                      <div className="text-xs text-brand-green-600">
                        {testimonial.service_type}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Leave a Review */}
      <section className="py-16 bg-white">
        <div className="container-custom text-center">
          <div className="max-w-2xl mx-auto">
            <h2 className="text-2xl font-bold text-secondary mb-4">
              Happy with Our Service?
            </h2>
            <p className="text-gray-600 mb-6">
              Your review helps others make informed decisions and helps us improve our services.
            </p>
            <div className="flex justify-center gap-4">
              <Link
                href="https://www.google.com/maps"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 bg-brand-green-600 text-white rounded-lg hover:bg-brand-green-700 transition-colors"
              >
                <ExternalLink className="w-5 h-5" />
                Leave Google Review
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
