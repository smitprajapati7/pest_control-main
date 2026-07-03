"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { supabase } from "@/lib/supabase";
import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { ArrowRight, Phone, MessageCircle, HelpCircle } from "lucide-react";
import type { FAQ } from "@/lib/supabase";

const defaultFAQs: FAQ[] = [
  { id: "1", question: "What pests do you treat?", answer: "We provide treatment for all common pests including termites, cockroaches, rodents, bed bugs, mosquitoes, ants, spiders, and more. Each pest requires specific treatment methods which our certified technicians are trained to apply.", category: "general", sort_order: 1, is_active: true, created_at: "" },
  { id: "2", question: "Are your chemicals safe for children and pets?", answer: "Yes, we use government-approved chemicals that are safe for your family and pets. We also offer eco-friendly and organic options for customers who prefer natural treatments. Our technicians are trained in safe application methods.", category: "safety", sort_order: 2, is_active: true, created_at: "" },
  { id: "3", question: "How long does a treatment take?", answer: "Treatment duration depends on the pest type and property size. Generally, it takes 1-3 hours for residential properties. Commercial properties may take longer depending on the extent of infestation and size of the premises.", category: "process", sort_order: 3, is_active: true, created_at: "" },
  { id: "4", question: "Do you provide warranty on your services?", answer: "Yes, we provide warranty ranging from 30 days to 5 years depending on the service and package chosen. Termite treatments come with up to 5 years warranty. All warranties are provided in writing.", category: "guarantee", sort_order: 4, is_active: true, created_at: "" },
  { id: "5", question: "What is the cost of pest control service?", answer: "Our services start from ₹699 for basic treatments. Costs vary based on pest type, property size, and severity. We provide free inspection and accurate quotes before beginning any work.", category: "pricing", sort_order: 5, is_active: true, created_at: "" },
  { id: "6", question: "How often should I get pest control done?", answer: "For preventive maintenance, quarterly treatments are recommended. For active infestations, we may recommend monthly visits until the problem is resolved. Our AMC packages include scheduled preventive treatments.", category: "maintenance", sort_order: 6, is_active: true, created_at: "" },
  { id: "7", question: "Do you offer same-day service?", answer: "Yes, we offer same-day service for most pest problems. For best results and proper preparation, we recommend scheduling at least a few hours in advance. Emergency services are available 24/7.", category: "service", sort_order: 7, is_active: true, created_at: "" },
  { id: "8", question: "What should I do before pest control treatment?", answer: "We recommend covering food items, removing clutter from treatment areas, ensuring access to all areas including under sinks and behind appliances, and keeping children and pets away during treatment. Our team will provide specific instructions.", category: "preparation", sort_order: 8, is_active: true, created_at: "" },
  { id: "9", question: "Are your technicians certified?", answer: "Yes, all our technicians are certified by relevant authorities and undergo regular training on the latest pest control techniques and safety protocols. They carry identification and licenses for verification.", category: "team", sort_order: 9, is_active: true, created_at: "" },
  { id: "10", question: "Do you service commercial properties?", answer: "Yes, we provide comprehensive pest management for offices, restaurants, hotels, hospitals, factories, and other commercial establishments. Our commercial services are HACCP compliant and include proper documentation.", category: "commercial", sort_order: 10, is_active: true, created_at: "" },
  { id: "11", question: "What is the difference between one-time and AMC?", answer: "One-time treatment is for immediate pest problems with single visit and limited warranty. AMC (Annual Maintenance Contract) provides scheduled preventive treatments throughout the year with extended coverage, unlimited callouts, and priority service.", category: "amc", sort_order: 11, is_active: true, created_at: "" },
  { id: "12", question: "How do I book a service?", answer: "You can book through our website booking form, WhatsApp us at 93130 45227, or call our 24/7 helpline. We offer free inspection with booking and will confirm your appointment within 2 hours.", category: "booking", sort_order: 12, is_active: true, created_at: "" },
  { id: "13", question: "What payment methods do you accept?", answer: "We accept cash, UPI (Google Pay, PhonePe, Paytm), credit/debit cards, net banking, and bank transfers. For large treatments over ₹10,000, we also offer EMI options through partner institutions.", category: "payment", sort_order: 13, is_active: true, created_at: "" },
  { id: "14", question: "Do you provide free inspection?", answer: "Yes, we offer free inspection and consultation for all services. Our expert will assess your property, identify the pest problem, and recommend the best solution with transparent pricing.", category: "service", sort_order: 14, is_active: true, created_at: "" },
  { id: "15", question: "How do I prevent pest infestation?", answer: "Regular cleaning, eliminating food sources, fixing water leaks, sealing entry points, proper garbage disposal, and scheduling preventive treatments help prevent infestations. Our technicians provide specific tips after each treatment.", category: "prevention", sort_order: 15, is_active: true, created_at: "" },
  { id: "16", question: "What makes your service different?", answer: "We use government-approved chemicals, provide written warranty, have certified technicians, offer 24/7 support, guarantee 100% satisfaction, and have 15,000+ happy customers. We also provide detailed documentation for commercial properties.", category: "about", sort_order: 16, is_active: true, created_at: "" },
  { id: "17", question: "Do you offer emergency services?", answer: "Yes, we provide 24/7 emergency pest control services across all our service cities. Call our helpline for immediate assistance. Extra charges may apply for after-hours emergency calls.", category: "service", sort_order: 17, is_active: true, created_at: "" },
  { id: "18", question: "Is pest control required before moving into a new home?", answer: "Yes, pre-occupancy pest control is highly recommended. It helps eliminate existing infestations, prevent future problems, and gives you peace of mind. We offer special packages for new home owners.", category: "general", sort_order: 18, is_active: true, created_at: "" },
  { id: "19", question: "How long should I stay out after treatment?", answer: "Generally, you can re-enter after 2-4 hours once the treatment has dried. Our technician will provide specific instructions based on the treatment type. Bed bug heat treatment requires longer ventilation time.", category: "aftercare", sort_order: 19, is_active: true, created_at: "" },
  { id: "20", question: "Do you offer discounts?", answer: "We offer seasonal discounts, referral benefits for referring friends, special prices for AMC customers, and multi-service packages. Check our website or ask our team for current offers.", category: "pricing", sort_order: 20, is_active: true, created_at: "" },
];

