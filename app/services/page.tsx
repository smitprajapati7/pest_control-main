"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { supabase } from "@/lib/supabase";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ChevronRight, CheckCircle2, ArrowRight, Phone, MessageCircle } from "lucide-react";
import type { Service } from "@/lib/supabase";

const defaultServices = [
  {
    id: "1",
    name: "Termite Control",
    slug: "termite-control",
    description: "Complete termite eradication with long-lasting protection for your property. Our advanced treatment methods eliminate existing colonies and prevent future infestations.",
    benefits: ["100% elimination guarantee", "5-year warranty available", "Safe for family and pets", "No drilling required"],
    treatment_process: ["Inspection & assessment", "Treatment plan creation", "Chemical barrier application", "Follow-up inspection"],
    image_url: "https://images.pexels.com/photos/6843972/pexels-photo-6843972.jpeg",
    price_range: "₹2,500 - ₹15,000",
    is_featured: true,
  },
  {
    id: "2",
    name: "Cockroach Control",
    slug: "cockroach-control",
    description: "Advanced cockroach treatment for homes and commercial spaces using the latest gel and spray techniques for complete elimination.",
    benefits: ["Same day results", "Gel treatment method", "Kitchen-safe chemicals", "30-day warranty"],
    treatment_process: ["Deep inspection", "Gel application", "Spray treatment", "Prevention tips"],
    image_url: "https://images.pexels.com/photos/8252682/pexels-photo-8252682.jpeg",
    price_range: "₹999 - ₹3,999",
    is_featured: true,
  },
  {
    id: "3",
    name: "Rodent Control",
    slug: "rodent-control",
    description: "Humane and effective rodent removal and prevention solutions that protect your property from rats and mice.",
    benefits: ["Humane traps used", "Seal entry points", "Sanitation advice", "Monthly monitoring"],
    treatment_process: ["Site inspection", "Trap placement", "Entry sealing", "Monitoring setup"],
    image_url: "https://images.pexels.com/photos/38271/ipad-tablet-technology-computer.jpg",
    price_range: "₹1,500 - ₹8,000",
    is_featured: true,
  },
  {
    id: "4",
    name: "Bed Bug Control",
    slug: "bed-bug-control",
    description: "Complete bed bug elimination with heat and chemical treatment options for homes, hotels, and guest houses.",
    benefits: ["Heat treatment option", "Mattress safe", "90-day warranty", "Same day service"],
    treatment_process: ["Room preparation", "Heat/chemical treatment", "Follow-up visit", "Prevention guidance"],
    image_url: "https://images.pexels.com/photos/271624/pexels-photo-271624.jpeg",
    price_range: "₹2,000 - ₹10,000",
    is_featured: true,
  },
  {
    id: "5",
    name: "Mosquito Control",
    slug: "mosquito-control",
    description: "Comprehensive mosquito control for outdoor and indoor spaces, including larvicide treatment and fogging services.",
    benefits: ["Larvae elimination", "Outdoor fogging", "Indoor spray", "Monthly packages"],
    treatment_process: ["Breeding site identification", "Larvicide treatment", "Adult fogging", "Ongoing prevention"],
    image_url: "https://images.pexels.com/photos/1755944/pexels-photo-1755944.jpeg",
    price_range: "₹799 - ₹2,500",
    is_featured: true,
  },
  {
    id: "6",
    name: "Ant Control",
    slug: "ant-control",
    description: "Targeted ant control solutions for all ant species, including carpenter ants, fire ants, and sugar ants.",
    benefits: ["Natural options available", "Kitchen-safe", "Colony elimination", "Pet-friendly options"],
    treatment_process: ["Species identification", "Bait placement", "Colony treatment", "Entry point sealing"],
    image_url: "https://images.pexels.com/photos/54899/bee-insect-pollen-honey-bee-54899.jpeg",
    price_range: "₹699 - ₹2,000",
    is_featured: false,
  },
  {
    id: "7",
    name: "General Pest Control",
    slug: "general-pest-control",
    description: "Complete protection against common household pests including spiders, silverfish, and other crawling insects.",
    benefits: ["Multiple pest coverage", "Quarterly visits", "Preventive approach", "Year-round protection"],
    treatment_process: ["Full inspection", "Treatment plan", "Chemical application", "Follow-up schedule"],
    image_url: "https://images.pexels.com/photos/4099359/pexels-photo-4099359.jpeg",
    price_range: "₹1,500 - ₹5,000",
    is_featured: true,
  },
  {
    id: "8",
    name: "Commercial Pest Control",
    slug: "commercial-pest-control",
    description: "Industry-compliant pest management for businesses including offices, restaurants, hotels, and warehouses.",
    benefits: ["HACCP compliant", "Documentation provided", "Scheduled visits", "Minimal downtime"],
    treatment_process: ["Compliance assessment", "Custom protocol", "Treatment execution", "Documentation"],
    image_url: "https://images.pexels.com/photos/1486208/pexels-photo-1486208.jpeg",
    price_range: "Custom pricing",
    is_featured: true,
  },
  {
    id: "9",
    name: "Residential Pest Control",
    slug: "residential-pest-control",
    description: "Complete home protection packages for families with safe chemicals and comprehensive coverage.",
    benefits: ["Family-safe chemicals", "Single visit or AMC", "All room coverage", "Satisfaction guarantee"],
    treatment_process: ["Home inspection", "Treatment plan", "Application", "Warranty"],
    image_url: "https://images.pexels.com/photos/1643383/pexels-photo-1643383.jpeg",
    price_range: "₹999 - ₹15,000",
    is_featured: false,
  },
];

