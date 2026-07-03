"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { supabase } from "@/lib/supabase";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { CheckCircle2, Star, ArrowRight, Phone, MessageCircle } from "lucide-react";
import type { PricingPackage } from "@/lib/supabase";

const defaultPackages: PricingPackage[] = [
  {
    id: "1",
    name: "Basic Package",
    slug: "basic",
    description: "Essential pest control for small homes",
    price: 999,
    price_unit: "per treatment",
    features: ["1 BHK coverage", "Single pest treatment", "30-day warranty", "Follow-up call"],
    is_popular: false,
    service_id: null,
    created_at: "",
  },
  {
    id: "2",
    name: "Standard Package",
    slug: "standard",
    description: "Comprehensive coverage for medium homes",
    price: 2499,
    price_unit: "per treatment",
    features: ["Up to 3 BHK", "Multiple pest treatment", "60-day warranty", "2 follow-up visits", "Prevention spray included"],
    is_popular: true,
    service_id: null,
    created_at: "",
  },
  {
    id: "3",
    name: "Premium Package",
    slug: "premium",
    description: "Complete protection for large properties",
    price: 4999,
    price_unit: "per treatment",
    features: ["Up to 4 BHK/Villa", "All pests covered", "90-day warranty", "3 follow-up visits", "AMC discount available", "24/7 priority support"],
    is_popular: false,
    service_id: null,
    created_at: "",
  },
  {
    id: "4",
    name: "Annual Maintenance",
    slug: "amc",
    description: "Year-round peace of mind",
    price: 19999,
    price_unit: "per year",
    features: ["Quarterly treatments (4 visits)", "All pests covered", "Unlimited callouts", "Priority service", "15% renewal discount", "Free inspection annually"],
    is_popular: false,
    service_id: null,
    created_at: "",
  },
];

const servicePricing = [
  { service: "Termite Control", range: "₹2,500 - ₹15,000", note: "5-year warranty available" },
  { service: "Cockroach Control", range: "₹999 - ₹3,999", note: "30-day warranty" },
  { service: "Rodent Control", range: "₹1,500 - ₹8,000", note: "Monthly monitoring available" },
  { service: "Bed Bug Control", range: "₹2,000 - ₹10,000", note: "90-day warranty" },
  { service: "Mosquito Control", range: "₹799 - ₹2,500", note: "Monthly packages available" },
  { service: "Ant Control", range: "₹699 - ₹2,000", note: "Natural options available" },
  { service: "General Pest Control", range: "₹1,500 - ₹5,000", note: "Multiple pest coverage" },
  { service: "Commercial Services", range: "Custom Pricing", note: "Based on property size" },
];

