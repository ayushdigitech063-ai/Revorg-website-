import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import TopBar from "@/components/layout/TopBar";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Container from "@/components/common/Container";
import { blogService } from "@/services/blogService";
import BlogVideoPlayer from "@/components/blog/BlogVideoPlayer";
import {
  Clock,
  Calendar,
  ArrowLeft,
  ArrowRight,
  Tag,
  Send,
  Share2,
} from "lucide-react";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }) {
  const resolvedParams = await params;
  const slug = resolvedParams?.slug;
  const blog = await blogService.getBlogBySlug(slug);

  if (!blog) {
    return {
      title: "Article Not Found | REVORG",
    };
  }

  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://revorg-website.vercel.app";

  return {
    title: `${blog.title} | REVORG Blog`,
    description:
      blog.excerpt ||
      "Read expert corporate gifting perspectives and welcome kit strategies on REVORG.",
    alternates: {
      canonical: `/blog/${blog.slug}`,
    },
    openGraph: {
      type: "article",
      title: blog.title,
      description: blog.excerpt,
      url: `${siteUrl}/blog/${blog.slug}`,
      images: [
        {
          url: blog.coverImage || "/images/og-revorg.png",
          width: 1200,
          height: 630,
          alt: blog.title,
        },
      ],
      publishedTime: blog.createdAt,
      authors: [blog.author?.name || "REVORG Team"],
    },
    twitter: {
      card: "summary_large_image",
      title: blog.title,
      description: blog.excerpt,
      images: [blog.coverImage || "/images/og-revorg.png"],
    },
  };
}

