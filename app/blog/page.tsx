"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { supabase } from "@/lib/supabase";
import { Card, CardContent } from "@/components/ui/card";
import { Calendar, User, ArrowRight, ChevronRight } from "lucide-react";
import type { BlogPost } from "@/lib/supabase";

const defaultPosts: BlogPost[] = [
  {
    id: "1",
    title: "How to Get Rid of Termites in Your Home",
    slug: "how-to-get-rid-of-termites",
    excerpt: "Learn effective methods to eliminate termites and protect your property from costly structural damage.",
    content: "Full article content...",
    featured_image_url: "https://images.pexels.com/photos/6843972/pexels-photo-6843972.jpeg",
    category: "Termite Control",
    meta_title: "How to Get Rid of Termites - Complete Guide",
    meta_description: "Expert tips to eliminate termites and prevent future infestations.",
    published: true,
    published_at: "2024-01-15",
    created_at: "",
    updated_at: "",
  },
  {
    id: "2",
    title: "Best Cockroach Treatment Methods for Indian Homes",
    slug: "best-cockroach-treatment",
    excerpt: "Discover professional techniques for complete cockroach elimination that are safe and effective.",
    content: "Full article content...",
    featured_image_url: "https://images.pexels.com/photos/8252682/pexels-photo-8252682.jpeg",
    category: "Cockroach Control",
    meta_title: "Best Cockroach Treatment Methods",
    meta_description: "Professional cockroach elimination techniques.",
    published: true,
    published_at: "2024-01-10",
    created_at: "",
    updated_at: "",
  },
  {
    id: "3",
    title: "Monsoon Pest Prevention Guide",
    slug: "monsoon-pest-prevention",
    excerpt: "Essential tips to keep your home pest-free during the rainy season when pest activity increases.",
    content: "Full article content...",
    featured_image_url: "https://images.pexels.com/photos/1755944/pexels-photo-1755944.jpeg",
    category: "Pest Prevention",
    meta_title: "Monsoon Pest Prevention Guide",
    meta_description: "Keep your home pest-free during monsoon.",
    published: true,
    published_at: "2024-06-01",
    created_at: "",
    updated_at: "",
  },
  {
    id: "4",
    title: "Signs of Bed Bug Infestation and How to Treat It",
    slug: "bed-bug-signs-and-treatment",
    excerpt: "Learn to identify bed bug infestations early and the most effective treatment options available.",
    content: "Full article content...",
    featured_image_url: "https://images.pexels.com/photos/271624/pexels-photo-271624.jpeg",
    category: "Bed Bugs",
    meta_title: "Bed Bug Signs and Treatment",
    meta_description: "Identify and treat bed bug infestations.",
    published: true,
    published_at: "2024-02-20",
    created_at: "",
    updated_at: "",
  },
  {
    id: "5",
    title: "Keep Your Kitchen Cockroach-Free: Expert Tips",
    slug: "kitchen-cockroach-prevention",
    excerpt: "Simple yet effective strategies to maintain a hygienic, pest-free kitchen environment.",
    content: "Full article content...",
    featured_image_url: "https://images.pexels.com/photos/8252682/pexels-photo-8252682.jpeg",
    category: "Cockroach Control",
    meta_title: "Kitchen Cockroach Prevention Tips",
    meta_description: "Keep your kitchen free from cockroaches.",
    published: true,
    published_at: "2024-03-05",
    created_at: "",
    updated_at: "",
  },
  {
    id: "6",
    title: "Understanding Rodent Behavior for Better Control",
    slug: "rodent-behavior-control",
    excerpt: "Insight into how rats and mice behave to implement more effective control strategies.",
    content: "Full article content...",
    featured_image_url: "https://images.pexels.com/photos/38271/ipad-tablet-technology-computer.jpg",
    category: "Rodent Control",
    meta_title: "Rodent Behavior and Control",
    meta_description: "Understand rodent behavior for effective control.",
    published: true,
    published_at: "2024-02-28",
    created_at: "",
    updated_at: "",
  },
];

const categories = ["All", "Termite Control", "Cockroach Control", "Bed Bugs", "Rodent Control", "Pest Prevention"];

