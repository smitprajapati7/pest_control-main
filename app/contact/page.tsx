"use client";

import { useState } from "react";
import { supabase } from "@/lib/supabase";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  MessageCircle,
  CheckCircle2,
  ArrowRight,
} from "lucide-react";

const contactInfo = [
  {
    icon: MapPin,
    title: "Visit Us",
    content: "123, Industrial Area, Sector 18, Gurgaon, Haryana - 122015",
    action: null,
  },
  {
    icon: Phone,
    title: "Call Us",
    content: "+91 XXXXXXXXXX",
    action: "tel:+91XXXXXXXXXX",
  },
  {
    icon: Mail,
    title: "Email Us",
    content: "info@pestcontrolindia.com",
    action: "mailto:info@pestcontrolindia.com",
  },
  {
    icon: Clock,
    title: "Working Hours",
    content: "Mon-Sat: 8AM-8PM, Sun: 9AM-5PM",
    action: null,
  },
];

export default function ContactPage() {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const { error } = await supabase.from("contact_inquiries").insert([formData]);

      if (error) throw error;

      setSuccess(true);
      setFormData({
        name: "",
        email: "",
        phone: "",
        subject: "",
        message: "",
      });
    } catch (error) {
      console.error("Error submitting inquiry:", error);
      alert("There was an error. Please try again or call us directly.");
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <div className="min-h-screen pt-20 flex items-center justify-center bg-gray-50">
        <Card className="max-w-md mx-auto border-none shadow-xl">
          <CardContent className="p-8 text-center">
            <div className="w-16 h-16 rounded-full bg-brand-green-100 flex items-center justify-center mx-auto mb-6">
              <CheckCircle2 className="w-8 h-8 text-brand-green-600" />
            </div>
            <h2 className="text-2xl font-bold text-secondary mb-2 font-heading">
              Message Sent!
            </h2>
            <p className="text-gray-600 mb-6">
              Thank you for contacting us. Our team will respond within 24 hours.
            </p>
            <Button asChild className="w-full bg-brand-green-600 hover:bg-brand-green-700">
              <a href="/">Back to Home</a>
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="py-16 bg-secondary">
        <div className="container-custom">
          <div className="max-w-3xl">
            <span className="text-brand-green-400 font-semibold text-sm uppercase tracking-wider">
              Contact Us
            </span>
            <h1 className="text-4xl md:text-5xl font-bold text-white mt-2 mb-4 font-heading">
              Get in Touch
            </h1>
            <p className="text-gray-300 text-lg">
              Have questions or need pest control service? We&apos;re here to help 24/7.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20 bg-gray-50">
        <div className="container-custom">
          <div className="grid lg:grid-cols-3 gap-12">
            {/* Contact Form */}
            <div className="lg:col-span-2">
              <Card className="border-none shadow-xl">
                <CardContent className="p-8">
                  <h2 className="text-2xl font-bold text-secondary mb-6 font-heading">
                    Send Us a Message
                  </h2>
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <Label htmlFor="name">Full Name *</Label>
                        <Input
                          id="name"
                          placeholder="Enter your name"
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          required
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="phone">Phone Number</Label>
                        <Input
                          id="phone"
                          type="tel"
                          placeholder="+91 XXXXXXXXXX"
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="email">Email Address *</Label>
                      <Input
                        id="email"
                        type="email"
                        placeholder="your.email@example.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        required
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="subject">Subject *</Label>
                      <Input
                        id="subject"
                        placeholder="What is this regarding?"
                        value={formData.subject}
                        onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                        required
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="message">Message *</Label>
                      <Textarea
                        id="message"
                        placeholder="How can we help you?"
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        required
                        rows={5}
                      />
                    </div>

                    <Button
                      type="submit"
                      size="lg"
                      className="w-full bg-brand-green-600 hover:bg-brand-green-700"
                      disabled={loading}
                    >
                      {loading ? (
                        "Sending..."
                      ) : (
                        <>
                          Send Message
                          <ArrowRight className="ml-2 w-5 h-5" />
                        </>
                      )}
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Contact Info */}
              <Card className="border-none shadow-lg">
                <CardContent className="p-6">
                  <h3 className="text-lg font-bold text-secondary mb-6">
                    Contact Information
                  </h3>
                  <div className="space-y-6">
                    {contactInfo.map((info, i) => (
                      <div key={i} className="flex items-start gap-4">
                        <div className="w-10 h-10 rounded-lg bg-brand-green-100 flex items-center justify-center flex-shrink-0">
                          <info.icon className="w-5 h-5 text-brand-green-600" />
                        </div>
                        <div>
                          <div className="font-medium text-secondary">{info.title}</div>
                          {info.action ? (
                            <a
                              href={info.action}
                              className="text-gray-600 hover:text-brand-green-600 transition-colors"
                            >
                              {info.content}
                            </a>
                          ) : (
                            <div className="text-gray-600">{info.content}</div>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Quick Contact */}
              <Card className="border-none shadow-lg bg-secondary text-white">
                <CardContent className="p-6">
                  <h3 className="text-lg font-bold mb-4">Quick Contact</h3>
                  <p className="text-gray-300 text-sm mb-4">
                    For immediate assistance, reach us directly:
                  </p>
                  <div className="space-y-3">
                    <Button asChild className="w-full bg-brand-green-600 hover:bg-brand-green-700">
                      <a href="tel:+919876543210">
                        <Phone className="mr-2 w-4 h-4" />
                        +91 XXXXXXXXXX                      </a>
                    </Button>
                    <Button asChild variant="outline" className="w-full border-white text-white hover:bg-white/10">
                      <a href="https://wa.me/919876543210" target="_blank" rel="noopener noreferrer">
                        <MessageCircle className="mr-2 w-4 h-4" />
                        WhatsApp Chat
                      </a>
                    </Button>
                  </div>
                </CardContent>
              </Card>

              {/* Emergency */}
              <Card className="border-none shadow-lg bg-red-50 border-l-4 border-l-red-500">
                <CardContent className="p-6">
                  <h3 className="text-lg font-bold text-red-700 mb-2">
                    24/7 Emergency Service
                  </h3>
                  <p className="text-red-600 text-sm mb-4">
                    Facing a severe pest emergency? Call our hotline anytime.
                  </p>
                  <Button asChild className="bg-red-600 hover:bg-red-700">
                    <a href="tel:+919876543210">Emergency Hotline</a>
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="py-12 bg-white">
        <div className="container-custom">
          <h2 className="text-2xl font-bold text-secondary mb-6 font-heading text-center">
            Our Location
          </h2>
          <div className="rounded-xl overflow-hidden shadow-lg h-[400px] bg-gray-200">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3507.0046364944!2d77.0336!3d28.4595!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjjCsDI3JzM0LjIiTiA3N8KwMDInMDEuMCJF!5e0!3m2!1sen!2sin!4v1620000000000!5m2!1sen!2sin"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Pest Control India Location"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
