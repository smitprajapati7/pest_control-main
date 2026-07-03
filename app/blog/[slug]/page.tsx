"use client";

import { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { supabase } from "@/lib/supabase";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Calendar, User, ChevronRight, ArrowLeft, Share2, Facebook, Twitter, Linkedin } from "lucide-react";
import type { BlogPost } from "@/lib/supabase";

const defaultPosts: Record<string, BlogPost> = {
  "how-to-get-rid-of-termites": {
    id: "1",
    title: "How to Get Rid of Termites in Your Home",
    slug: "how-to-get-rid-of-termites",
    excerpt: "Learn effective methods to eliminate termites and protect your property from costly structural damage.",
    content: `<p>Termites are one of the most destructive pests that can invade your home, causing billions of rupees in property damage each year. In this comprehensive guide, we'll explore everything you need to know about termite control.</p>

    <h2>Signs of Termite Infestation</h2>
    <p>Early detection is crucial for effective termite control. Look for these warning signs:</p>
    <ul>
      <li>Mud tubes on exterior walls or foundation</li>
      <li>Hollow-sounding wood when tapped</li>
      <li>Discarded wings near windows and doors</li>
      <li>Frass (termite droppings) that looks like sawdust</li>
      <li>Blistering or bubbling paint</li>
    </ul>

    <h2>Treatment Methods</h2>
    <p>There are several effective methods for termite control:</p>

    <h3>1. Chemical Barrier Treatment</h3>
    <p>Liquid termiticides create a protective barrier around your home's foundation. This method prevents termites from entering and kills those that attempt to cross the treated zone.</p>

    <h3>2. Bait Systems</h3>
    <p>Bait stations are placed around your property. Worker termites carry the slow-acting bait back to the colony, eventually eliminating the entire population.</p>

    <h3>3. Fumigation</h3>
    <p>For severe infestations, whole-house fumigation may be necessary. This method requires professional execution and temporary evacuation.</p>

    <h2>Prevention Tips</h2>
    <p>Protect your home from future infestations:</p>
    <ul>
      <li>Eliminate moisture problems around your home</li>
      <li>Keep firewood and lumber away from the foundation</li>
      <li>Maintain proper ventilation in crawl spaces</li>
      <li>Schedule annual termite inspections</li>
      <li>Consider pre-emptive treatments for new construction</li>
    </ul>

    <h2>When to Call Professionals</h2>
    <p>DIY termite treatments are rarely effective for established infestations. Professional pest control services have access to stronger chemicals, specialized equipment, and the expertise to eliminate colonies completely. For properties in India, annual inspections and preventive treatments are highly recommended.</p>`,
    featured_image_url: "https://images.pexels.com/photos/6843972/pexels-photo-6843972.jpeg",
    category: "Termite Control",
    meta_title: "How to Get Rid of Termites - Complete Guide | Pest Control India",
    meta_description: "Expert tips to eliminate termites and prevent future infestations. Learn about signs, treatment methods, and prevention strategies.",
    published: true,
    published_at: "2024-01-15",
    created_at: "",
    updated_at: "",
  },
  "best-cockroach-treatment": {
    id: "2",
    title: "Best Cockroach Treatment Methods for Indian Homes",
    slug: "best-cockroach-treatment",
    excerpt: "Discover professional techniques for complete cockroach elimination that are safe and effective.",
    content: `<p>Cockroaches are not just unsightly but also carry diseases and trigger allergies. Getting rid of them requires a strategic approach that targets both the visible insects and their hiding spots.</p>

    <h2>Understanding Cockroach Species in India</h2>
    <p>The most common species in Indian homes are:</p>
    <ul>
      <li>German Cockroach - Small, light brown, most common in kitchens</li>
      <li>American Cockroach - Large, reddish-brown, found in drains</li>
      <li>Oriental Cockroach - Dark brown to black, prefers damp areas</li>
    </ul>

    <h2>Professional Treatment Methods</h2>

    <h3>Gel Treatment</h3>
    <p>Gel baits are highly effective and safe for kitchens. Cockroaches are attracted to the gel, consume it, and die. Other cockroaches that eat the dead one also die, creating a domino effect.</p>

    <h3>Residual Spray Treatment</h3>
    <p>Professional-grade sprays are applied to cracks, crevices, and potential entry points. The residual effect continues to kill cockroaches for weeks after application.</p>

    <h3>Fumigation</h3>
    <p>For severe infestations, fogging or fumigation can quickly reduce cockroach populations. This method reaches deep into hiding spots that sprays cannot.</p>

    <h2>Prevention Tips</h2>
    <ul>
      <li>Keep kitchen surfaces clean and free of food debris</li>
      <li>Store food in airtight containers</li>
      <li>Fix leaky faucets and eliminate water sources</li>
      <li>Seal cracks and crevices around pipes and cabinets</li>
      <li>Take out garbage regularly and use sealed bins</li>
    </ul>

    <h2>Conclusion</h2>
    <p>While DIY methods can help reduce cockroach numbers, professional treatment is recommended for complete elimination. Certified pest control services use safe, government-approved chemicals and provide warranty for their work.</p>`,
    featured_image_url: "https://images.pexels.com/photos/8252682/pexels-photo-8252682.jpeg",
    category: "Cockroach Control",
    meta_title: "Best Cockroach Treatment Methods | Pest Control India",
    meta_description: "Professional cockroach elimination techniques that are safe and effective for Indian homes.",
    published: true,
    published_at: "2024-01-10",
    created_at: "",
    updated_at: "",
  },
};

