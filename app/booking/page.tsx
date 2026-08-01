"use client";

import { useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { supabase } from "@/lib/supabase";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Phone,
  MessageCircle,
  ArrowRight,
  CheckCircle2,
  Calendar,
  Clock,
  Shield,
  Award,
  Users,
} from "lucide-react";

const pestTypes = [
  "Termite",
  "Cockroach",
  "Rodent/Rat",
  "Bed Bug",
  "Mosquito",
  "Ant",
  "Spider",
  "Multiple Pests",
  "Other",
];

const propertyTypes = [
  { value: "1bhk", label: "1 BHK Apartment" },
  { value: "2bhk", label: "2 BHK Apartment" },
  { value: "3bhk", label: "3 BHK Apartment" },
  { value: "4bhk", label: "4 BHK+ Villa/House" },
  { value: "office", label: "Office Space" },
  { value: "restaurant", label: "Restaurant/Hotel" },
  { value: "warehouse", label: "Warehouse/Factory" },
  { value: "other", label: "Other Commercial" },
];

const timeSlots = [
  "8:00 AM - 10:00 AM",
  "10:00 AM - 12:00 PM",
  "12:00 PM - 2:00 PM",
  "2:00 PM - 4:00 PM",
  "4:00 PM - 6:00 PM",
  "6:00 PM - 8:00 PM",
];

