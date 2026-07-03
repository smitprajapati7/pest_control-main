"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { supabase } from "@/lib/supabase";
import { Card, CardContent } from "@/components/ui/card";
import { Camera, X } from "lucide-react";
import type { GalleryItem } from "@/lib/supabase";

const categories = [
  { id: "all", label: "All" },
  { id: "before_treatment", label: "Before Treatment" },
  { id: "after_treatment", label: "After Treatment" },
  { id: "team_at_work", label: "Team at Work" },
  { id: "equipment", label: "Equipment" },
  { id: "customer_sites", label: "Customer Sites" },
];

const defaultGalleryItems: GalleryItem[] = [
  {
    id: "1",
    title: "Termite Treatment Before",
    category: "before_treatment",
    image_url: "https://images.pexels.com/photos/6843972/pexels-photo-6843972.jpeg",
    description: "Termite infestation in wooden furniture",
    service_id: null,
    created_at: "",
  },
  {
    id: "2",
    title: "Termite Treatment After",
    category: "after_treatment",
    image_url: "https://images.pexels.com/photos/6843972/pexels-photo-6843972.jpeg",
    description: "Successful termite elimination",
    service_id: null,
    created_at: "",
  },
  {
    id: "3",
    title: "Cockroach Gel Treatment",
    category: "team_at_work",
    image_url: "https://images.pexels.com/photos/8252682/pexels-photo-8252682.jpeg",
    description: "Our technician applying gel treatment",
    service_id: null,
    created_at: "",
  },
  {
    id: "4",
    title: "Fogging Machine",
    category: "equipment",
    image_url: "https://images.pexels.com/photos/1755944/pexels-photo-1755944.jpeg",
    description: "Professional fogging equipment",
    service_id: null,
    created_at: "",
  },
  {
    id: "5",
    title: "Office Complex",
    category: "customer_sites",
    image_url: "https://images.pexels.com/photos/1486208/pexels-photo-1486208.jpeg",
    description: "Commercial pest control at IT park",
    service_id: null,
    created_at: "",
  },
  {
    id: "6",
    title: "Residential Treatment",
    category: "team_at_work",
    image_url: "https://images.pexels.com/photos/1643383/pexels-photo-1643383.jpeg",
    description: "Home pest control service in progress",
    service_id: null,
    created_at: "",
  },
];

export default function GalleryPage() {
  const [galleryItems, setGalleryItems] = useState<GalleryItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState("all");
  const [lightboxItem, setLightboxItem] = useState<GalleryItem | null>(null);

  useEffect(() => {
    fetchGallery();
  }, []);

  const fetchGallery = async () => {
    try {
      const { data, error } = await supabase.from("gallery_items").select("*").order("created_at", { ascending: false });

      if (error) throw error;
      if (data && data.length > 0) {
        setGalleryItems(data as GalleryItem[]);
      }
    } catch {
      // Use default data
    } finally {
      setLoading(false);
    }
  };

  const displayItems = galleryItems.length > 0 ? galleryItems : defaultGalleryItems;
  const filteredItems =
    activeCategory === "all"
      ? displayItems
      : displayItems.filter((item) => item.category === activeCategory);

  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="py-16 bg-secondary">
        <div className="container-custom text-center">
          <span className="text-brand-green-400 font-semibold text-sm uppercase tracking-wider">
            Gallery
          </span>
          <h1 className="text-4xl md:text-5xl font-bold text-white mt-2 mb-4 font-heading">
            Our Work Portfolio
          </h1>
          <p className="text-gray-300 text-lg max-w-2xl mx-auto">
            See the quality of our work through before and after treatment photos,
            our team in action, and satisfied customer sites.
          </p>
        </div>
      </section>

      {/* Gallery Section */}
      <section className="py-20 bg-gray-50">
        <div className="container-custom">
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

          {/* Gallery Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredItems.map((item) => (
              <Card
                key={item.id}
                className="border-none shadow-lg overflow-hidden cursor-pointer group"
                onClick={() => setLightboxItem(item)}
              >
                <div className="relative h-64">
                  <Image
                    src={item.image_url}
                    alt={item.title}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                  <div className="absolute bottom-4 left-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
                    <p className="text-white font-semibold">{item.title}</p>
                    <p className="text-white/80 text-sm line-clamp-1">{item.description}</p>
                  </div>
                  <div className="absolute top-4 right-4 bg-white/90 p-2 rounded-full">
                    <Camera className="w-4 h-4 text-gray-700" />
                  </div>
                </div>
                <CardContent className="p-4">
                  <h3 className="font-semibold text-secondary text-sm">{item.title}</h3>
                  <p className="text-xs text-gray-500 capitalize">
                    {item.category.replace("_", " ")}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>

          {filteredItems.length === 0 && (
            <div className="text-center py-12">
              <Camera className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <p className="text-gray-500">No images found in this category.</p>
            </div>
          )}
        </div>
      </section>

      {/* Lightbox */}
      {lightboxItem && (
        <div
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
          onClick={() => setLightboxItem(null)}
        >
          <button
            className="absolute top-4 right-4 text-white p-2 hover:bg-white/10 rounded-full"
            onClick={() => setLightboxItem(null)}
          >
            <X className="w-8 h-8" />
          </button>
          <div
            className="relative max-w-4xl w-full"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative h-[70vh]">
              <Image
                src={lightboxItem.image_url}
                alt={lightboxItem.title}
                fill
                className="object-contain"
                sizes="90vw"
              />
            </div>
            <div className="mt-4 text-center text-white">
              <h3 className="text-xl font-semibold">{lightboxItem.title}</h3>
              <p className="text-gray-400">{lightboxItem.description}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