export default async function BlogPostPage({ params }) {
  const resolvedParams = await params;
  const slug = resolvedParams?.slug;
  const [blog, allBlogs] = await Promise.all([
    blogService.getBlogBySlug(slug),
    blogService.getPublicBlogs(),
  ]);

  if (!blog) {
    notFound();
  }

  const otherBlogs = (allBlogs || []).filter((b) => b.slug !== blog.slug);
  const relatedBlogs = otherBlogs.slice(0, 3);
  const currentIndex = (allBlogs || []).findIndex((b) => b.slug === blog.slug);
  const prevBlog = currentIndex > 0 ? allBlogs[currentIndex - 1] : null;
  const nextBlog =
    currentIndex >= 0 && currentIndex < (allBlogs || []).length - 1
      ? allBlogs[currentIndex + 1]
      : null;

  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://revorg-website.vercel.app";

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: blog.title,
    description: blog.excerpt,
    image: [
      blog.coverImage?.startsWith("http")
        ? blog.coverImage
        : `${siteUrl}${blog.coverImage || "/images/hero/hero-banner-main.jpg"}`,
    ],
    datePublished: blog.createdAt,
    dateModified: blog.updatedAt || blog.createdAt,
    author: {
      "@type": "Organization",
      name: blog.author?.name || "REVORG Editorial Team",
      url: siteUrl,
    },
    publisher: {
      "@type": "Organization",
      name: "REVORG",
      logo: {
        "@type": "ImageObject",
        url: `${siteUrl}/logos/revorg-logo-dark.png`,
      },
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `${siteUrl}/blog/${blog.slug}`,
    },
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#faf6ee] text-[#17251b] font-sans">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      <TopBar />
      <Navbar />

      <main className="grow py-10 lg:py-14">
        <Container className="max-w-6xl mx-auto">
          {/* Back link */}
          <div className="mb-5">
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#0b351e] hover:text-[#145a32] transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to all articles</span>
            </Link>
          </div>

          {/* 1. Article Header Card */}
          <header className="mb-8 bg-white p-6 sm:p-10 rounded-3xl border border-[#e4ddcf] shadow-xs">
            <div className="flex flex-wrap items-center gap-2.5 mb-4">
              <span className="text-[11px] font-semibold tracking-wider uppercase px-3 py-1 rounded-full bg-[#0b351e] text-white">
                {blog.category || "Corporate Gifting"}
              </span>
              <span className="text-xs text-[#77766d] flex items-center gap-1">
                <Clock className="w-3.5 h-3.5" /> {blog.readTime || "4 min read"}
              </span>
              <span className="text-[#77766d]">•</span>
              <span className="text-xs text-[#77766d] flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5" />{" "}
                {blog.createdAt
                  ? new Date(blog.createdAt).toLocaleDateString("en-IN", {
                      day: "numeric",
                      month: "long",
                      year: "numeric",
                    })
                  : "Recent"}
              </span>
            </div>

            <h1 className="text-2xl sm:text-4xl lg:text-[2.75rem] font-serif text-[#0b351e] leading-[1.15] mb-4 tracking-tight">
              {blog.title}
            </h1>

            {blog.excerpt && (
              <p className="text-sm sm:text-base text-[#77766d] leading-relaxed font-sans border-l-3 border-[#c5b99f] pl-4 italic">
                {blog.excerpt}
              </p>
            )}

            {/* Author Byline & Share */}
            <div className="flex flex-wrap items-center justify-between gap-4 pt-6 mt-6 border-t border-[#f0eadf]">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-[#0b351e]/10 text-[#0b351e] flex items-center justify-center font-bold text-sm">
                  R
                </div>
                <div>
                  <p className="text-xs font-bold text-[#17251b]">
                    {blog.author?.name || "REVORG Editorial Team"}
                  </p>
                  <p className="text-[11px] text-[#77766d]">
                    {blog.author?.role || "Culture & Gifting Strategist"}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2 text-xs text-[#77766d]">
                <span className="inline-flex items-center gap-1 font-medium mr-1">
                  <Share2 className="w-3.5 h-3.5" /> Share:
                </span>
                <a
                  href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(`${siteUrl}/blog/${blog.slug}`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-7 h-7 rounded-full border border-[#e4ddcf] flex items-center justify-center text-[#0b351e] hover:bg-[#0b351e] hover:text-white transition-colors text-[11px] font-bold"
                  aria-label="Share on LinkedIn"
                >
                  in
                </a>
                <a
                  href={`https://twitter.com/intent/tweet?url=${encodeURIComponent(`${siteUrl}/blog/${blog.slug}`)}&text=${encodeURIComponent(blog.title)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-7 h-7 rounded-full border border-[#e4ddcf] flex items-center justify-center text-[#0b351e] hover:bg-[#0b351e] hover:text-white transition-colors text-[11px] font-bold"
                  aria-label="Share on X"
                >
                  𝕏
                </a>
              </div>
            </div>
          </header>

          {/* 2. Featured Hero Image */}
          <div className="relative aspect-16/9 w-full rounded-3xl overflow-hidden mb-10 shadow-lg border border-[#e4ddcf]">
            <Image
              src={blog.coverImage || "/images/hero/hero-banner-main.jpg"}
              alt={blog.title}
              title={blog.title}
              fill
              priority
              className="object-cover"
              unoptimized={(blog.coverImage || "").startsWith("http")}
            />
          </div>

          {/* 3. Two-Column Editorial Layout: Article + Sidebar */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Column: Article + Video + Author Bio + Prev/Next */}
            <div className="lg:col-span-8 space-y-8">
              <article className="bg-white p-6 sm:p-10 rounded-3xl border border-[#e4ddcf] shadow-xs">
                {/* Fast Lazy-Loaded Blog Video Section (if videoUrl is present) */}
                <BlogVideoPlayer
                  videoUrl={blog.videoUrl}
                  coverImage={blog.coverImage}
                  title={blog.title}
                />

                {/* Rich HTML Content */}
                <div
                  className="prose prose-stone prose-headings:font-serif prose-headings:text-[#0b351e] prose-a:text-[#0b351e] prose-blockquote:border-[#c5b99f] max-w-none text-[#17251b] leading-relaxed text-sm sm:text-base space-y-4"
                  dangerouslySetInnerHTML={{ __html: blog.content || "" }}
                />

                {/* Tags */}
                {blog.tags && blog.tags.length > 0 && (
                  <div className="pt-8 mt-8 border-t border-[#f0eadf] flex flex-wrap items-center gap-2">
                    <span className="text-xs font-semibold text-[#17251b] flex items-center gap-1.5 mr-2">
                      <Tag className="w-3.5 h-3.5 text-[#0b351e]" /> Tags:
                    </span>
                    {blog.tags.map((tag, idx) => (
                      <span
                        key={idx}
                        className="text-[11px] font-medium px-3 py-1 rounded-full bg-[#faf6ee] border border-[#e4ddcf] text-[#0b351e]"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>
                )}

                {/* Dynamic Blog FAQs (h3 question + p answer) */}
                {Array.isArray(blog.faqs) && blog.faqs.length > 0 && (
                  <div className="pt-8 mt-8 border-t border-[#f0eadf] space-y-5">
                    <h2 className="text-xl sm:text-2xl font-serif font-bold text-[#0b351e]">
                      Frequently Asked Questions
                    </h2>
                    <div className="space-y-4">
                      {blog.faqs.map((faq, idx) => (
                        <div
                          key={idx}
                          className="p-4 sm:p-5 rounded-2xl bg-[#faf6ee] border border-[#e4ddcf] space-y-2"
                        >
                          <h3 className="text-sm sm:text-base font-serif font-bold text-[#0b351e]">
                            {faq.question}
                          </h3>
                          <p className="text-xs sm:text-sm text-[#17251b]/85 leading-relaxed">
                            {faq.answer}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </article>

              {/* Author Bio Box */}
              <div className="bg-[#f1ede2] rounded-3xl p-6 sm:p-8 border border-[#e4ddcf] flex flex-col sm:flex-row items-start sm:items-center gap-5">
                <div className="w-14 h-14 rounded-full bg-[#0b351e] text-[#faf6ee] flex items-center justify-center font-serif font-bold text-xl shrink-0">
                  R
                </div>
                <div className="space-y-1">
                  <h3 className="text-sm font-serif font-bold text-[#0b351e]">
                    {blog.author?.name || "REVORG Editorial Team"}
                  </h3>
                  <p className="text-[11px] text-[#77766d] font-medium">
                    {blog.author?.role || "Culture & Gifting Strategist"}
                  </p>
                  <p className="text-xs text-[#17251b]/80 leading-relaxed pt-1">
                    Passionate about building a positive workplace culture through thoughtful corporate gifting and memorable employee engagement kits.
                  </p>
                </div>
              </div>

              {/* Previous / Next Post Navigation */}
              {(prevBlog || nextBlog) && (
                <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                  {prevBlog ? (
                    <Link
                      href={`/blog/${prevBlog.slug}`}
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-white border border-[#e4ddcf] text-xs font-semibold text-[#0b351e] hover:bg-[#0b351e] hover:text-white transition-colors"
                    >
                      <ArrowLeft className="w-3.5 h-3.5" />
                      <span>Previous Post</span>
                    </Link>
                  ) : (
                    <div />
                  )}

                  {nextBlog && (
                    <Link
                      href={`/blog/${nextBlog.slug}`}
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-white border border-[#e4ddcf] text-xs font-semibold text-[#0b351e] hover:bg-[#0b351e] hover:text-white transition-colors"
                    >
                      <span>Next Post</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  )}
                </div>
              )}
            </div>

            {/* Right Sidebar: Related Blogs + Get in Touch CTA */}
            <aside className="lg:col-span-4 space-y-6 lg:sticky lg:top-24">
              {/* Related Blogs Card */}
              {relatedBlogs.length > 0 && (
                <div className="bg-white p-6 rounded-3xl border border-[#e4ddcf] shadow-xs space-y-4">
                  <h2 className="text-base font-serif font-bold text-[#0b351e] border-l-3 border-[#0b351e] pl-3">
                    Related Blogs
                  </h2>
                  <div className="space-y-4">
                    {relatedBlogs.map((item) => (
                      <Link
                        key={item.slug}
                        href={`/blog/${item.slug}`}
                        className="group flex items-center gap-3.5 p-2 rounded-2xl hover:bg-[#faf6ee] transition-colors"
                      >
                        <div className="relative w-16 h-14 rounded-xl overflow-hidden shrink-0 border border-[#e4ddcf]">
                          <Image
                            src={item.coverImage || "/images/hero/hero-banner-main.jpg"}
                            alt={item.title}
                            fill
                            className="object-cover group-hover:scale-105 transition-transform duration-300"
                            unoptimized={(item.coverImage || "").startsWith("http")}
                          />
                        </div>
                        <div className="min-w-0 flex-1">
                          <h3 className="text-xs font-semibold text-[#17251b] group-hover:text-[#0b351e] line-clamp-2 leading-snug">
                            {item.title}
                          </h3>
                          <p className="text-[10px] text-[#77766d] mt-1">
                            {item.createdAt
                              ? new Date(item.createdAt).toLocaleDateString("en-IN", {
                                  day: "numeric",
                                  month: "short",
                                  year: "numeric",
                                })
                              : "Recent"}
                          </p>
                        </div>
                        <ArrowRight className="w-3.5 h-3.5 text-[#77766d] group-hover:text-[#0b351e] shrink-0" />
                      </Link>
                    ))}
                  </div>
                </div>
              )}

              {/* Get in Touch CTA Card */}
              <div className="bg-[#0b351e] text-white p-6 sm:p-7 rounded-3xl shadow-md space-y-4">
                <div className="w-9 h-9 rounded-xl bg-white/10 flex items-center justify-center">
                  <Send className="w-4 h-4 text-[#c5b99f]" />
                </div>
                <div>
                  <h2 className="text-xl font-serif text-white mb-1.5">Get in Touch</h2>
                  <p className="text-xs text-white/80 leading-relaxed">
                    Planning custom corporate hampers or welcome kits? Let&apos;s build something memorable together.
                  </p>
                </div>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 bg-white text-[#0b351e] hover:bg-[#faf6ee] font-semibold text-xs px-5 py-2.5 rounded-full transition-colors"
                >
                  <span>Contact Us</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>

              {/* More Blogs below Get in Touch */}
              {otherBlogs.length > 0 && (
                <div className="bg-white p-6 rounded-3xl border border-[#e4ddcf] shadow-xs space-y-4">
                  <h2 className="text-base font-serif font-bold text-[#0b351e] border-l-3 border-[#0b351e] pl-3">
                    More Articles
                  </h2>
                  <div className="space-y-3">
                    {otherBlogs.slice(0, 4).map((item) => (
                      <Link
                        key={`more-${item.slug}`}
                        href={`/blog/${item.slug}`}
                        className="group flex items-center gap-3 p-2 rounded-2xl hover:bg-[#faf6ee] transition-colors"
                      >
                        <div className="relative w-14 h-12 rounded-xl overflow-hidden shrink-0 border border-[#e4ddcf]">
                          <Image
                            src={item.coverImage || "/images/hero/hero-banner-main.jpg"}
                            alt={item.title}
                            fill
                            className="object-cover"
                            unoptimized={(item.coverImage || "").startsWith("http")}
                          />
                        </div>
                        <div className="min-w-0 flex-1">
                          <h3 className="text-xs font-semibold text-[#17251b] group-hover:text-[#0b351e] line-clamp-2 leading-snug">
                            {item.title}
                          </h3>
                        </div>
                        <ArrowRight className="w-3.5 h-3.5 text-[#77766d] group-hover:text-[#0b351e] shrink-0" />
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </aside>
          </div>

          {/* 4. You May Also Like Bottom Grid */}
          {relatedBlogs.length > 0 && (
            <section className="mt-14 pt-10 border-t border-[#e4ddcf]">
              <h2 className="text-xl sm:text-2xl font-serif text-[#0b351e] text-center mb-8">
                You May Also Like
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {relatedBlogs.map((item) => (
                  <Link
                    key={item.slug}
                    href={`/blog/${item.slug}`}
                    className="group bg-white rounded-3xl overflow-hidden border border-[#e4ddcf] shadow-xs hover:shadow-md transition-all flex flex-col"
                  >
                    <div className="relative aspect-16/10 w-full overflow-hidden">
                      <Image
                        src={item.coverImage || "/images/hero/hero-banner-main.jpg"}
                        alt={item.title}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                        unoptimized={(item.coverImage || "").startsWith("http")}
                      />
                    </div>
                    <div className="p-5 flex-1 flex flex-col justify-between">
                      <div>
                        <span className="text-[10px] font-semibold uppercase tracking-wider text-[#0b351e]">
                          {item.category || "Corporate Gifting"}
                        </span>
                        <h3 className="text-sm font-serif font-bold text-[#17251b] group-hover:text-[#0b351e] mt-1 line-clamp-2">
                          {item.title}
                        </h3>
                      </div>
                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#0b351e] mt-3">
                        Read Article <ArrowRight className="w-3.5 h-3.5" />
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            </section>
          )}
        </Container>
      </main>

      <Footer />
    </div>
  );
}
