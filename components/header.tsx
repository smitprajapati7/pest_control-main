"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X, Phone, Shield, Home, Info, Briefcase, DollarSign, Image, FileText, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";

const navigation = [
  { name: "Home", href: "/", icon: Home },
  { name: "Services", href: "/services", icon: Briefcase },
  { name: "About", href: "/about", icon: Info },
  { name: "Pricing", href: "/pricing", icon: DollarSign },
  { name: "Gallery", href: "/gallery", icon: Image },
  { name: "Blog", href: "/blog", icon: FileText },
  { name: "Contact", href: "/contact", icon: Mail },
];

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? "bg-white/95 backdrop-blur-md shadow-lg"
            : "bg-transparent"
        }`}
      >
        <nav className="container-custom">
          <div className="flex items-center justify-between h-16 md:h-20">
            <Link href="/" className="flex items-center gap-2">
              <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-brand-green-600">
                <Shield className="w-6 h-6 text-white" />
              </div>
              <div className="flex flex-col">
                <span className="text-lg md:text-xl font-bold text-secondary font-heading">
                  Pest Control
                </span>
                <span className="text-xs text-muted-foreground hidden sm:block">
                  Safe, Fast & Guaranteed
                </span>
              </div>
            </Link>

            <div className="hidden lg:flex items-center gap-8">
              {navigation.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className={`text-sm font-medium transition-colors hover:text-primary ${
                    isScrolled ? "text-secondary" : "text-white"
                  }`}
                >
                  {item.name}
                </Link>
              ))}
            </div>

            <div className="hidden md:flex items-center gap-3">
              <a
                href="tel:+919876543210"
                className="flex items-center gap-2 text-sm font-medium text-secondary"
              >
                <Phone className="w-4 h-4" />
                <span>+91 XXXXXXXXXX</span>
              </a>
              <Button asChild className="btn-primary bg-brand-green-600 hover:bg-brand-green-700">
                <Link href="/booking">Book Now</Link>
              </Button>
            </div>

            <button
              className="lg:hidden p-2"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? (
                <X className={`w-6 h-6 ${isScrolled ? "text-secondary" : "text-white"}`} />
              ) : (
                <Menu className={`w-6 h-6 ${isScrolled ? "text-secondary" : "text-white"}`} />
              )}
            </button>
          </div>
        </nav>
      </header>

      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-40 lg:hidden">
          <div
            className="fixed inset-0 bg-black/50"
            onClick={() => setIsMobileMenuOpen(false)}
          />
          <div className="fixed top-0 right-0 bottom-0 w-80 max-w-full bg-white shadow-xl">
            <div className="flex items-center justify-between p-4 border-b">
              <span className="text-lg font-bold text-secondary">Menu</span>
              <button
                onClick={() => setIsMobileMenuOpen(false)}
                className="p-2"
              >
                <X className="w-6 h-6" />
              </button>
            </div>
            <div className="p-4 space-y-2">
              {navigation.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className="flex items-center gap-3 px-4 py-3 rounded-lg text-secondary hover:bg-muted transition-colors"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  <item.icon className="w-5 h-5" />
                  <span className="font-medium">{item.name}</span>
                </Link>
              ))}
              <div className="pt-4 border-t">
                <Button asChild className="w-full btn-primary">
                  <Link href="/booking" onClick={() => setIsMobileMenuOpen(false)}>
                    Book Free Inspection
                  </Link>
                </Button>
                <a
                  href="tel:+919876543210"
                  className="flex items-center justify-center gap-2 mt-3 text-sm font-medium text-secondary"
                >
                  <Phone className="w-4 h-4" />
                  <span>+91 XXXXXXXXXX</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