export default function BookingPage() {
  const searchParams = useSearchParams();
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    mobile_number: "",
    email: "",
    address: "",
    city: "",
    pest_type: "",
    property_type: "",
    preferred_date: "",
    preferred_time: "",
    message: "",
  });

  useEffect(() => {
    const service = searchParams.get("service");
    const property = searchParams.get("property_type");

    if (service && pestTypes.some((p) => p.toLowerCase().includes(service.toLowerCase()))) {
      setFormData((prev) => ({ ...prev, pest_type: service }));
    }
    if (property && propertyTypes.some((p) => p.value === property)) {
      setFormData((prev) => ({ ...prev, property_type: property }));
    }
  }, [searchParams]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const { error } = await supabase.from("bookings").insert([formData]);

      if (error) throw error;

      setSuccess(true);
      setFormData({
        name: "",
        mobile_number: "",
        email: "",
        address: "",
        city: "",
        pest_type: "",
        property_type: "",
        preferred_date: "",
        preferred_time: "",
        message: "",
      });
    } catch (error) {
      console.error("Error submitting booking:", error);
      alert("There was an error submitting your booking. Please try again or call us directly.");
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
              Booking Received!
            </h2>
            <p className="text-gray-600 mb-6">
              Thank you for booking with us. Our team will contact you within 2 hours to confirm your appointment.
            </p>
            <div className="space-y-3">
              <Button asChild className="w-full bg-brand-green-600 hover:bg-brand-green-700">
                <Link href="/">Back to Home</Link>
              </Button>
              <Button asChild variant="outline" className="w-full">
                <Link href="/services">View Services</Link>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-20 bg-gray-50">
      {/* Hero Section */}
      <section className="py-12 bg-secondary">
        <div className="container-custom">
          <div className="max-w-3xl">
            <span className="text-brand-green-400 font-semibold text-sm uppercase tracking-wider">
              Book Service
            </span>
            <h1 className="text-4xl md:text-5xl font-bold text-white mt-2 mb-4 font-heading">
              Book Free Inspection
            </h1>
            <p className="text-gray-300 text-lg">
              Fill out the form below and our team will contact you within 2 hours
              to confirm your appointment.
            </p>
          </div>
        </div>
      </section>

      <section className="py-12">
        <div className="container-custom">
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Booking Form */}
            <div className="lg:col-span-2">
              <Card className="border-none shadow-xl">
                <CardContent className="p-8">
                  <h2 className="text-2xl font-bold text-secondary mb-6 font-heading">
                    Your Details
                  </h2>
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <Label htmlFor="name">Full Name *</Label>
                        <Input
                          id="name"
                          placeholder="Enter your full name"
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          required
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="mobile">Mobile Number *</Label>
                        <Input
                          id="mobile"
                          type="tel"
                          placeholder="+91 93130 45227"
                          value={formData.mobile_number}
                          onChange={(e) => setFormData({ ...formData, mobile_number: e.target.value })}
                          required
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="email">Email Address</Label>
                      <Input
                        id="email"
                        type="email"
                        placeholder="your.email@example.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="address">Complete Address *</Label>
                      <Textarea
                        id="address"
                        placeholder="Enter your full address with landmark"
                        value={formData.address}
                        onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                        required
                        rows={3}
                      />
                    </div>

                    <div className="grid md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <Label htmlFor="city">City *</Label>
                        <Input
                          id="city"
                          placeholder="Enter your city"
                          value={formData.city}
                          onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                          required
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="pest_type">Pest Type *</Label>
                        <Select
                          value={formData.pest_type}
                          onValueChange={(value) => setFormData({ ...formData, pest_type: value })}
                        >
                          <SelectTrigger>
                            <SelectValue placeholder="Select pest type" />
                          </SelectTrigger>
                          <SelectContent>
                            {pestTypes.map((pest) => (
                              <SelectItem key={pest} value={pest}>
                                {pest}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="property_type">Property Type *</Label>
                      <Select
                        value={formData.property_type}
                        onValueChange={(value) => setFormData({ ...formData, property_type: value })}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Select property type" />
                        </SelectTrigger>
                        <SelectContent>
                          {propertyTypes.map((prop) => (
                            <SelectItem key={prop.value} value={prop.value}>
                              {prop.label}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="grid md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <Label htmlFor="date">Preferred Date</Label>
                        <Input
                          id="date"
                          type="date"
                          value={formData.preferred_date}
                          onChange={(e) => setFormData({ ...formData, preferred_date: e.target.value })}
                          min={new Date().toISOString().split("T")[0]}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="time">Preferred Time</Label>
                        <Select
                          value={formData.preferred_time}
                          onValueChange={(value) => setFormData({ ...formData, preferred_time: value })}
                        >
                          <SelectTrigger>
                            <SelectValue placeholder="Select time slot" />
                          </SelectTrigger>
                          <SelectContent>
                            {timeSlots.map((slot) => (
                              <SelectItem key={slot} value={slot}>
                                {slot}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="message">Additional Information</Label>
                      <Textarea
                        id="message"
                        placeholder="Describe your pest problem or any specific requirements..."
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        rows={3}
                      />
                    </div>

                    <Button
                      type="submit"
                      size="lg"
                      className="w-full bg-brand-green-600 hover:bg-brand-green-700"
                      disabled={loading}
                    >
                      {loading ? (
                        "Submitting..."
                      ) : (
                        <>
                          Book Free Inspection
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
              <Card className="border-none shadow-lg">
                <CardContent className="p-6">
                  <h3 className="text-lg font-bold text-secondary mb-4">
                    Why Book With Us?
                  </h3>
                  <div className="space-y-4">
                    {[
                      { icon: Shield, text: "Free inspection & consultation" },
                      { icon: Calendar, text: "Same day service available" },
                      { icon: Award, text: "Service warranty up to 5 years" },
                      { icon: Users, text: "Certified technicians" },
                    ].map((item, i) => (
                      <div key={i} className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-lg bg-brand-green-100 flex items-center justify-center">
                          <item.icon className="w-5 h-5 text-brand-green-600" />
                        </div>
                        <span className="text-gray-700">{item.text}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card className="border-none shadow-lg bg-secondary text-white">
                <CardContent className="p-6">
                  <h3 className="text-lg font-bold mb-4">Need Immediate Help?</h3>
                  <p className="text-gray-300 text-sm mb-4">
                    Call us directly for emergency pest control services
                  </p>
                  <Button asChild className="w-full mt-3 border-blue-600 text-blue-600 hover:bg-blue-600/10">
                    <a href="tel:+91 93130 45227">
                      <Phone className="mr-2 w-4 h-4" />
                      +91 93130 45227                    
                    </a>
                  </Button>
                  <Button asChild variant="outline" className="w-full mt-3 border-blue-600 text-blue-600 hover:bg-blue-600/10">
                    <a href="https://wa.me/9313045227" target="_blank" rel="noopener noreferrer">
                      <MessageCircle className="mr-2 w-4 h-4" />
                      WhatsApp Chat
                    </a>
                  </Button>
                </CardContent>
              </Card>
              <Card className="border-none shadow-lg bg-brand-green-50">
                <CardContent className="p-6">
                  <h3 className="text-lg font-bold text-secondary mb-4">
                    Our Process
                  </h3>
                  <div className="space-y-4">
                    {[
                      { step: 1, text: "Submit booking request" },
                      { step: 2, text: "Receive callback within 2 hours" },
                      { step: 3, text: "Confirm appointment" },
                      { step: 4, text: "Expert technician visits" },
                    ].map((item) => (
                      <div key={item.step} className="flex items-center gap-3">
                        <div className="w-6 h-6 rounded-full bg-brand-green-600 text-white flex items-center justify-center text-xs font-bold">
                          {item.step}
                        </div>
                        <span className="text-gray-700 text-sm">{item.text}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
