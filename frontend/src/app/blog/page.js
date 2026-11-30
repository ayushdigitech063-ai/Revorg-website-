import Link from "next/link";
import Image from "next/image";
import TopBar from "@/components/layout/TopBar";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Container from "@/components/common/Container";
import { blogService } from "@/services/blogService";
import { Clock, Calendar, ArrowRight, BookOpen, Sparkles } from "lucide-react";

export const metadata = {
  title: "Corporate Gifting Blog & Insights | REVORG",
  description:
    "Expert perspectives on corporate gifting trends, employee onboarding welcome kits, luxury executive swag, and branding strategies.",
  alternates: {
    canonical: "/blog",
  },
};

export default async function BlogIndexPage() {
  const blogs = await blogService.getPublicBlogs();

  return (
    <div className="min-h-screen flex flex-col bg-[#faf6ee] text-[#17251b] font-sans">
      <TopBar />
      <Navbar />

      <main className="grow">
        {/* Hero Section */}
        <section className="relative w-full bg-[#0b351e] text-white py-18 lg:py-24 border-b border-[#145a32] overflow-hidden">
          <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#c5b99f_1px,transparent_1px)] [background-size:16px_16px]" />
          <Container className="text-center max-w-3xl mx-auto relative z-10">
            <span className="text-xs font-semibold tracking-[0.25em] uppercase text-[#c5b99f] mb-3 inline-block bg-white/10 px-4 py-1.5 rounded-full border border-white/20">
              REVORG EDITORIAL &amp; INSIGHTS
            </span>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-serif text-white tracking-tight mb-4 leading-tight">
              Corporate Gifting &amp; Culture Blog
            </h1>
            <p className="text-xs sm:text-sm md:text-base text-white/80 max-w-xl mx-auto leading-relaxed">
              Actionable guides, workplace gifting trends, and creative unboxing ideas designed for forward-thinking People &amp; Culture leaders.
            </p>
          </Container>
        </section>

        {/* Blog Posts Listing Grid */}
        <section className="py-16 sm:py-20">
          <Container>
            {blogs.length === 0 ? (
              <div className="text-center py-16 bg-white rounded-3xl border border-[#e4ddcf] p-8 max-w-lg mx-auto">
                <BookOpen className="w-12 h-12 text-[#77766d] mx-auto mb-3" />
                <h3 className="text-lg font-serif text-[#0b351e]">Articles coming soon!</h3>
                <p className="text-xs text-[#77766d] mt-1">Our editorial team is drafting insightful stories.</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {blogs.map((blog) => (
                  <article
                    key={blog._id || blog.slug}
                    className="group flex flex-col bg-white rounded-3xl border border-[#ece4d6] overflow-hidden shadow-xs hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1.5"
                  >
                    {/* Cover Image Container */}
                    <Link href={`/blog/${blog.slug}`} className="relative aspect-16/10 w-full bg-[#f4eee4] overflow-hidden block">
                      <Image
                        src={blog.coverImage || "/images/hero/hero-banner-main.jpg"}
                        alt={blog.title}
                        title={blog.title}
                        fill
                        className="object-cover group-hover:scale-106 transition-transform duration-500"
                        unoptimized={(blog.coverImage || "").startsWith("http")}
                      />
                      <div className="absolute top-4 left-4 bg-[#0b351e]/85 backdrop-blur-xs text-white text-[11px] font-semibold px-3 py-1 rounded-full uppercase tracking-wider">
                        {blog.category || "Corporate Gifting"}
                      </div>
                    </Link>

                    {/* Card Content */}
                    <div className="p-6 flex flex-col justify-between grow">
                      <div>
                        {/* Meta info */}
                        <div className="flex items-center gap-3 text-xs text-[#77766d] mb-3">
                          <span className="flex items-center gap-1">
                            <Clock className="w-3.5 h-3.5 text-[#0b351e]" /> {blog.readTime || "4 min read"}
                          </span>
                          <span>•</span>
                          <span className="flex items-center gap-1">
                            <Calendar className="w-3.5 h-3.5 text-[#0b351e]" />
                            {new Date(blog.createdAt).toLocaleDateString("en-IN", {
                              day: "numeric",
                              month: "short",
                              year: "numeric",
                            })}
                          </span>
                        </div>

                        {/* Title */}
                        <h2 className="text-lg sm:text-xl font-serif text-[#0b351e] group-hover:text-[#145a32] transition-colors leading-snug">
                          <Link href={`/blog/${blog.slug}`}>{blog.title}</Link>
                        </h2>

                        {/* Excerpt */}
                        <p className="text-xs sm:text-sm text-[#77766d] mt-2 line-clamp-3 leading-relaxed">
                          {blog.excerpt}
                        </p>
                      </div>

                      {/* Author & Read More */}
                      <div className="pt-5 mt-5 border-t border-[#f0eadf] flex items-center justify-between">
                        <div className="flex items-center gap-2.5">
                          <div className="w-7 h-7 rounded-full bg-[#0b351e]/10 text-[#0b351e] flex items-center justify-center font-bold text-[10px]">
                            R
                          </div>
                          <span className="text-xs font-semibold text-[#17251b]">
                            {blog.author?.name || "REVORG Team"}
                          </span>
                        </div>

                        <Link
                          href={`/blog/${blog.slug}`}
                          className="inline-flex items-center gap-1 text-xs font-semibold text-[#0b351e] group-hover:translate-x-1 transition-transform"
                        >
                          <span>Read</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </Link>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </Container>
        </section>
      </main>

      <Footer />
    </div>
  );
}
