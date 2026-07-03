"use client";

import { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { supabase } from "@/lib/supabase";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  CheckCircle2,
  ArrowRight,
  Phone,
  MessageCircle,
  ChevronRight,
  Shield,
  Clock,
  Award,
  BadgeCheck,
} from "lucide-react";
import type { Service } from "@/lib/supabase";

const defaultServicesBySlug: Record<string, Service> = {
  "termite-control": {
    id: "1",
    name: "Termite Control",
    slug: "termite-control",
    description: "Complete termite eradication with long-lasting protection for your property. Our advanced treatment methods eliminate existing colonies and prevent future infestations. Termites can cause significant structural damage to your property if left untreated. Our comprehensive termite control service includes thorough inspection, targeted treatment, and preventive measures to protect your investment.",
    benefits: ["100% elimination guarantee", "5-year warranty available", "Safe for family and pets", "No drilling required", "Pre-and post-construction treatment", "Annual maintenance options"],
    treatment_process: ["Thorough inspection of property", "Treatment plan creation", "Chemical barrier application", "Drill-fill-seal method for existing buildings", "Bait station installation", "Follow-up inspection after 30 days"],
    image_url: "https://images.pexels.com/photos/6843972/pexels-photo-6843972.jpeg",
    before_image_url: "https://images.pexels.com/photos/6843972/pexels-photo-6843972.jpeg",
    after_image_url: "https://images.pexels.com/photos/6843972/pexels-photo-6843972.jpeg",
    price_range: "₹2,500 - ₹15,000",
    is_featured: true,
    created_at: "",
    updated_at: "",
  },
  "cockroach-control": {
    id: "2",
    name: "Cockroach Control",
    slug: "cockroach-control",
    description: "Advanced cockroach treatment for homes and commercial spaces using the latest gel and spray techniques. Cockroaches are not just unpleasant but also carry diseases and trigger allergies. Our targeted treatments eliminate cockroaches at all life stages and prevent re-infestation.",
    benefits: ["Same day results", "Gel treatment method", "Kitchen-safe chemicals", "30-day warranty", "Non-toxic options available", "No need to vacate premises"],
    treatment_process: ["Deep inspection of infestation areas", "Identification of cockroach species", "Gel application in cracks and crevices", "Residual spray treatment", "Drain treatment for American cockroaches", "Prevention tips and follow-up schedule"],
    image_url: "https://images.pexels.com/photos/8252682/pexels-photo-8252682.jpeg",
    before_image_url: "https://images.pexels.com/photos/8252682/pexels-photo-8252682.jpeg",
    after_image_url: "https://images.pexels.com/photos/8252682/pexels-photo-8252682.jpeg",
    price_range: "₹999 - ₹3,999",
    is_featured: true,
    created_at: "",
    updated_at: "",
  },
  "rodent-control": {
    id: "3",
    name: "Rodent Control",
    slug: "rodent-control",
    description: "Humane and effective rodent removal and prevention solutions. Rats and mice can cause property damage, contaminate food, and spread diseases. Our integrated pest management approach removes existing rodent populations and prevents future entry.",
    benefits: ["Humane traps used", "Seal entry points", "Sanitation advice", "Monthly monitoring", "Bait station placement", "Glue trap alternatives"],
    treatment_process: ["Comprehensive site inspection", "Identification of entry points", "Strategic trap placement", "Bait station installation", "Entry point sealing with steel wool and foam", "Ongoing monitoring schedule"],
    image_url: "https://images.pexels.com/photos/38271/ipad-tablet-technology-computer.jpg",
    before_image_url: "https://images.pexels.com/photos/38271/ipad-tablet-technology-computer.jpg",
    after_image_url: "https://images.pexels.com/photos/38271/ipad-tablet-technology-computer.jpg",
    price_range: "₹1,500 - ₹8,000",
    is_featured: true,
    created_at: "",
    updated_at: "",
  },
  "bed-bug-control": {
    id: "4",
    name: "Bed Bug Control",
    slug: "bed-bug-control",
    description: "Complete bed bug elimination with heat and chemical treatment options. Bed bugs are notoriously difficult to eliminate without professional help. Our comprehensive treatment targets bed bugs at all life stages, including eggs.",
    benefits: ["Heat treatment option", "Mattress safe chemicals", "90-day warranty", "Same day service", "Pet-friendly options", "Hotel and guest house specialist"],
    treatment_process: ["Detailed room inspection", "Preparation guidelines provided", "Steam treatment for immediate kill", "Chemical treatment for residual protection", "Mattress encasement installation", "Follow-up visit after 14 days"],
    image_url: "https://images.pexels.com/photos/271624/pexels-photo-271624.jpeg",
    before_image_url: "https://images.pexels.com/photos/271624/pexels-photo-271624.jpeg",
    after_image_url: "https://images.pexels.com/photos/271624/pexels-photo-271624.jpeg",
    price_range: "₹2,000 - ₹10,000",
    is_featured: true,
    created_at: "",
    updated_at: "",
  },
  "mosquito-control": {
    id: "5",
    name: "Mosquito Control",
    slug: "mosquito-control",
    description: "Comprehensive mosquito control for outdoor and indoor spaces. Mosquitoes are not just annoying but can transmit serious diseases like dengue, malaria, and chikungunya. Our multi-pronged approach eliminates mosquitoes at all stages.",
    benefits: ["Larvae elimination", "Outdoor fogging", "Indoor spray", "Monthly packages", "Eco-friendly options", "Event protection services"],
    treatment_process: ["Breeding site identification", "Larvicide treatment for standing water", "Adult fogging for immediate relief", "Residual spray for indoor areas", "Mosquito net treatment", "Ongoing prevention program"],
    image_url: "https://images.pexels.com/photos/1755944/pexels-photo-1755944.jpeg",
    before_image_url: "https://images.pexels.com/photos/1755944/pexels-photo-1755944.jpeg",
    after_image_url: "https://images.pexels.com/photos/1755944/pexels-photo-1755944.jpeg",
    price_range: "₹799 - ₹2,500",
    is_featured: true,
    created_at: "",
    updated_at: "",
  },
  "ant-control": {
    id: "6",
    name: "Ant Control",
    slug: "ant-control",
    description: "Targeted ant control solutions for all ant species. Ants may seem harmless but can contaminate food, damage wood, and some species deliver painful stings. We identify the specific ant species and apply targeted treatments.",
    benefits: ["Natural options available", "Kitchen-safe", "Colony elimination", "Pet-friendly options", "Odorless treatments", "Long-term prevention"],
    treatment_process: ["Species identification", "Colony location tracking", "Bait placement strategy", "Colony treatment application", "Entry point sealing", "Prevention recommendations"],
    image_url: "https://images.pexels.com/photos/54899/bee-insect-pollen-honey-bee-54899.jpeg",
    before_image_url: "https://images.pexels.com/photos/54899/bee-insect-pollen-honey-bee-54899.jpeg",
    after_image_url: "https://images.pexels.com/photos/54899/bee-insect-pollen-honey-bee-54899.jpeg",
    price_range: "₹699 - ₹2,000",
    is_featured: false,
    created_at: "",
    updated_at: "",
  },
  "general-pest-control": {
    id: "7",
    name: "General Pest Control",
    slug: "general-pest-control",
    description: "Complete protection against common household pests. This comprehensive service covers spiders, silverfish, centipedes, and other crawling insects that commonly invade homes.",
    benefits: ["Multiple pest coverage", "Quarterly visits", "Preventive approach", "Year-round protection", "Family-safe chemicals", "Comprehensive warranty"],
    treatment_process: ["Full property inspection", "Customized treatment plan", "Chemical application to entry points", "Perimeter treatment", "Interior spot treatment", "Follow-up schedule setup"],
    image_url: "https://images.pexels.com/photos/4099359/pexels-photo-4099359.jpeg",
    before_image_url: "https://images.pexels.com/photos/4099359/pexels-photo-4099359.jpeg",
    after_image_url: "https://images.pexels.com/photos/4099359/pexels-photo-4099359.jpeg",
    price_range: "₹1,500 - ₹5,000",
    is_featured: true,
    created_at: "",
    updated_at: "",
  },
  "commercial-pest-control": {
    id: "8",
    name: "Commercial Pest Control",
    slug: "commercial-pest-control",
    description: "Industry-compliant pest management for businesses. We understand the unique needs of commercial properties and provide documentation required for audits and compliance.",
    benefits: ["HACCP compliant", "Documentation provided", "Scheduled visits", "Minimal downtime", "Custom protocols", "24/7 emergency response"],
    treatment_process: ["Compliance assessment", "Risk analysis", "Custom protocol development", "IPM implementation", "Treatment execution", "Documentation and reporting"],
    image_url: "https://images.pexels.com/photos/1486208/pexels-photo-1486208.jpeg",
    before_image_url: "https://images.pexels.com/photos/1486208/pexels-photo-1486208.jpeg",
    after_image_url: "https://images.pexels.com/photos/1486208/pexels-photo-1486208.jpeg",
    price_range: "Custom pricing",
    is_featured: true,
    created_at: "",
    updated_at: "",
  },
  "residential-pest-control": {
    id: "9",
    name: "Residential Pest Control",
    slug: "residential-pest-control",
    description: "Complete home protection packages for families. Our residential service ensures your home remains pest-free with safe, effective treatments designed for living spaces.",
    benefits: ["Family-safe chemicals", "Single visit or AMC", "All room coverage", "Satisfaction guarantee", "Flexible scheduling", "Kids and pet-safe"],
    treatment_process: ["Complete home inspection", "Treatment plan discussion", "Chemical application", "Monitoring devices installation", "Prevention guidance", "Warranty documentation"],
    image_url: "https://images.pexels.com/photos/1643383/pexels-photo-1643383.jpeg",
    before_image_url: "https://images.pexels.com/photos/1643383/pexels-photo-1643383.jpeg",
    after_image_url: "https://images.pexels.com/photos/1643383/pexels-photo-1643383.jpeg",
    price_range: "₹999 - ₹15,000",
    is_featured: false,
    created_at: "",
    updated_at: "",
  },
};

