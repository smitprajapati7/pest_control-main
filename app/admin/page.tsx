"use client";

import { useState, useEffect } from "react";
import { supabase } from "@/lib/supabase";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Users,
  Calendar,
  Briefcase,
  FileText,
  LayoutDashboard,
  Phone,
  Mail,
  MapPin,
  Clock,
  CheckCircle2,
  AlertCircle,
  MessageCircle,
  Trash2,
  Eye,
} from "lucide-react";
import type { Booking, ContactInquiry, Service, BlogPost, Testimonial } from "@/lib/supabase";

type TabType = "dashboard" | "bookings" | "contacts" | "services" | "blogs" | "testimonials";

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState<TabType>("dashboard");
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loading, setLoading] = useState(true);
  const [loginData, setLoginData] = useState({ email: "", password: "" });
  const [loginError, setLoginError] = useState("");

  // Data states
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [contacts, setContacts] = useState<ContactInquiry[]>([]);
  const [services, setServices] = useState<Service[]>([]);
  const [blogs, setBlogs] = useState<BlogPost[]>([]);
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);

  // Stats
  const [stats, setStats] = useState({
    totalBookings: 0,
    pendingBookings: 0,
    totalContacts: 0,
    unreadContacts: 0,
  });

  useEffect(() => {
    const authenticated = sessionStorage.getItem("admin_auth");
    if (authenticated === "true") {
      setIsAuthenticated(true);
      fetchAllData();
    }
    setLoading(false);
  }, []);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (loginData.email === "admin@pestcontrol.com" && loginData.password === "admin123") {
      setIsAuthenticated(true);
      sessionStorage.setItem("admin_auth", "true");
      fetchAllData();
    } else {
      setLoginError("Invalid credentials. Use admin@pestcontrol.com / admin123");
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    sessionStorage.removeItem("admin_auth");
  };

  const fetchAllData = async () => {
    try {
      const [bookingsRes, contactsRes, servicesRes, blogsRes, testimonialsRes] = await Promise.all([
        supabase.from("bookings").select("*").order("created_at", { ascending: false }),
        supabase.from("contact_inquiries").select("*").order("created_at", { ascending: false }),
        supabase.from("services").select("*"),
        supabase.from("blog_posts").select("*").order("created_at", { ascending: false }),
        supabase.from("testimonials").select("*").order("created_at", { ascending: false }),
      ]);

      if (bookingsRes.data) {
        setBookings(bookingsRes.data as Booking[]);
        setStats((prev) => ({
          ...prev,
          totalBookings: bookingsRes.data.length,
          pendingBookings: bookingsRes.data.filter((b) => b.status === "pending").length,
        }));
      }
      if (contactsRes.data) {
        setContacts(contactsRes.data as ContactInquiry[]);
        setStats((prev) => ({
          ...prev,
          totalContacts: contactsRes.data.length,
          unreadContacts: contactsRes.data.filter((c) => c.status === "unread").length,
        }));
      }
      if (servicesRes.data) setServices(servicesRes.data as Service[]);
      if (blogsRes.data) setBlogs(blogsRes.data as BlogPost[]);
      if (testimonialsRes.data) setTestimonials(testimonialsRes.data as Testimonial[]);
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };

  const updateBookingStatus = async (id: string, status: string) => {
    try {
      await supabase.from("bookings").update({ status }).eq("id", id);
      fetchAllData();
    } catch (error) {
      console.error("Error updating booking:", error);
    }
  };

  const updateContactStatus = async (id: string, status: string) => {
    try {
      await supabase.from("contact_inquiries").update({ status }).eq("id", id);
      fetchAllData();
    } catch (error) {
      console.error("Error updating contact:", error);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-brand-green-600"></div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100">
        <Card className="w-full max-w-md">
          <CardHeader className="text-center">
            <h1 className="text-2xl font-bold text-secondary">Admin Login</h1>
            <p className="text-gray-500 text-sm">Enter your credentials to access the dashboard</p>
          </CardHeader>
          <CardContent className="p-6">
            <form onSubmit={handleLogin} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  value={loginData.email}
                  onChange={(e) => setLoginData({ ...loginData, email: e.target.value })}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <Input
                  id="password"
                  type="password"
                  value={loginData.password}
                  onChange={(e) => setLoginData({ ...loginData, password: e.target.value })}
                  required
                />
              </div>
              {loginError && (
                <p className="text-red-500 text-sm">{loginError}</p>
              )}
              <Button type="submit" className="w-full bg-brand-green-600 hover:bg-brand-green-700">
                Login
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    );
  }

  const sidebarItems = [
    { id: "dashboard" as TabType, icon: LayoutDashboard, label: "Dashboard" },
    { id: "bookings" as TabType, icon: Calendar, label: "Bookings" },
    { id: "contacts" as TabType, icon: Mail, label: "Inquiries" },
    { id: "services" as TabType, icon: Briefcase, label: "Services" },
    { id: "blogs" as TabType, icon: FileText, label: "Blog Posts" },
    { id: "testimonials" as TabType, icon: Users, label: "Testimonials" },
  ];

  return (
    <div className="min-h-screen bg-gray-100">
      <div className="flex">
        {/* Sidebar */}
        <aside className="w-64 bg-secondary min-h-screen fixed left-0 top-0">
          <div className="p-6">
            <h1 className="text-xl font-bold text-white font-heading">Admin Panel</h1>
            <p className="text-gray-400 text-xs">Pest Control India</p>
          </div>
          <nav className="mt-6">
            {sidebarItems.map((item) => (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center gap-3 px-6 py-3 text-left transition-colors ${
                  activeTab === item.id
                    ? "bg-brand-green-600 text-white"
                    : "text-gray-300 hover:bg-white/10"
                }`}
              >
                <item.icon className="w-5 h-5" />
                <span>{item.label}</span>
              </button>
            ))}
          </nav>
          <div className="absolute bottom-0 left-0 right-0 p-6">
            <Button
              onClick={handleLogout}
              variant="outline"
              className="w-full border-white/20 text-white hover:bg-white/10"
            >
              Logout
            </Button>
          </div>
        </aside>

        {/* Main Content */}
        <main className="ml-64 flex-1 p-8">
          {activeTab === "dashboard" && (
            <div>
              <h2 className="text-2xl font-bold text-secondary mb-6">Dashboard Overview</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                {[
                  { label: "Total Bookings", value: stats.totalBookings, icon: Calendar, color: "text-brand-green-600" },
                  { label: "Pending Bookings", value: stats.pendingBookings, icon: Clock, color: "text-yellow-600" },
                  { label: "Total Inquiries", value: stats.totalContacts, icon: Mail, color: "text-blue-600" },
                  { label: "Unread Inquiries", value: stats.unreadContacts, icon: AlertCircle, color: "text-red-600" },
                ].map((stat, i) => (
                  <Card key={i} className="border-none shadow-md">
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-gray-500 text-sm">{stat.label}</p>
                          <p className="text-3xl font-bold text-secondary">{stat.value}</p>
                        </div>
                        <stat.icon className={`w-10 h-10 ${stat.color}`} />
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              {/* Recent Bookings */}
              <Card className="border-none shadow-md mb-6">
                <CardHeader>
                  <h3 className="text-lg font-bold text-secondary">Recent Bookings</h3>
                </CardHeader>
                <CardContent>
                  {bookings.length > 0 ? (
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Name</TableHead>
                          <TableHead>Phone</TableHead>
                          <TableHead>Service</TableHead>
                          <TableHead>Status</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {bookings.slice(0, 5).map((booking) => (
                          <TableRow key={booking.id}>
                            <TableCell>{booking.name}</TableCell>
                            <TableCell>{booking.mobile_number}</TableCell>
                            <TableCell>{booking.pest_type}</TableCell>
                            <TableCell>
                              <span className={`px-2 py-1 rounded-full text-xs ${
                                booking.status === "completed" ? "bg-green-100 text-green-700" :
                                booking.status === "pending" ? "bg-yellow-100 text-yellow-700" :
                                booking.status === "confirmed" ? "bg-blue-100 text-blue-700" :
                                "bg-gray-100 text-gray-700"
                              }`}>
                                {booking.status}
                              </span>
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  ) : (
                    <p className="text-gray-500 text-center py-4">No bookings yet</p>
                  )}
                </CardContent>
              </Card>
            </div>
          )}

          {activeTab === "bookings" && (
            <div>
              <h2 className="text-2xl font-bold text-secondary mb-6">Bookings Management</h2>
              <Card className="border-none shadow-md">
                <CardContent className="p-0">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Date</TableHead>
                        <TableHead>Name</TableHead>
                        <TableHead>Phone</TableHead>
                        <TableHead>Service</TableHead>
                        <TableHead>Property</TableHead>
                        <TableHead>Location</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead>Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {bookings.map((booking) => (
                        <TableRow key={booking.id}>
                          <TableCell>{new Date(booking.created_at).toLocaleDateString()}</TableCell>
                          <TableCell>{booking.name}</TableCell>
                          <TableCell>
                            <a href={`tel:${booking.mobile_number}`} className="text-brand-green-600 hover:underline">
                              {booking.mobile_number}
                            </a>
                          </TableCell>
                          <TableCell>{booking.pest_type}</TableCell>
                          <TableCell>{booking.property_type}</TableCell>
                          <TableCell>{booking.city}</TableCell>
                          <TableCell>
                            <Select
                              value={booking.status}
                              onValueChange={(value) => updateBookingStatus(booking.id, value)}
                            >
                              <SelectTrigger className="w-32">
                                <SelectValue />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="pending">Pending</SelectItem>
                                <SelectItem value="confirmed">Confirmed</SelectItem>
                                <SelectItem value="completed">Completed</SelectItem>
                                <SelectItem value="cancelled">Cancelled</SelectItem>
                              </SelectContent>
                            </Select>
                          </TableCell>
                          <TableCell>
                            <div className="flex gap-2">
                              <a href={`tel:${booking.mobile_number}`}>
                                <Phone className="w-4 h-4 text-gray-500 hover:text-brand-green-600 cursor-pointer" />
                              </a>
                            </div>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                  {bookings.length === 0 && (
                    <p className="text-gray-500 text-center py-8">No bookings found</p>
                  )}
                </CardContent>
              </Card>
            </div>
          )}

          {activeTab === "contacts" && (
            <div>
              <h2 className="text-2xl font-bold text-secondary mb-6">Contact Inquiries</h2>
              <Card className="border-none shadow-md">
                <CardContent className="p-0">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Date</TableHead>
                        <TableHead>Name</TableHead>
                        <TableHead>Email</TableHead>
                        <TableHead>Phone</TableHead>
                        <TableHead>Subject</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead>Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {contacts.map((contact) => (
                        <TableRow key={contact.id}>
                          <TableCell>{new Date(contact.created_at).toLocaleDateString()}</TableCell>
                          <TableCell>{contact.name}</TableCell>
                          <TableCell>
                            <a href={`mailto:${contact.email}`} className="text-brand-green-600 hover:underline">
                              {contact.email}
                            </a>
                          </TableCell>
                          <TableCell>{contact.phone || "-"}</TableCell>
                          <TableCell>{contact.subject}</TableCell>
                          <TableCell>
                            <Select
                              value={contact.status}
                              onValueChange={(value) => updateContactStatus(contact.id, value)}
                            >
                              <SelectTrigger className="w-28">
                                <SelectValue />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="unread">Unread</SelectItem>
                                <SelectItem value="read">Read</SelectItem>
                                <SelectItem value="replied">Replied</SelectItem>
                              </SelectContent>
                            </Select>
                          </TableCell>
                          <TableCell>
                            <Eye className="w-4 h-4 text-gray-500 hover:text-brand-green-600 cursor-pointer" />
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                  {contacts.length === 0 && (
                    <p className="text-gray-500 text-center py-8">No contact inquiries found</p>
                  )}
                </CardContent>
              </Card>
            </div>
          )}

          {activeTab === "services" && (
            <div>
              <h2 className="text-2xl font-bold text-secondary mb-6">Services Management</h2>
              <Card className="border-none shadow-md">
                <CardContent className="p-0">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Name</TableHead>
                        <TableHead>Slug</TableHead>
                        <TableHead>Price Range</TableHead>
                        <TableHead>Featured</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {services.map((service) => (
                        <TableRow key={service.id}>
                          <TableCell className="font-medium">{service.name}</TableCell>
                          <TableCell>{service.slug}</TableCell>
                          <TableCell>{service.price_range || "-"}</TableCell>
                          <TableCell>
                            {service.is_featured ? (
                              <CheckCircle2 className="w-5 h-5 text-brand-green-600" />
                            ) : (
                              <span className="text-gray-400">-</span>
                            )}
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </CardContent>
              </Card>
            </div>
          )}

          {activeTab === "blogs" && (
            <div>
              <h2 className="text-2xl font-bold text-secondary mb-6">Blog Posts Management</h2>
              <Card className="border-none shadow-md">
                <CardContent className="p-0">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Title</TableHead>
                        <TableHead>Category</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead>Date</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {blogs.map((post) => (
                        <TableRow key={post.id}>
                          <TableCell className="font-medium">{post.title}</TableCell>
                          <TableCell>{post.category || "-"}</TableCell>
                          <TableCell>
                            <span className={`px-2 py-1 rounded-full text-xs ${
                              post.published ? "bg-green-100 text-green-700" : "bg-gray-100 text-gray-700"
                            }`}>
                              {post.published ? "Published" : "Draft"}
                            </span>
                          </TableCell>
                          <TableCell>
                            {post.published_at ? new Date(post.published_at).toLocaleDateString() : "-"}
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                  {blogs.length === 0 && (
                    <p className="text-gray-500 text-center py-8">No blog posts found</p>
                  )}
                </CardContent>
              </Card>
            </div>
          )}

          {activeTab === "testimonials" && (
            <div>
              <h2 className="text-2xl font-bold text-secondary mb-6">Testimonials Management</h2>
              <Card className="border-none shadow-md">
                <CardContent className="p-0">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Customer</TableHead>
                        <TableHead>Rating</TableHead>
                        <TableHead>Location</TableHead>
                        <TableHead>Service</TableHead>
                        <TableHead>Approved</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {testimonials.map((testimonial) => (
                        <TableRow key={testimonial.id}>
                          <TableCell className="font-medium">{testimonial.customer_name}</TableCell>
                          <TableCell>
                            <div className="flex gap-0.5">
                              {[...Array(5)].map((_, i) => (
                                <span key={i} className={i < testimonial.rating ? "text-yellow-400" : "text-gray-300"}>
                                  *
                                </span>
                              ))}
                            </div>
                          </TableCell>
                          <TableCell>{testimonial.location || "-"}</TableCell>
                          <TableCell>{testimonial.service_type || "-"}</TableCell>
                          <TableCell>
                            {testimonial.is_approved ? (
                              <CheckCircle2 className="w-5 h-5 text-brand-green-600" />
                            ) : (
                              <span className="text-yellow-600 text-xs">Pending</span>
                            )}
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                  {testimonials.length === 0 && (
                    <p className="text-gray-500 text-center py-8">No testimonials found</p>
                  )}
                </CardContent>
              </Card>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