const categories = [
  { id: "all", label: "All Questions" },
  { id: "general", label: "General" },
  { id: "service", label: "Service" },
  { id: "pricing", label: "Pricing" },
  { id: "safety", label: "Safety" },
  { id: "booking", label: "Booking" },
];

export default function FAQPage() {
  const [faqs, setFAQs] = useState<FAQ[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState("all");

  useEffect(() => {
    fetchFAQs();
  }, []);

  const fetchFAQs = async () => {
    try {
      const { data, error } = await supabase.from("faqs").select("*").eq("is_active", true).order("sort_order");

      if (error) throw error;
      if (data && data.length > 0) {
        setFAQs(data as FAQ[]);
      }
    } catch {
      // Use default data
    } finally {
      setLoading(false);
    }
  };

  const displayFAQs = faqs.length > 0 ? faqs : defaultFAQs;
  const filteredFAQs =
    activeCategory === "all"
      ? displayFAQs
      : displayFAQs.filter((faq) => faq.category === activeCategory);

  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="py-16 bg-secondary">
        <div className="container-custom text-center">
          <span className="text-brand-green-400 font-semibold text-sm uppercase tracking-wider">
            FAQ
          </span>
          <h1 className="text-4xl md:text-5xl font-bold text-white mt-2 mb-4 font-heading">
            Frequently Asked Questions
          </h1>
          <p className="text-gray-300 text-lg max-w-2xl mx-auto">
            Find answers to common questions about our pest control services
          </p>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-gray-50">
        <div className="container-custom max-w-4xl">
          {/* Category Filter */}
          <div className="flex flex-wrap justify-center gap-3 mb-10">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-5 py-2.5 rounded-full font-medium text-sm transition-colors ${
                  activeCategory === cat.id
                    ? "bg-brand-green-600 text-white"
                    : "bg-white text-gray-600 hover:bg-gray-100"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          <Accordion type="single" collapsible className="space-y-4">
            {filteredFAQs.map((faq) => (
              <AccordionItem
                key={faq.id}
                value={faq.id}
                className="bg-white rounded-lg shadow-sm border-none px-6"
              >
                <AccordionTrigger className="text-left font-semibold text-secondary hover:text-brand-green-600 py-5">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-gray-600 pb-5">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>

          {filteredFAQs.length === 0 && (
            <div className="text-center py-12 bg-white rounded-lg">
              <HelpCircle className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <p className="text-gray-500">No questions found in this category.</p>
            </div>
          )}
        </div>
      </section>

      {/* Still Have Questions */}
      <section className="py-16 bg-white">
        <div className="container-custom text-center">
          <h2 className="text-2xl font-bold text-secondary mb-4">
            Still Have Questions?
          </h2>
          <p className="text-gray-600 mb-6">
            Our team is ready to help you with any questions about our services.
          </p>
          <div className="flex justify-center gap-4">
            <Button asChild className="bg-brand-green-600 hover:bg-brand-green-700">
              <Link href="/contact">
                Contact Us
                <ArrowRight className="ml-2 w-4 h-4" />
              </Link>
            </Button>
            <Button asChild variant="outline">
              <a href="tel:+919876543210">
                <Phone className="mr-2 w-4 h-4" />
                Call Us
              </a>
            </Button>
            <Button asChild variant="outline">
              <a href="https://wa.me/919876543210" target="_blank" rel="noopener noreferrer">
                <MessageCircle className="mr-2 w-4 h-4" />
                WhatsApp
              </a>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