export default function ServicesPage() {
  const [services, setServices] = useState<Service[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchServices();
  }, []);

  const fetchServices = async () => {
    try {
      const { data, error } = await supabase.from("services").select("*").order("name");

      if (error) throw error;
      if (data && data.length > 0) {
        setServices(data as Service[]);
      }
    } catch {
      // Use default data
    } finally {
      setLoading(false);
    }
  };

  const displayServices = services.length > 0 ? services : (defaultServices as unknown as Service[]);

  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="relative py-20 bg-secondary">
        <div className="absolute inset-0 bg-gradient-to-br from-secondary to-brand-blue-950" />
        <div className="relative container-custom">
          <div className="max-w-3xl">
            <span className="text-brand-green-400 font-semibold text-sm uppercase tracking-wider">
              Our Services
            </span>
            <h1 className="text-4xl md:text-5xl font-bold text-white mt-2 mb-4 font-heading">
              Professional Pest Control Services
            </h1>
            <p className="text-gray-300 text-lg mb-8">
              Comprehensive pest control solutions for homes and businesses across India.
              All services come with warranty and certified technicians.
            </p>
            <div className="flex flex-wrap gap-4">
              <Button asChild className="bg-brand-green-600 hover:bg-brand-green-700">
                <Link href="/booking">
                  Book Free Inspection
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Link>
              </Button>
              <Button
                asChild
                variant="outline"
                className="border-green-600 text-green-600 hover:bg-green-600 hover:text-white"
              >
                <a href="tel:+9313045227">
                  <Phone className="mr-2 w-4 h-4" />
                  Call Now
                </a>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 bg-gray-50">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {displayServices.map((service) => (
              <Link
                key={service.id}
                href={`/services/${service.slug}`}
                className="group"
              >
                <Card className="h-full overflow-hidden card-hover border-none shadow-lg">
                  <div className="relative h-52 overflow-hidden">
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
                    <h2 className="text-xl font-bold text-secondary mb-3 group-hover:text-brand-green-600 transition-colors">
                      {service.name}
                    </h2>
                    <p className="text-gray-600 text-sm line-clamp-3 mb-4">
                      {service.description}
                    </p>

                    {service.benefits && service.benefits.length > 0 && (
                      <div className="space-y-2 mb-4">
                        {service.benefits.slice(0, 3).map((benefit, i) => (
                          <div key={i} className="flex items-center gap-2 text-sm text-gray-600">
                            <CheckCircle2 className="w-4 h-4 text-brand-green-600 flex-shrink-0" />
                            <span>{benefit}</span>
                          </div>
                        ))}
                      </div>
                    )}

                    <div className="flex items-center text-brand-green-600 font-medium text-sm">
                      View Details
                      <ChevronRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-brand-green-600">
        <div className="container-custom">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="text-white">
              <h2 className="text-2xl md:text-3xl font-bold mb-2 font-heading">
                Need Help Choosing the Right Service?
              </h2>
              <p className="text-white/90">
                Our experts will help you find the perfect solution for your pest problem.
              </p>
            </div>
            <div className="flex flex-wrap gap-4">
              <Button
                asChild
                className="border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white"
              >
                <a href="tel:+9313045227">
                  <Phone className="mr-2 w-4 h-4" />
                  Call Us
                </a>
              </Button>
              <Button
                asChild
                variant="outline"
                className="border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white"

              >
                <a href="https://wa.me/9313045227" target="_blank" rel="noopener noreferrer">
                  <MessageCircle className="mr-2 w-4 h-4" />
                  WhatsApp
                </a>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