export default function PricingPage() {
  const [packages, setPackages] = useState<PricingPackage[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchPackages();
  }, []);

  const fetchPackages = async () => {
    try {
      const { data, error } = await supabase.from("pricing_packages").select("*");

      if (error) throw error;
      if (data && data.length > 0) {
        setPackages(data as PricingPackage[]);
      }
    } catch {
      // Use default data
    } finally {
      setLoading(false);
    }
  };

  const displayPackages = packages.length > 0 ? packages : defaultPackages;

  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="py-16 bg-secondary">
        <div className="container-custom">
          <div className="max-w-3xl">
            <span className="text-brand-green-400 font-semibold text-sm uppercase tracking-wider">
              Pricing
            </span>
            <h1 className="text-4xl md:text-5xl font-bold text-white mt-2 mb-4 font-heading">
              Transparent Pricing
            </h1>
            <p className="text-gray-300 text-lg">
              Affordable pest control solutions for every budget. All our prices
              include inspection, treatment, and follow-up visit.
            </p>
          </div>
        </div>
      </section>

      {/* Package Cards */}
      <section className="py-20 bg-gray-50">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-secondary mb-4 font-heading">
              Choose Your Package
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              We offer flexible packages to suit different needs and budgets.
              All packages include warranty and follow-up service.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {displayPackages.map((pkg) => (
              <Card
                key={pkg.id}
                className={`relative border-none shadow-lg ${
                  pkg.is_popular ? "ring-2 ring-brand-green-600 scale-105" : ""
                }`}
              >
                {pkg.is_popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                    <div className="bg-brand-green-600 text-white px-4 py-1 rounded-full text-sm font-medium flex items-center gap-1">
                      <Star className="w-3 h-3 fill-current" />
                      Most Popular
                    </div>
                  </div>
                )}
                <CardHeader className="text-center pt-8 pb-4">
                  <h3 className="text-xl font-bold text-secondary">{pkg.name}</h3>
                  <p className="text-sm text-gray-500">{pkg.description}</p>
                </CardHeader>
                <CardContent className="text-center">
                  <div className="mb-6">
                    <span className="text-4xl font-bold text-brand-green-600">
                      ₹{pkg.price.toLocaleString()}
                    </span>
                    <span className="text-gray-500 text-sm">/{pkg.price_unit}</span>
                  </div>

                  <div className="space-y-3 mb-6">
                    {pkg.features.map((feature, i) => (
                      <div key={i} className="flex items-center gap-2 text-sm text-gray-600">
                        <CheckCircle2 className="w-4 h-4 text-brand-green-600 flex-shrink-0" />
                        <span>{feature}</span>
                      </div>
                    ))}
                  </div>

                  <Button
                    asChild
                    className={`w-full ${
                      pkg.is_popular
                        ? "bg-brand-green-600 hover:bg-brand-green-700"
                        : "bg-secondary hover:bg-secondary/90"
                    }`}
                  >
                    <Link href={`/booking?package=${pkg.slug}`}>
                      Select Package
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Service-wise Pricing */}
      <section className="py-20 bg-white">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-secondary mb-4 font-heading">
              Service-wise Pricing
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Exact pricing depends on property size, infestation level, and treatment
              method. Get a free inspection for accurate pricing.
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr className="bg-secondary text-white">
                  <th className="text-left py-4 px-6 font-semibold">Service</th>
                  <th className="text-left py-4 px-6 font-semibold">Price Range</th>
                  <th className="text-left py-4 px-6 font-semibold">Note</th>
                  <th className="py-4 px-6 font-semibold text-center">Action</th>
                </tr>
              </thead>
              <tbody>
                {servicePricing.map((item, i) => (
                  <tr
                    key={i}
                    className={`border-b ${
                      i % 2 === 0 ? "bg-gray-50" : "bg-white"
                    }`}
                  >
                    <td className="py-4 px-6 font-medium text-secondary">
                      {item.service}
                    </td>
                    <td className="py-4 px-6 text-brand-green-600 font-semibold">
                      {item.range}
                    </td>
                    <td className="py-4 px-6 text-gray-600 text-sm">
                      {item.note}
                    </td>
                    <td className="py-4 px-6 text-center">
                      <Button asChild size="sm" variant="outline">
                        <Link href={`/booking?service=${item.service.toLowerCase().replace(" ", "-")}`}>
                          Book Now
                        </Link>
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* What's Included */}
      <section className="py-20 bg-muted/50">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-secondary mb-4 font-heading">
              What&apos;s Included
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Every service package includes these standard features at no extra cost.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { title: "Free Inspection", desc: "Comprehensive property assessment at no cost" },
              { title: "Certified Technicians", desc: "Trained and certified pest control experts" },
              { title: "Safe Chemicals", desc: "Government approved, eco-friendly products" },
              { title: "Follow-up Service", desc: "Complimentary follow-up visit included" },
              { title: "Service Warranty", desc: "Coverage from 30 days to 5 years" },
              { title: "Documentation", desc: "Detailed service report provided" },
              { title: "Prevention Tips", desc: "Expert advice to prevent re-infestation" },
              { title: "24/7 Support", desc: "Emergency services available anytime" },
            ].map((item, i) => (
              <div key={i} className="p-6 bg-white rounded-xl shadow-sm">
                <CheckCircle2 className="w-6 h-6 text-brand-green-600 mb-3" />
                <h3 className="font-semibold text-secondary mb-1">{item.title}</h3>
                <p className="text-sm text-gray-600">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-white">
        <div className="container-custom max-w-4xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-secondary mb-4 font-heading">
              Pricing FAQs
            </h2>
          </div>

          <div className="space-y-4">
            {[
              {
                q: "Are there any hidden charges?",
                a: "No hidden charges. The quoted price includes inspection, treatment, and follow-up visit. Additional services are only provided with your approval.",
              },
              {
                q: "Do you offer EMI options?",
                a: "Yes, we offer EMI options for large treatments over ₹10,000 through our partner financial institutions.",
              },
              {
                q: "What payment methods do you accept?",
                a: "We accept cash, UPI, credit/debit cards, net banking, and bank transfers. Payment is collected after service completion.",
              },
              {
                q: "Can I get a refund if the treatment doesn't work?",
                a: "We offer a re-treatment guarantee. If the pest problem persists within the warranty period, we'll re-treat at no extra cost. Refunds are available under specific conditions.",
              },
            ].map((faq, i) => (
              <div key={i} className="p-6 bg-gray-50 rounded-xl">
                <h3 className="font-semibold text-secondary mb-2">{faq.q}</h3>
                <p className="text-gray-600 text-sm">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-brand-green-600 to-brand-green-700">
        <div className="container-custom text-center">
          <h2 className="text-3xl font-bold text-white mb-4 font-heading">
            Not Sure Which Package to Choose?
          </h2>
          <p className="text-white/90 mb-8 max-w-xl mx-auto">
            Get a free inspection and our experts will recommend the best package
            based on your requirements.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Button asChild size="lg" className="bg-white text-brand-green-600 hover:bg-gray-100 px-8">
              <Link href="/booking">
                Book Free Inspection
                <ArrowRight className="ml-2 w-5 h-5" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="border-white text-white hover:bg-white/10">
              <a href="tel:+919876543210">
                <Phone className="mr-2 w-5 h-5" />
                +91 XXXXXXXXXX              </a>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