export default function ServiceDetailPage() {
  const params = useParams();
  const slug = params?.slug as string;
  const [service, setService] = useState<Service | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (slug) {
      fetchService();
    }
  }, [slug]);

  const fetchService = async () => {
    try {
      const { data, error } = await supabase
        .from("services")
        .select("*")
        .eq("slug", slug)
        .single();

      if (error) throw error;
      if (data) {
        setService(data as Service);
      }
    } catch {
      if (defaultServicesBySlug[slug]) {
        setService(defaultServicesBySlug[slug]);
      }
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen pt-20 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-brand-green-600"></div>
      </div>
    );
  }

  if (!service) {
    return (
      <div className="min-h-screen pt-20 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-secondary mb-4">Service Not Found</h1>
          <Button asChild>
            <Link href="/services">Back to Services</Link>
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-20">
      {/* Breadcrumb */}
      <div className="bg-muted/50 py-4">
        <div className="container-custom">
          <nav className="flex items-center gap-2 text-sm">
            <Link href="/" className="text-gray-500 hover:text-brand-green-600">
              Home
            </Link>
            <ChevronRight className="w-4 h-4 text-gray-400" />
            <Link href="/services" className="text-gray-500 hover:text-brand-green-600">
              Services
            </Link>
            <ChevronRight className="w-4 h-4 text-gray-400" />
            <span className="text-gray-900 font-medium">{service.name}</span>
          </nav>
        </div>
      </div>

      {/* Hero Section */}
      <section className="relative py-16 bg-secondary">
        <div className="absolute inset-0">
          <Image
            src={service.image_url || "https://images.pexels.com/photos/6843972/pexels-photo-6843972.jpeg"}
            alt={service.name}
            fill
            className="object-cover opacity-30"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-secondary via-secondary/95 to-secondary/90" />
        </div>
        <div className="relative container-custom">
          <div className="max-w-3xl">
            <div className="flex items-center gap-3 mb-4">
              {service.price_range && (
                <span className="px-4 py-1.5 bg-brand-green-600 text-white rounded-full text-sm font-medium">
                  {service.price_range}
                </span>
              )}
              {service.benefits && service.benefits.length > 0 && (
                <span className="px-4 py-1.5 bg-white/20 text-white rounded-full text-sm">
                  Warranty Available
                </span>
              )}
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4 font-heading">
              {service.name}
            </h1>
            <p className="text-gray-300 text-lg mb-8">
              {service.description?.split(".")[0]}.
            </p>
            <div className="flex flex-wrap gap-4">
              <Button asChild size="lg" className="bg-brand-green-600 hover:bg-brand-green-700">
                <Link href={`/booking?service=${service.slug}`}>
                  Book Free Inspection
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="border-white text-white hover:bg-white/10">
                <a href="tel:+919876543210">
                  <Phone className="mr-2 w-5 h-5" />
                  Call Now
                </a>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Info */}
      <section className="py-8 bg-white border-b">
        <div className="container-custom">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-lg bg-brand-green-100 flex items-center justify-center">
                <Shield className="w-6 h-6 text-brand-green-600" />
              </div>
              <div>
                <div className="font-semibold text-secondary">Warranty</div>
                <div className="text-sm text-gray-500">Up to 5 Years</div>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-lg bg-brand-green-100 flex items-center justify-center">
                <Clock className="w-6 h-6 text-brand-green-600" />
              </div>
              <div>
                <div className="font-semibold text-secondary">Same Day</div>
                <div className="text-sm text-gray-500">Service Available</div>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-lg bg-brand-green-100 flex items-center justify-center">
                <Award className="w-6 h-6 text-brand-green-600" />
              </div>
              <div>
                <div className="font-semibold text-secondary">Govt. Approved</div>
                <div className="text-sm text-gray-500">Chemicals Used</div>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-lg bg-brand-green-100 flex items-center justify-center">
                <BadgeCheck className="w-6 h-6 text-brand-green-600" />
              </div>
              <div>
                <div className="font-semibold text-secondary">Certified</div>
                <div className="text-sm text-gray-500">Technicians</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Service Details */}
      <section className="py-16 bg-gray-50">
        <div className="container-custom">
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-8">
              {/* About */}
              <Card className="border-none shadow-md">
                <CardContent className="p-8">
                  <h2 className="text-2xl font-bold text-secondary mb-4 font-heading">
                    About {service.name}
                  </h2>
                  <div className="prose prose-gray max-w-none">
                    <p className="text-gray-600 leading-relaxed">{service.description}</p>
                  </div>
                </CardContent>
              </Card>

              {/* Benefits */}
              {service.benefits && service.benefits.length > 0 && (
                <Card className="border-none shadow-md">
                  <CardContent className="p-8">
                    <h2 className="text-2xl font-bold text-secondary mb-6 font-heading">
                      Benefits
                    </h2>
                    <div className="grid md:grid-cols-2 gap-4">
                      {service.benefits.map((benefit, i) => (
                        <div key={i} className="flex items-start gap-3">
                          <CheckCircle2 className="w-5 h-5 text-brand-green-600 mt-0.5 flex-shrink-0" />
                          <span className="text-gray-700">{benefit}</span>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              )}

              {/* Treatment Process */}
              {service.treatment_process && service.treatment_process.length > 0 && (
                <Card className="border-none shadow-md">
                  <CardContent className="p-8">
                    <h2 className="text-2xl font-bold text-secondary mb-6 font-heading">
                      Treatment Process
                    </h2>
                    <div className="space-y-4">
                      {service.treatment_process.map((step, i) => (
                        <div key={i} className="flex items-start gap-4">
                          <div className="w-8 h-8 rounded-full bg-brand-green-600 text-white flex items-center justify-center font-bold text-sm flex-shrink-0">
                            {i + 1}
                          </div>
                          <p className="text-gray-700 pt-1">{step}</p>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              )}
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Pricing Card */}
              <Card className="border-none shadow-lg">
                <CardContent className="p-6">
                  <h3 className="text-lg font-bold text-secondary mb-4">Service Pricing</h3>
                  <div className="text-3xl font-bold text-brand-green-600 mb-2">
                    {service.price_range}
                  </div>
                  <p className="text-sm text-gray-500 mb-6">
                    Final price depends on property size and infestation level
                  </p>
                  <Button asChild className="w-full bg-brand-green-600 hover:bg-brand-green-700">
                    <Link href={`/booking?service=${service.slug}`}>
                      Book Free Inspection
                    </Link>
                  </Button>
                  <div className="mt-4 text-center">
                    <a
                      href="tel:+919876543210"
                      className="text-brand-green-600 font-medium text-sm hover:underline"
                    >
                      Or call: +91 XXXXXXXXXX                    </a>
                  </div>
                </CardContent>
              </Card>

              {/* Quick Contact */}
              <Card className="border-none shadow-lg bg-secondary text-white">
                <CardContent className="p-6">
                  <h3 className="text-lg font-bold mb-4">Need Quick Help?</h3>
                  <p className="text-gray-300 text-sm mb-4">
                    Our experts are available 24/7 for emergency services
                  </p>
                  <div className="space-y-3">
                    <Button asChild className="w-full bg-[#25D366] hover:bg-[#20BD5A]">
                      <a href="https://wa.me/919876543210" target="_blank" rel="noopener noreferrer">
                        <MessageCircle className="mr-2 w-4 h-4" />
                        WhatsApp Chat
                      </a>
                    </Button>
                    <Button asChild variant="outline" className="w-full border-white text-white hover:bg-white/10">
                      <a href="tel:+919876543210">
                        <Phone className="mr-2 w-4 h-4" />
                        Call Now
                      </a>
                    </Button>
                  </div>
                </CardContent>
              </Card>

              {/* Trust Banner */}
              <Card className="border-none shadow-lg bg-brand-green-50">
                <CardContent className="p-6">
                  <div className="space-y-3">
                    {[
                      "Government Approved",
                      "Safe for Family & Pets",
                      "Certified Technicians",
                      "100% Satisfaction Guaranteed",
                    ].map((item, i) => (
                      <div key={i} className="flex items-center gap-2 text-sm">
                        <CheckCircle2 className="w-4 h-4 text-brand-green-600" />
                        <span className="text-gray-700">{item}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-br from-brand-green-600 to-brand-green-700">
        <div className="container-custom text-center">
          <h2 className="text-3xl font-bold text-white mb-4 font-heading">
            Ready to Get Rid of Pests?
          </h2>
          <p className="text-white/90 mb-8 max-w-xl mx-auto">
            Book a free inspection today and let our experts solve your pest problem with guaranteed results.
          </p>
          <Button asChild size="lg" className="bg-white text-brand-green-600 hover:bg-gray-100 px-8">
            <Link href={`/booking?service=${service.slug}`}>
              Book Free Inspection
              <ArrowRight className="ml-2 w-5 h-5" />
            </Link>
          </Button>
        </div>
      </section>
    </div>
  );
}