export default function BlogPage() {
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState("All");

  useEffect(() => {
    fetchPosts();
  }, []);

  const fetchPosts = async () => {
    try {
      const { data, error } = await supabase
        .from("blog_posts")
        .select("*")
        .eq("published", true)
        .order("published_at", { ascending: false });

      if (error) throw error;
      if (data && data.length > 0) {
        setPosts(data as BlogPost[]);
      }
    } catch {
      // Use default data
    } finally {
      setLoading(false);
    }
  };

  const displayPosts = posts.length > 0 ? posts : defaultPosts;
  const filteredPosts =
    activeCategory === "All"
      ? displayPosts
      : displayPosts.filter((post) => post.category === activeCategory);

  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="py-16 bg-secondary">
        <div className="container-custom">
          <span className="text-brand-green-400 font-semibold text-sm uppercase tracking-wider">
            Blog
          </span>
          <h1 className="text-4xl md:text-5xl font-bold text-white mt-2 mb-4 font-heading">
            Pest Control Tips &amp; Guides
          </h1>
          <p className="text-gray-300 text-lg max-w-2xl">
            Expert articles on pest prevention, treatment methods, and maintaining
            a pest-free home or business.
          </p>
        </div>
      </section>

      {/* Blog Section */}
      <section className="py-20 bg-gray-50">
        <div className="container-custom">
          {/* Category Filter */}
          <div className="flex flex-wrap gap-3 mb-10">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-5 py-2.5 rounded-full font-medium text-sm transition-colors ${
                  activeCategory === cat
                    ? "bg-brand-green-600 text-white"
                    : "bg-white text-gray-600 hover:bg-gray-100"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Featured Post */}
          {filteredPosts.length > 0 && (
            <Link href={`/blog/${filteredPosts[0].slug}`} className="block mb-10">
              <Card className="overflow-hidden border-none shadow-lg hover:shadow-xl transition-shadow">
                <div className="grid md:grid-cols-2">
                  <div className="relative h-64 md:h-auto">
                    <Image
                      src={filteredPosts[0].featured_image_url || "https://images.pexels.com/photos/6843972/pexels-photo-6843972.jpeg"}
                      alt={filteredPosts[0].title}
                      fill
                      className="object-cover"
                      sizes="50vw"
                    />
                  </div>
                  <CardContent className="p-8 flex flex-col justify-center">
                    <div className="flex items-center gap-3 mb-4">
                      <span className="px-3 py-1 bg-brand-green-100 text-brand-green-600 rounded-full text-xs font-medium">
                        {filteredPosts[0].category}
                      </span>
                      <span className="text-gray-500 text-sm flex items-center gap-1">
                        <Calendar className="w-4 h-4" />
                        {new Date(filteredPosts[0].published_at || "").toLocaleDateString("en-IN", {
                          year: "numeric",
                          month: "short",
                          day: "numeric",
                        })}
                      </span>
                    </div>
                    <h2 className="text-2xl md:text-3xl font-bold text-secondary mb-4 font-heading">
                      {filteredPosts[0].title}
                    </h2>
                    <p className="text-gray-600 mb-4">{filteredPosts[0].excerpt}</p>
                    <div className="flex items-center text-brand-green-600 font-medium">
                      Read Article
                      <ChevronRight className="w-5 h-5 ml-1" />
                    </div>
                  </CardContent>
                </div>
              </Card>
            </Link>
          )}

          {/* Posts Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredPosts.slice(1).map((post) => (
              <Link key={post.id} href={`/blog/${post.slug}`}>
                <Card className="h-full overflow-hidden border-none shadow-md hover:shadow-lg transition-shadow">
                  <div className="relative h-48">
                    <Image
                      src={post.featured_image_url || "https://images.pexels.com/photos/6843972/pexels-photo-6843972.jpeg"}
                      alt={post.title}
                      fill
                      className="object-cover"
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    />
                    <div className="absolute top-4 left-4">
                      <span className="px-3 py-1 bg-white/90 rounded-full text-xs font-medium text-secondary">
                        {post.category}
                      </span>
                    </div>
                  </div>
                  <CardContent className="p-6">
                    <div className="flex items-center gap-3 text-sm text-gray-500 mb-3">
                      <span className="flex items-center gap-1">
                        <Calendar className="w-4 h-4" />
                        {new Date(post.published_at || "").toLocaleDateString("en-IN", {
                          year: "numeric",
                          month: "short",
                          day: "numeric",
                        })}
                      </span>
                    </div>
                    <h3 className="text-lg font-bold text-secondary mb-2 line-clamp-2">
                      {post.title}
                    </h3>
                    <p className="text-gray-600 text-sm line-clamp-2">{post.excerpt}</p>
                    <div className="mt-4 flex items-center text-brand-green-600 font-medium text-sm">
                      Read More
                      <ArrowRight className="w-4 h-4 ml-1" />
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>

          {filteredPosts.length === 0 && (
            <div className="text-center py-12">
              <p className="text-gray-500">No articles found in this category.</p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