export default function BlogPostPage() {
  const params = useParams();
  const slug = params?.slug as string;
  const [post, setPost] = useState<BlogPost | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (slug) {
      fetchPost();
    }
  }, [slug]);

  const fetchPost = async () => {
    try {
      const { data, error } = await supabase
        .from("blog_posts")
        .select("*")
        .eq("slug", slug)
        .eq("published", true)
        .single();

      if (error) throw error;
      if (data) {
        setPost(data as BlogPost);
      }
    } catch {
      if (defaultPosts[slug]) {
        setPost(defaultPosts[slug]);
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

  if (!post) {
    return (
      <div className="min-h-screen pt-20 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-secondary mb-4">Article Not Found</h1>
          <Button asChild>
            <Link href="/blog">Back to Blog</Link>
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
            <Link href="/blog" className="text-gray-500 hover:text-brand-green-600">
              Blog
            </Link>
            <ChevronRight className="w-4 h-4 text-gray-400" />
            <span className="text-gray-900 font-medium line-clamp-1">{post.title}</span>
          </nav>
        </div>
      </div>

      {/* Article */}
      <article className="py-12">
        <div className="container-custom max-w-4xl">
          {/* Header */}
          <header className="mb-8">
            <div className="flex items-center gap-3 mb-4">
              <span className="px-3 py-1 bg-brand-green-100 text-brand-green-600 rounded-full text-sm font-medium">
                {post.category}
              </span>
            </div>
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-secondary mb-4 font-heading leading-tight">
              {post.title}
            </h1>
            <div className="flex items-center gap-4 text-gray-500 text-sm">
              <span className="flex items-center gap-1">
                <Calendar className="w-4 h-4" />
                {new Date(post.published_at || "").toLocaleDateString("en-IN", {
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })}
              </span>
              <span className="flex items-center gap-1">
                <User className="w-4 h-4" />
                Pest Control India
              </span>
            </div>
          </header>

          {/* Featured Image */}
          <div className="relative h-64 md:h-96 rounded-2xl overflow-hidden mb-8">
            <Image
              src={post.featured_image_url || "https://images.pexels.com/photos/6843972/pexels-photo-6843972.jpeg"}
              alt={post.title}
              fill
              className="object-cover"
              sizes="800px"
            />
          </div>

          {/* Content */}
          <div
            className="prose prose-lg prose-gray max-w-none prose-headings:font-heading prose-headings:text-secondary prose-h2:text-2xl prose-h2:mt-8 prose-h2:mb-4 prose-h3:text-xl prose-h3:mt-6 prose-h3:mb-3 prose-p:text-gray-600 prose-p:leading-relaxed prose-li:text-gray-600 prose-a:text-brand-green-600"
            dangerouslySetInnerHTML={{ __html: post.content }}
          />

          {/* Share */}
          <div className="mt-12 pt-8 border-t">
            <div className="flex items-center justify-between flex-wrap gap-4">
              <div className="flex items-center gap-2">
                <span className="text-gray-600 font-medium">Share this article:</span>
                <div className="flex gap-2">
                  <a
                    href={`https://www.facebook.com/sharer/sharer.php?u=${typeof window !== "undefined" ? window.location.href : ""}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center text-gray-600 hover:bg-brand-green-600 hover:text-white transition-colors"
                  >
                    <Facebook className="w-5 h-5" />
                  </a>
                  <a
                    href={`https://twitter.com/intent/tweet?url=${typeof window !== "undefined" ? window.location.href : ""}&text=${post.title}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center text-gray-600 hover:bg-brand-green-600 hover:text-white transition-colors"
                  >
                    <Twitter className="w-5 h-5" />
                  </a>
                  <a
                    href={`https://www.linkedin.com/shareArticle?mini=true&url=${typeof window !== "undefined" ? window.location.href : ""}&title=${post.title}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center text-gray-600 hover:bg-brand-green-600 hover:text-white transition-colors"
                  >
                    <Linkedin className="w-5 h-5" />
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Back button */}
          <div className="mt-8">
            <Button asChild variant="outline">
              <Link href="/blog">
                <ArrowLeft className="mr-2 w-4 h-4" />
                Back to Blog
              </Link>
            </Button>
          </div>
        </div>
      </article>

      {/* CTA */}
      <section className="py-16 bg-brand-green-600">
        <div className="container-custom text-center">
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">
            Need Professional Pest Control?
          </h2>
          <p className="text-white/90 mb-6">
            Get a free inspection and let our experts solve your pest problem.
          </p>
          <Button asChild className="bg-white text-brand-green-600 hover:bg-gray-100">
            <Link href="/booking">Book Free Inspection</Link>
          </Button>
        </div>
      </section>
    </div>
  );
}
