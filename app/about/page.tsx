"use client";

import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Shield,
  Target,
  Eye,
  Users,
  Award,
  BadgeCheck,
  CheckCircle2,
  ArrowRight,
  Calendar,
  MapPin,
  Phone,
} from "lucide-react";

const teamMembers = [
  {
    name: "Rajesh Mehta",
    role: "Founder & CEO",
    image: "https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg",
    description: "20+ years in pest control industry. Certified entomologist.",
  },
  {
    name: "Dr. Priya Verma",
    role: "Chief Entomologist",
    image: "https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg",
    description: "PhD in Entomology. Expert in termite behavior and control.",
  },
  {
    name: "Amit Singh",
    role: "Operations Head",
    image: "https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg",
    description: "15+ years managing large-scale commercial projects.",
  },
  {
    name: "Sneha Kapoor",
    role: "Quality Control Manager",
    image: "https://images.pexels.com/photos/733872/pexels-photo-733872.jpeg",
    description: "Ensures service quality and customer satisfaction.",
  },
];

const certifications = [
  {
    title: "Government Licensed",
    description: "Licensed pest control operator by State Government",
  },
  {
    title: "ISO 9001:2015",
    description: "Quality Management System Certified",
  },
  {
    title: "Central Insecticides Board",
    description: "Approved chemicals and methods",
  },
  {
    title: "National Pest Management Association",
    description: "Active member since 2012",
  },
];

const whyChooseUs = [
  {
    icon: Shield,
    title: "Government Approved",
    description: "We use only government-approved chemicals that are safe for your family and pets.",
  },
  {
    icon: Users,
    title: "Expert Team",
    description: "Our team includes certified entomologists with decades of combined experience.",
  },
  {
    icon: Award,
    title: "15,000+ Happy Customers",
    description: "Over a decade of excellence with thousands of satisfied customers across India.",
  },
  {
    icon: BadgeCheck,
    title: "Service Warranty",
    description: "Up to 5 years warranty on select treatments. We stand behind our work.",
  },
];

export default function AboutPage() {
  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="relative py-20 bg-secondary">
        <div className="absolute inset-0">
          <Image
            src="https://images.pexels.com/photos/3184287/pexels-photo-3184287.jpeg"
            alt="About us"
            fill
            className="object-cover opacity-20"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-secondary via-secondary/95 to-secondary/90" />
        </div>
        <div className="relative container-custom">
          <div className="max-w-3xl">
            <span className="text-brand-green-400 font-semibold text-sm uppercase tracking-wider">
              About Us
            </span>
            <h1 className="text-4xl md:text-5xl font-bold text-white mt-2 mb-4 font-heading">
              India&apos;s Most Trusted Pest Control Company
            </h1>
            <p className="text-gray-300 text-lg">
              For over a decade, we have been protecting Indian homes and businesses
              from pest infestations with safe, effective, and guaranteed solutions.
            </p>
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-20 bg-white">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="text-brand-green-600 font-semibold text-sm uppercase tracking-wider">
                Our Story
              </span>
              <h2 className="text-3xl md:text-4xl font-bold text-secondary mt-2 mb-6 font-heading">
                From Humble Beginnings to Industry Leader
              </h2>
              <div className="space-y-4 text-gray-600">
                <p>
                  Founded in 2012, Pest Control India started as a small team with a big vision:
                  to provide professional, safe, and effective pest control services to Indian
                  families and businesses.
                </p>
                <p>
                  Our founder, Rajesh Mehta, saw firsthand the damage termites and pests could
                  cause to homes. With a background in entomology and a passion for helping people,
                  he set out to build a company that would set new standards for the industry.
                </p>
                <p>
                  Today, we are proud to serve over 15,000 customers across 45 cities in India.
                  Our commitment to quality, safety, and customer satisfaction has made us one
                  of the most trusted names in pest control.
                </p>
              </div>
              <div className="mt-8 flex items-center gap-6">
                <div>
                  <div className="text-4xl font-bold text-brand-green-600">12+</div>
                  <div className="text-sm text-gray-500">Years Experience</div>
                </div>
                <div>
                  <div className="text-4xl font-bold text-brand-green-600">45+</div>
                  <div className="text-sm text-gray-500">Cities Served</div>
                </div>
                <div>
                  <div className="text-4xl font-bold text-brand-green-600">200+</div>
                  <div className="text-sm text-gray-500">Expert Technicians</div>
                </div>
              </div>
            </div>
            <div className="relative h-[400px] lg:h-[500px] rounded-2xl overflow-hidden">
              <Image
                src="https://images.pexels.com/photos/3184287/pexels-photo-3184287.jpeg"
                alt="Our team at work"
                fill
                className="object-cover"
                sizes="50vw"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-muted/50">
        <div className="container-custom">
          <div className="grid md:grid-cols-2 gap-8">
            <Card className="border-none shadow-lg">
              <CardContent className="p-8">
                <div className="w-14 h-14 rounded-lg bg-brand-green-100 flex items-center justify-center mb-6">
                  <Target className="w-7 h-7 text-brand-green-600" />
                </div>
                <h3 className="text-2xl font-bold text-secondary mb-4 font-heading">
                  Our Mission
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  To provide safe, effective, and affordable pest control solutions that protect
                  Indian homes and businesses. We are committed to using eco-friendly methods that
                  safeguard your family&apos;s health while eliminating pest problems completely.
                  Our goal is to exceed customer expectations through professionalism, expertise,
                  and guaranteed results.
                </p>
              </CardContent>
            </Card>

            <Card className="border-none shadow-lg">
              <CardContent className="p-8">
                <div className="w-14 h-14 rounded-lg bg-brand-green-100 flex items-center justify-center mb-6">
                  <Eye className="w-7 h-7 text-brand-green-600" />
                </div>
                <h3 className="text-2xl font-bold text-secondary mb-4 font-heading">
                  Our Vision
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  To be India&apos;s most trusted pest control company, known for innovation,
                  integrity, and environmental responsibility. We envision a future where every
                  home and business in India has access to professional pest management that
                  prioritizes health and sustainability. We aim to set industry benchmarks
                  for quality and customer satisfaction.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-white">
        <div className="container-custom">
          <div className="text-center mb-12">
            <span className="text-brand-green-600 font-semibold text-sm uppercase tracking-wider">
              Why Choose Us
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-secondary mt-2 mb-4 font-heading">
              What Makes Us Different
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {whyChooseUs.map((item, index) => (
              <div
                key={index}
                className="p-6 bg-gray-50 rounded-xl text-center hover:shadow-lg transition-shadow"
              >
                <div className="w-14 h-14 rounded-lg bg-brand-green-100 flex items-center justify-center mx-auto mb-4">
                  <item.icon className="w-7 h-7 text-brand-green-600" />
                </div>
                <h3 className="text-lg font-bold text-secondary mb-2">{item.title}</h3>
                <p className="text-gray-600 text-sm">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 bg-muted/50">
        <div className="container-custom">
          <div className="text-center mb-12">
            <span className="text-brand-green-600 font-semibold text-sm uppercase tracking-wider">
              Our Team
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-secondary mt-2 mb-4 font-heading">
              Meet Our Experts
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Our team of certified professionals brings decades of combined experience
              in pest management and customer service.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {teamMembers.map((member, index) => (
              <Card key={index} className="border-none shadow-md overflow-hidden">
                <div className="relative h-64">
                  <Image
                    src={member.image}
                    alt={member.name}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                  />
                </div>
                <CardContent className="p-6">
                  <h3 className="text-lg font-bold text-secondary">{member.name}</h3>
                  <p className="text-brand-green-600 text-sm font-medium mb-2">{member.role}</p>
                  <p className="text-gray-600 text-sm">{member.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Certifications */}
      <section className="py-20 bg-secondary">
        <div className="container-custom">
          <div className="text-center mb-12">
            <span className="text-brand-green-400 font-semibold text-sm uppercase tracking-wider">
              Certifications
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-white mt-2 mb-4 font-heading">
              Licensed & Certified
            </h2>
            <p className="text-gray-300 max-w-2xl mx-auto">
              We maintain all required licenses and certifications to ensure
              safe and professional pest control services.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {certifications.map((cert, index) => (
              <div
                key={index}
                className="p-6 bg-white/10 rounded-xl backdrop-blur-sm"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-lg bg-brand-green-600/20 flex items-center justify-center">
                    <BadgeCheck className="w-5 h-5 text-brand-green-400" />
                  </div>
                  <h3 className="text-lg font-semibold text-white">{cert.title}</h3>
                </div>
                <p className="text-gray-300 text-sm">{cert.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20 bg-white">
        <div className="container-custom">
          <div className="text-center mb-12">
            <span className="text-brand-green-600 font-semibold text-sm uppercase tracking-wider">
              Our Journey
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-secondary mt-2 mb-4 font-heading">
              Milestones Along the Way
            </h2>
          </div>

          <div className="relative">
            <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-0.5 bg-gray-200 hidden md:block" />
            <div className="space-y-12">
              {[
                { year: "2012", title: "Company Founded", desc: "Started operations in Gurgaon with a team of 5" },
                { year: "2015", title: "Expanded to 10 Cities", desc: "Opened branches across North India" },
                { year: "2018", title: "ISO Certification", desc: "Achieved ISO 9001:2015 certification" },
                { year: "2020", title: "National Presence", desc: "Expanded to 45 cities across India" },
                { year: "2023", title: "15,000+ Customers", desc: "Reached milestone of serving 15,000 happy customers" },
              ].map((milestone, index) => (
                <div key={index} className="relative flex items-center gap-8">
                  <div className={`flex-1 ${index % 2 === 0 ? "text-right" : "text-left order-2"} hidden md:block`}>
                    {index % 2 === 0 && (
                      <div>
                        <div className="text-2xl font-bold text-brand-green-600">{milestone.year}</div>
                        <div className="text-lg font-semibold text-secondary">{milestone.title}</div>
                        <p className="text-gray-600 text-sm">{milestone.desc}</p>
                      </div>
                    )}
                  </div>
                  <div className="absolute left-1/2 transform -translate-x-1/2 w-4 h-4 rounded-full bg-brand-green-600 border-4 border-white shadow hidden md:block" />
                  <div className={`flex-1 ${index % 2 === 0 ? "order-3" : "text-left"} hidden md:block`}>
                    {index % 2 !== 0 && (
                      <div>
                        <div className="text-2xl font-bold text-brand-green-600">{milestone.year}</div>
                        <div className="text-lg font-semibold text-secondary">{milestone.title}</div>
                        <p className="text-gray-600 text-sm">{milestone.desc}</p>
                      </div>
                    )}
                  </div>
                  <div className="md:hidden w-full">
                    <div className="text-2xl font-bold text-brand-green-600">{milestone.year}</div>
                    <div className="text-lg font-semibold text-secondary">{milestone.title}</div>
                    <p className="text-gray-600 text-sm">{milestone.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-brand-green-600 to-brand-green-700">
        <div className="container-custom">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="text-white">
              <h2 className="text-3xl font-bold mb-2 font-heading">Ready to Experience the Difference?</h2>
              <p className="text-white/90">
                Join thousands of satisfied customers who trust us with their pest control needs.
              </p>
            </div>
            <div className="flex flex-wrap gap-4">
              <Button asChild size="lg" className="bg-white text-brand-green-600 hover:bg-gray-100">
                <Link href="/booking">
                  Book Free Inspection
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="border-white text-white hover:bg-white/10">
                <a href="tel:+919876543210">
                  <Phone className="mr-2 w-5 h-5" />
                  Call Us
                </a>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
